import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./i18n";
import { applyUrlLanguage } from "./i18n";
import { HelmetProvider } from "react-helmet-async";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element missing");
}

async function start() {
  applyUrlLanguage(window.location.pathname);
  const path = window.location.pathname.replace(/\.html$/, "");
  if (path === "/blog" || path.startsWith("/blog/") || path === "/pt/blog" || path.startsWith("/pt/blog/")) {
    const [{ default: Blog }, { default: BlogArticle }, registry] = await Promise.all([
      import("@/pages/Blog"),
      import("@/pages/BlogArticle"),
      import("@/content/blog/pageRegistry"),
    ]);
    registry.registerBlogPages({ Blog, BlogArticle });
  }

  const tree = (
    <React.StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </React.StrictMode>
  );

  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, tree, {
      onRecoverableError(error, errorInfo) {
        console.error("Recoverable hydration error", error, errorInfo);
      },
    });
  } else {
    createRoot(rootElement).render(tree);
  }
}

void start();
