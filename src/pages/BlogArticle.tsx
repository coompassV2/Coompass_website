import { Link, useParams } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { renderArticleFigure } from "@/content/blog/figures";
import { renderMarkdown } from "@/content/blog/markdown";
import {
  getBlogPostBySlug,
  getBlogPostPath,
  getBlogPostTranslation,
  getPostReadingTime,
  getRelatedPosts,
} from "@/content/blog/posts";
import { HISTORICAL_NOTICE, getCategoryLabel } from "@/content/blog/types";
import { getBlogCopy } from "@/content/institutionalCopy";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";
import NotFound from "@/pages/NotFound";

function formatDate(value: string, locale: string): string {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString(locale === "pt-PT" ? "pt-PT" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogArticle({ slug: slugProp }: { slug?: string }) {
  const params = useParams();
  const locale = useLocale();
  const blog = getBlogCopy(locale);
  const copy = getUiCopy(locale);
  const slug = slugProp ?? params.slug ?? "";
  const post = getBlogPostBySlug(slug, locale === "pt-PT" ? "pt" : "en");

  if (!post) {
    return <NotFound />;
  }

  const rendered = renderMarkdown(post.body, {
    coverImage: post.coverImage,
    renderFigure: (id) => renderArticleFigure(id, locale),
  });
  const related = getRelatedPosts(post);
  const translation = getBlogPostTranslation(post);
  const shareUrl = `https://coompass.org${getBlogPostPath(post)}`;
  const showToc = rendered.toc.length >= 3;
  const blogIndex = locale === "pt-PT" ? "/pt/blog" : "/blog";
  const category = post.categoryLabel || (locale === "pt-PT" ? blog.categories[post.category] : getCategoryLabel(post.category));
  const relatedSolutions =
    post.category === "corporate-volunteering"
      ? [
          {
            href: localizePath("/solutions/corporate-volunteering", locale),
            label: locale === "pt-PT" ? "Software de voluntariado empresarial" : "Corporate volunteering software",
          },
          {
            href: localizePath("/solutions/volunteer-management", locale),
            label: locale === "pt-PT" ? "Software de gestão de voluntariado" : "Volunteer management software",
          },
        ]
      : post.category === "nonprofits-partnerships"
        ? [
            {
              href: localizePath("/solutions/nonprofit-partnerships", locale),
              label: locale === "pt-PT" ? "Software de parcerias sociais" : "Nonprofit partnership software",
            },
            {
              href: localizePath("/solutions/volunteer-management", locale),
              label: locale === "pt-PT" ? "Software de gestão de voluntariado" : "Volunteer management software",
            },
          ]
        : post.category === "social-impact-esg"
          ? [
              {
                href: localizePath("/solutions/social-impact-reporting", locale),
                label: locale === "pt-PT" ? "Medição e reporting de impacto social" : "Social impact measurement and reporting",
              },
              {
                href: localizePath("/solutions/social-impact-management", locale),
                label: locale === "pt-PT" ? "Software de gestão de impacto social" : "Social impact management software",
              },
            ]
          : [
              {
                href: localizePath("/solutions/social-impact-management", locale),
                label: locale === "pt-PT" ? "Software de gestão de impacto social" : "Social impact management software",
              },
              {
                href: localizePath("/solutions/corporate-volunteering", locale),
                label: locale === "pt-PT" ? "Software de voluntariado empresarial" : "Corporate volunteering software",
              },
            ];

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main>
        <article>
          <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
            <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-12">
              <p className="text-sm font-light tracking-[0.12em] text-white/75">
                <Link to={blogIndex} className="hover:text-white">
                  Blog
                </Link>
                {" · "}
                {category}
              </p>
              <h1 className="mt-4 text-4xl font-light leading-tight text-white md:text-5xl">{post.title}</h1>
              <p className="mt-5 text-sm text-white/80">
                {post.author} · {formatDate(post.publishedAt, locale)} · {getPostReadingTime(post)} {blog.minRead}
              </p>
            </div>
          </section>

          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_240px] lg:px-12">
            <div className="min-w-0">
              {post.historical ? (
                <p className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
                  {HISTORICAL_NOTICE}
                </p>
              ) : null}

              {post.coverImage ? (
                <figure className="mb-8">
                  <img
                    src={post.coverImage}
                    alt={post.coverImageAlt || post.title}
                    className="w-full rounded-2xl object-cover"
                  />
                  {post.coverImageCaption ? (
                    <figcaption className="mt-3 text-sm text-slate-500">{post.coverImageCaption}</figcaption>
                  ) : null}
                </figure>
              ) : null}

              <div
                className="blog-article space-y-4 text-base font-light leading-relaxed text-slate-700 dark:text-slate-200 [&_a]:text-[#0f5f4d] [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-[#9bd9b3] [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-light [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-light [&_h4]:mt-5 [&_h4]:text-lg [&_img]:my-4 [&_img]:w-full [&_img]:rounded-xl [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: rendered.html }}
              />

              {post.mediumUrl ? (
                <p className="mt-8 text-sm text-slate-500">
                  {locale === "pt-PT" ? "Publicado originalmente no" : "Originally published on"}{" "}
                  <a href={post.mediumUrl} target="_blank" rel="noopener noreferrer" className="text-[#0f5f4d] underline">
                    Medium
                  </a>
                  .
                </p>
              ) : null}

              <div className="mt-8 flex flex-wrap gap-3 text-sm">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-200 px-4 py-2 hover:border-[#0f5f4d]"
                >
                  {locale === "pt-PT" ? "Partilhar no LinkedIn" : "Share on LinkedIn"}
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-200 px-4 py-2 hover:border-[#0f5f4d]"
                >
                  {locale === "pt-PT" ? "Partilhar no X" : "Share on X"}
                </a>
              </div>

              {post.commercialCta ? (
                <div className="mt-10">
                  <HomeCtaSection
                    title={locale === "pt-PT" ? "Veja a Coompass na sua organização" : "See Coompass in your organisation"}
                    description={
                      locale === "pt-PT"
                        ? "Marque uma conversa breve sobre voluntariado, parcerias e reporting de impacto."
                        : "Book a short conversation about volunteering, partnerships and impact reporting."
                    }
                  />
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                    {copy.relatedPages}:{" "}
                    <Link to={localizePath("/personas/companies", locale)} className="text-[#0f5f4d] underline">
                      {locale === "pt-PT" ? "Empresas" : "Companies"}
                    </Link>
                    {", "}
                    <Link to={localizePath("/personas/nonprofits", locale)} className="text-[#0f5f4d] underline">
                      {locale === "pt-PT" ? "Organizações sociais" : "Nonprofits"}
                    </Link>
                    {", "}
                    <Link to={localizePath("/customer-stories", locale)} className="text-[#0f5f4d] underline">
                      {copy.customerStories}
                    </Link>
                    {", "}
                    <Link to={localizePath("/pricing", locale)} className="text-[#0f5f4d] underline">
                      {copy.pricing}
                    </Link>
                    {", "}
                    <Link to={localizePath("/solutions/corporate-volunteering", locale)} className="text-[#0f5f4d] underline">
                      {locale === "pt-PT" ? "Voluntariado empresarial" : "Corporate volunteering"}
                    </Link>
                    {", "}
                    <Link to={localizePath("/solutions/nonprofit-partnerships", locale)} className="text-[#0f5f4d] underline">
                      {locale === "pt-PT" ? "Parcerias sociais" : "Nonprofit partnerships"}
                    </Link>
                    .
                  </p>
                </div>
              ) : null}
            </div>

            <aside className="space-y-8">
              {showToc ? (
                <nav aria-label={locale === "pt-PT" ? "Índice" : "Table of contents"} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-sm font-medium">{locale === "pt-PT" ? "Nesta página" : "On this page"}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {rendered.toc.map((item) => (
                      <li key={item.id} className={item.level > 3 ? "pl-3" : ""}>
                        <a href={`#${item.id}`} className="hover:text-[#0f5f4d]">
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}

              {translation ? (
                <p className="text-sm">
                  <Link to={getBlogPostPath(translation)} className="text-[#0f5f4d] hover:underline">
                    {locale === "pt-PT" ? "Read this article in English" : "Ler este artigo em português"}
                  </Link>
                </p>
              ) : null}

              <div>
                <p className="text-sm font-medium">{locale === "pt-PT" ? "Soluções relacionadas" : "Related solutions"}</p>
                <ul className="mt-3 space-y-3">
                  {relatedSolutions.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href} className="text-sm text-[#0f5f4d] hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {related.length ? (
                <div>
                  <p className="text-sm font-medium">{copy.relatedArticles}</p>
                  <ul className="mt-3 space-y-3">
                    {related.map((entry) => (
                      <li key={entry.slug}>
                        <Link to={getBlogPostPath(entry)} className="text-sm text-[#0f5f4d] hover:underline">
                          {entry.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </article>
      </main>
    </div>
  );
}
