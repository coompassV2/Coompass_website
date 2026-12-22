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

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const post = allPosts.find((entry) => entry.slug === slug);
  if (!post) return undefined;
  if (isPostPublic(post) || canReviewUnpublishedContent()) {
    return post;
  }
  return undefined;
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return getVisibleBlogPosts()
    .filter((entry) => entry.slug !== post.slug)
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

export function getBlogPostPath(post: BlogPost): string {
  return `/blog/${post.slug}`;
}
