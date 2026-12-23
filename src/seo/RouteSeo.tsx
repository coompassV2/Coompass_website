import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { OG_IMAGE_URL, getPublicRoute } from "@/seo/routes";
import { getLocaleFromPath, htmlLang } from "@/i18n/locale";

export function RouteSeo() {
  const { pathname } = useLocation();
  const route = getPublicRoute(pathname);
  const locale = getLocaleFromPath(pathname);
  const lang = route?.htmlLang ?? htmlLang(locale);

  if (!route) {
    return (
      <Helmet htmlAttributes={{ lang }}>
        <title>{locale === "pt-PT" ? "Página não encontrada | Coompass" : "Page not found | Coompass"}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
    );
  }

  const ogLocale = route.htmlLang === "pt-PT" || route.language === "pt" ? "pt_PT" : "en_US";

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{route.title}</title>
      <meta name="description" content={route.description} />
      <meta name="robots" content={route.robots ?? "index, follow"} />
      <link rel="canonical" href={route.canonical} />
      {route.hreflang?.map((alternate) => (
        <link key={`${alternate.lang}-${alternate.href}`} rel="alternate" hrefLang={alternate.lang} href={alternate.href} />
      ))}
      <meta property="og:type" content={route.ogType ?? "website"} />
      <meta property="og:site_name" content="Coompass" />
      <meta property="og:locale" content={ogLocale} />
      {route.hreflang
        ?.filter((alternate) => alternate.lang !== "x-default" && alternate.href !== route.canonical)
        .map((alternate) => (
          <meta
            key={`og-locale-${alternate.lang}`}
            property="og:locale:alternate"
            content={alternate.lang === "pt-PT" ? "pt_PT" : "en_US"}
          />
        ))}
      <meta property="og:url" content={route.canonical} />
      <meta property="og:title" content={route.title} />
      <meta property="og:description" content={route.description} />
      <meta property="og:image" content={route.image ?? OG_IMAGE_URL} />
      {route.imageWidth ? <meta property="og:image:width" content={String(route.imageWidth)} /> : null}
      {route.imageHeight ? <meta property="og:image:height" content={String(route.imageHeight)} /> : null}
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
