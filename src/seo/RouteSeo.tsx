import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { OG_IMAGE_URL, getPublicRoute } from "@/seo/routes";

export function RouteSeo() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const route = getPublicRoute(pathname);
  const lang = route?.language === "pt" || (!route && i18n.resolvedLanguage?.toLowerCase().startsWith("pt")) ? "pt" : "en";

  if (!route) {
    return (
      <Helmet htmlAttributes={{ lang: i18n.resolvedLanguage?.toLowerCase().startsWith("pt") ? "pt" : "en" }}>
        <title>Page not found | Coompass</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
    );
  }

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      <meta name="robots" content={route.robots ?? "index, follow"} />
      <link rel="canonical" href={route.canonical} />
      <meta property="og:type" content={route.ogType ?? "website"} />
      <meta property="og:site_name" content="Coompass" />
      <meta property="og:locale" content={route.language === "pt" ? "pt_PT" : "en_US"} />
      <meta property="og:url" content={route.canonical} />
      <meta property="og:title" content={route.title} />
      <meta property="og:description" content={route.description} />
      <meta property="og:image" content={route.image ?? OG_IMAGE_URL} />
      {route.publishedTime ? <meta property="article:published_time" content={route.publishedTime} /> : null}
      {route.modifiedTime ? <meta property="article:modified_time" content={route.modifiedTime} /> : null}
      {route.author ? <meta property="article:author" content={route.author} /> : null}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={route.title} />
      <meta name="twitter:description" content={route.description} />
      <meta name="twitter:image" content={route.image ?? OG_IMAGE_URL} />
      {route.jsonLd.map((entry) => (
        <script key={String(entry["@type"])} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
}
