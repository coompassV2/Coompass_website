import { Link, useParams } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { renderMarkdown } from "@/content/blog/markdown";
import { getBlogPostBySlug, getPostReadingTime, getRelatedPosts } from "@/content/blog/posts";
import { HISTORICAL_NOTICE, getCategoryLabel } from "@/content/blog/types";
import NotFound from "@/pages/NotFound";

function formatDate(value: string): string {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogArticle({ slug: slugProp }: { slug?: string }) {
  const params = useParams();
  const slug = slugProp ?? params.slug ?? "";
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <NotFound />;
  }

  const rendered = renderMarkdown(post.body, { coverImage: post.coverImage });
  const related = getRelatedPosts(post);
  const shareUrl = `https://coompass.org/blog/${post.slug}`;
  const showToc = rendered.toc.length >= 3;

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main>
        <article>
          <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
            <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-12">
              <p className="text-sm font-light tracking-[0.12em] text-white/75">
                <Link to="/blog" className="hover:text-white">
                  Blog
                </Link>
                {" · "}
                {getCategoryLabel(post.category)}
              </p>
              <h1 className="mt-4 text-4xl font-light leading-tight text-white md:text-5xl">{post.title}</h1>
              <p className="mt-5 text-sm text-white/80">
                {post.author} · {formatDate(post.publishedAt)} · {getPostReadingTime(post)} min read
              </p>
            </div>
          </section>

          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_240px] lg:px-12">
            <div>
              {post.historical ? (
                <p className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
                  {HISTORICAL_NOTICE}
                </p>
              ) : null}

              {post.coverImage ? (
                <img
                  src={post.coverImage}
                  alt={post.coverImageAlt || post.title}
                  className="mb-8 w-full rounded-2xl object-cover"
                />
              ) : null}

              <div
                className="blog-article space-y-4 text-base font-light leading-relaxed text-slate-700 dark:text-slate-200 [&_a]:text-[#0f5f4d] [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-[#9bd9b3] [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-light [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-light [&_h4]:mt-5 [&_h4]:text-lg [&_img]:my-4 [&_img]:w-full [&_img]:rounded-xl [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
                dangerouslySetInnerHTML={{ __html: rendered.html }}
              />

              {post.mediumUrl ? (
                <p className="mt-8 text-sm text-slate-500">
                  Originally published on{" "}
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
                  Share on LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-slate-200 px-4 py-2 hover:border-[#0f5f4d]"
                >
                  Share on X
                </a>
              </div>

              {post.commercialCta ? (
                <div className="mt-10">
                  <HomeCtaSection
                    title="See Coompass in your organisation"
                    description="Book a short conversation about volunteering, partnerships and impact reporting."
                  />
                  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                    Related pages:{" "}
                    <Link to="/personas/companies" className="text-[#0f5f4d] underline">
                      Companies
                    </Link>
                    {", "}
                    <Link to="/personas/nonprofits" className="text-[#0f5f4d] underline">
                      Nonprofits
                    </Link>
                    {", "}
                    <Link to="/customer-stories" className="text-[#0f5f4d] underline">
                      Customer stories
                    </Link>
                    {", "}
                    <Link to="/pricing" className="text-[#0f5f4d] underline">
                      Pricing
                    </Link>
                    {", "}
                    <Link to="/solutions/corporate-volunteering" className="text-[#0f5f4d] underline">
                      Corporate volunteering
                    </Link>
                    {", "}
                    <Link to="/solutions/nonprofit-partnerships" className="text-[#0f5f4d] underline">
                      Nonprofit partnerships
                    </Link>
                    .
                  </p>
                </div>
              ) : null}
            </div>

            <aside className="space-y-8">
              {showToc ? (
                <nav aria-label="Table of contents" className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-sm font-medium">On this page</p>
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

              <div>
                <p className="text-sm font-medium">Related solutions</p>
                <ul className="mt-3 space-y-3">
                  {(post.category === "corporate-volunteering"
                    ? [
                        { href: "/solutions/corporate-volunteering", label: "Corporate volunteering software" },
                        { href: "/solutions/volunteer-management", label: "Volunteer management software" },
                      ]
                    : post.category === "nonprofits-partnerships"
                      ? [
                          { href: "/solutions/nonprofit-partnerships", label: "Nonprofit partnership software" },
                          { href: "/solutions/volunteer-management", label: "Volunteer management software" },
                        ]
                      : post.category === "social-impact-esg"
                        ? [
                            {
                              href: "/solutions/social-impact-reporting",
                              label: "Social impact measurement and reporting",
                            },
                            { href: "/solutions/social-impact-management", label: "Social impact management software" },
                          ]
                        : [
                            { href: "/solutions/social-impact-management", label: "Social impact management software" },
                            { href: "/solutions/corporate-volunteering", label: "Corporate volunteering software" },
                          ]
                  ).map((link) => (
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
                  <p className="text-sm font-medium">Related articles</p>
                  <ul className="mt-3 space-y-3">
                    {related.map((entry) => (
                      <li key={entry.slug}>
                        <Link to={`/blog/${entry.slug}`} className="text-sm text-[#0f5f4d] hover:underline">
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
