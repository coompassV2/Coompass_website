import type { ComponentType } from "react";

type BlogArticleProps = { slug?: string };

let BlogPage: ComponentType | null = null;
let BlogArticlePage: ComponentType<BlogArticleProps> | null = null;

export function registerBlogPages(pages: {
  Blog: ComponentType;
  BlogArticle: ComponentType<BlogArticleProps>;
}) {
  BlogPage = pages.Blog;
  BlogArticlePage = pages.BlogArticle;
}

export function getRegisteredBlogPage() {
  return BlogPage;
}

export function getRegisteredBlogArticlePage() {
  return BlogArticlePage;
}
