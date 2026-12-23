import { canReviewUnpublishedContent } from "@/content/publication";
import { parseMarkdownPost, readingTimeMinutes } from "@/content/blog/parse";
import type { BlogPost } from "@/content/blog/types";

const rawPosts = import.meta.glob("./posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

const allPosts: BlogPost[] = Object.values(rawPosts)
  .map((raw) => parseMarkdownPost(raw))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title));

export function isPostPublic(post: BlogPost): boolean {
  return post.publicationStatus === "published";
}

export function getVisibleBlogPosts(): BlogPost[] {
  if (canReviewUnpublishedContent()) {
    return allPosts;
  }
  return allPosts.filter(isPostPublic);
}

export function getPublishedBlogPosts(): BlogPost[] {
  return allPosts.filter(isPostPublic);
}

function isPortuguesePost(post: Pick<BlogPost, "language">): boolean {
  return post.language === "pt" || post.language === "pt-PT";
}

export function getBlogPostBySlug(slug: string, language?: string): BlogPost | undefined {
  const post = allPosts.find((entry) => {
    if (entry.slug !== slug) return false;
    if (!language) return true;
    if (language === "pt" || language === "pt-PT") return isPortuguesePost(entry);
    return !isPortuguesePost(entry);
  });
  if (!post) return undefined;
  if (isPostPublic(post) || canReviewUnpublishedContent()) {
    return post;
  }
  return undefined;
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return getVisibleBlogPosts()
    .filter((entry) => entry.slug !== post.slug && isPortuguesePost(entry) === isPortuguesePost(post))
    .sort((a, b) => {
      const categoryScore = Number(b.category === post.category) - Number(a.category === post.category);
      if (categoryScore !== 0) return categoryScore;
      return b.publishedAt.localeCompare(a.publishedAt);
    })
    .slice(0, limit);
}

export function getPostReadingTime(post: BlogPost): number {
  return readingTimeMinutes(post.body);
}

export function getBlogPostPath(post: Pick<BlogPost, "slug" | "language">): string {
  return isPortuguesePost(post) ? `/pt/blog/${post.slug}` : `/blog/${post.slug}`;
}

export function getBlogPostTranslation(post: BlogPost): BlogPost | undefined {
  if (!post.translationId) return undefined;
  return getVisibleBlogPosts().find(
    (entry) => entry.translationId === post.translationId && entry.slug !== post.slug,
  );
}
