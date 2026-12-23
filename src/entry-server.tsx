import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import { AppShell, AppTree } from "@/App";
import { getPrerenderPaths } from "@/seo/routes";
import { getPublishedBlogPosts } from "@/content/blog/posts";
import { registerBlogPages } from "@/content/blog/pageRegistry";
import Blog from "@/pages/Blog";
import BlogArticle from "@/pages/BlogArticle";
import "@/i18n";
import { applyUrlLanguage } from "@/i18n";

registerBlogPages({ Blog, BlogArticle });

export const publicPaths = getPrerenderPaths();
export const publishedBlogPosts = getPublishedBlogPosts()
  .filter((post) => post.language !== "pt" && post.language !== "pt-PT")
  .map((post) => ({
    title: post.title,
    description: post.description,
    slug: post.slug,
    publishedAt: post.publishedAt,
    modifiedAt: post.modifiedAt,
    author: post.author,
  }));

export function render(url: string) {
  applyUrlLanguage(url);
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <AppShell>
        <StaticRouter location={url}>
          <AppTree />
        </StaticRouter>
      </AppShell>
    </HelmetProvider>
  );

  const helmet = helmetContext.helmet;
  if (!helmet) {
    throw new Error(`Helmet context missing for ${url}`);
  }

  return {
    html,
    head: [helmet.title.toString(), helmet.meta.toString(), helmet.link.toString(), helmet.script.toString()].join("\n"),
    htmlAttributes: helmet.htmlAttributes.toString(),
  };
}
