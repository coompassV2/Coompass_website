import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { BLOG_CATEGORIES } from "@/content/blog/types";
import { blogCatalog, type BlogCatalogEntry } from "@/content/blog/catalog";
import { canReviewUnpublishedContent } from "@/content/publication";
import { getBlogCopy } from "@/content/institutionalCopy";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

function formatDate(value: string, locale: string): string {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString(locale === "pt-PT" ? "pt-PT" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function isPortuguesePost(post: BlogCatalogEntry): boolean {
  return post.language === "pt" || post.language === "pt-PT";
}

function postPath(post: BlogCatalogEntry): string {
  return isPortuguesePost(post) ? `/pt/blog/${post.slug}` : `/blog/${post.slug}`;
}

function ArticleCard({
  post,
  locale,
  featured = false,
  englishArchive = false,
}: {
  post: BlogCatalogEntry;
  locale: string;
  featured?: boolean;
  englishArchive?: boolean;
}) {
  const blog = getBlogCopy(locale === "pt-PT" ? "pt-PT" : "en");
  const copy = getUiCopy(locale === "pt-PT" ? "pt-PT" : "en");
  const category = post.categoryLabel || blog.categories[post.category];

  if (featured) {
    return (
      <article className="mt-10 grid gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-[#f7f8f6] dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-2">
        {post.coverImage ? (
          <img src={post.coverImage} alt={post.coverImageAlt || post.title} className="h-full min-h-[240px] w-full object-cover" />
        ) : null}
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f5f4d]">
            {category}
            {englishArchive ? ` · ${copy.articleInEnglish}` : ""}
          </p>
          <h2 className="mt-3 text-3xl font-light leading-tight">
            <Link to={postPath(post)} className="hover:text-[#0f5f4d]">
              {post.title}
            </Link>
          </h2>
          <p className="mt-4 text-base font-light leading-relaxed text-slate-600 dark:text-slate-300">{post.excerpt}</p>
          <p className="mt-4 text-sm text-slate-500">
            {post.author} · {formatDate(post.publishedAt, locale)} · {post.readingTimeMinutes} {blog.minRead}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {post.coverImage ? (
        <img src={post.coverImage} alt={post.coverImageAlt || post.title} className="h-44 w-full object-cover" />
      ) : null}
      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f5f4d]">
          {category}
          {englishArchive ? ` · ${copy.articleInEnglish}` : ""}
        </p>
        <h2 className="mt-2 text-xl font-light leading-snug">
          <Link to={postPath(post)} className="hover:text-[#0f5f4d]">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">{post.excerpt}</p>
        <p className="mt-4 text-xs text-slate-500">
          {post.author} · {formatDate(post.publishedAt, locale)} · {post.readingTimeMinutes} {blog.minRead}
        </p>
      </div>
    </article>
  );
}

export default function Blog() {
  const locale = useLocale();
  const blog = getBlogCopy(locale);
  const copy = getUiCopy(locale);
  const published = blogCatalog.filter((post) => post.publicationStatus === "published" || canReviewUnpublishedContent());
  const posts = published.filter((post) => (locale === "pt-PT" ? isPortuguesePost(post) : !isPortuguesePost(post)));
  const translatedIds = new Set(published.filter(isPortuguesePost).map((post) => post.translationId).filter(Boolean));
  const archive =
    locale === "pt-PT"
      ? published.filter((post) => !isPortuguesePost(post) && !(post.translationId && translatedIds.has(post.translationId)))
      : [];
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      const categoryOk = category === "all" || post.category === category;
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.author}`.toLowerCase();
      return categoryOk && (!needle || haystack.includes(needle));
    });
  }, [category, posts, query]);

  const filteredArchive = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return archive.filter((post) => {
      const categoryOk = category === "all" || post.category === category;
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")} ${post.author}`.toLowerCase();
      return categoryOk && (!needle || haystack.includes(needle));
    });
  }, [archive, category, query]);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main>
        <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="text-sm font-light tracking-[0.12em] text-white/75">{blog.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-light leading-tight text-white md:text-6xl">
              {blog.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/85 md:text-lg">
              {blog.body}
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`rounded-full border px-3 py-1.5 text-sm ${category === "all" ? "border-[#0f5f4d] bg-[#0f5f4d] text-white" : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"}`}
              >
                {blog.all}
              </button>
              {BLOG_CATEGORIES.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setCategory(entry.id)}
                  className={`rounded-full border px-3 py-1.5 text-sm ${category === entry.id ? "border-[#0f5f4d] bg-[#0f5f4d] text-white" : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"}`}
                >
                  {blog.categories[entry.id]}
                </button>
              ))}
            </div>
            <label className="block w-full max-w-sm">
              <span className="sr-only">{blog.search}</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={blog.search}
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-800 outline-none focus:border-[#0f5f4d] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          {locale === "pt-PT" ? (
            <h2 className="mt-10 text-2xl font-light">{blog.originalHeading}</h2>
          ) : null}

          {featured ? (
            <>
              <ArticleCard post={featured} locale={locale} featured />
              <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {rest.map((post) => (
                  <ArticleCard key={post.slug} post={post} locale={locale} />
                ))}
              </div>
            </>
          ) : (
            <p className="mt-10 text-slate-600">{blog.empty}</p>
          )}

          {locale === "pt-PT" ? (
            <div className="mt-16">
              <h2 className="text-2xl font-light">{blog.archiveHeading}</h2>
              <p className="mt-3 max-w-3xl text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">
                {blog.archiveBody}
              </p>
              {filteredArchive[0] ? (
                <>
                  <ArticleCard post={filteredArchive[0]} locale={locale} featured englishArchive />
                  <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {filteredArchive.slice(1).map((post) => (
                      <ArticleCard key={post.slug} post={post} locale={locale} englishArchive />
                    ))}
                  </div>
                </>
              ) : (
                <p className="mt-6 text-slate-600">{blog.empty}</p>
              )}
            </div>
          ) : null}

          <noscript>
            <ul className="mt-8 list-disc pl-5">
              {posts.map((post) => (
                <li key={post.slug}>
                  <a href={postPath(post)}>{post.title}</a>
                </li>
              ))}
              {archive.map((post) => (
                <li key={`archive-${post.slug}`}>
                  <a href={postPath(post)}>{post.title}</a>
                  {` (${copy.articleInEnglish})`}
                </li>
              ))}
            </ul>
          </noscript>
        </section>
        <HomeCtaSection />
      </main>
    </div>
  );
}
