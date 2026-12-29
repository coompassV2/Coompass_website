export const SITE_ORIGIN = "https://coompass.org";
export const OG_IMAGE_URL = "https://coompass.org/og/coompass-og.jpg";

import { canReviewUnpublishedContent } from "@/content/publication";
import { customerStories, getPublishedCustomerStories, isStoryPublic } from "@/content/customerStories";
import { blogCatalog, type BlogCatalogEntry } from "@/content/blog/catalog";
import { SOLUTION_PAGES } from "@/content/solutionPages";
import { SOLUTION_PAGES_PT } from "@/content/solutionPages.pt";
import { ARTICLE_001_FAQS, ARTICLE_001_ID } from "@/content/blog/article001";
import { ARTICLE_002_FAQS, ARTICLE_002_ID } from "@/content/blog/article002";
import type { BlogPost } from "@/content/blog/types";
import { getLocaleRoutePair } from "@/seo/localeRoutes";
import { PT_ROUTE_SEO } from "@/seo/ptSeo";

export type PublicRouteSeo = {
  path: string;
  title: string;
  description: string;
  canonical: string;
  jsonLd: Record<string, unknown>[];
  robots?: string;
  ogType?: "website" | "article";
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  language?: string;
  htmlLang?: "en" | "pt-PT";
  hreflang?: { lang: string; href: string }[];
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Coompass",
  url: `${SITE_ORIGIN}/`,
  email: "hello@coompass.org",
};

function webPage(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    isPartOf: {
      "@type": "WebSite",
      name: "Coompass",
      url: `${SITE_ORIGIN}/`,
    },
  };
}

function route(
  path: string,
  title: string,
  description: string,
  jsonLd: Record<string, unknown>[] = [],
): PublicRouteSeo {
  const canonical = path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
  return {
    path,
    title,
    description,
    canonical,
    jsonLd: [webPage(title, description, canonical), ...jsonLd],
  };
}

export const publicRoutes: PublicRouteSeo[] = [
  route(
    "/",
    "Social Impact Management Platform | Coompass",
    "Coompass helps organizations manage volunteering, employee engagement, partnerships and impact reporting in one platform.",
    [organization],
  ),
  route(
    "/about-us",
    "About Us - Technology for Social Impact | Coompass",
    "Coompass builds the infrastructure organizations use to run social impact operations.",
  ),
  route(
    "/services",
    "Social Impact Management Platform | Coompass",
    "Manage volunteering, employee engagement, partnerships and impact records in one social impact management platform.",
  ),
  route(
    "/pricing",
    "Pricing for social impact programmes | Coompass",
    "Compare company, nonprofit and individual plans. Company programmes start at 250€ per month, with custom solutions available after a conversation.",
  ),
  route(
    "/personas/companies",
    "Social Impact Management for Companies | Coompass",
    "Run corporate volunteering, employee engagement, partner collaboration and impact reporting with clearer records.",
  ),
  route(
    "/personas/nonprofits",
    "Social Impact Platform for Nonprofits | Coompass",
    "Coordinate programs, partners and volunteers with clearer operational records.",
  ),
  route(
    "/personas/universities-schools",
    "Social Impact for Universities & Schools | Coompass",
    "Coordinate student and institutional social impact initiatives, participation and reporting.",
  ),
  route(
    "/personas/municipalities",
    "Community Impact for Municipalities | Coompass",
    "Coordinate local partners and social programs across a territory.",
  ),
  route(
    "/personas/investors-stakeholders",
    "Social Impact for Investors & Stakeholders | Coompass",
    "Give boards and stakeholders a clearer view of social impact programs and participation.",
  ),
  route(
    "/for-nonprofits",
    "Nonprofit Programs & Collaboration | Coompass",
    "How nonprofits present programs and connect with companies and volunteers.",
  ),
  route(
    "/for-volunteers",
    "Volunteering Information | Coompass",
    "How individuals can take part in volunteering through Coompass.",
  ),
  route(
    "/help-center",
    "Help Center | Coompass",
    "Support information and a way to contact Coompass.",
  ),
  route(
    "/terms-conditions",
    "Terms & Conditions | Coompass",
    "Terms for using the Coompass website and services.",
  ),
  route(
    "/privacy-policy",
    "Privacy Policy | Coompass",
    "How Coompass describes the handling of personal information on this website.",
  ),
  ...SOLUTION_PAGES.map((page) =>
    route(page.path, page.seoTitle, page.seoDescription, [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: page.navLabel, item: `${SITE_ORIGIN}${page.path}` },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: page.h1,
        description: page.seoDescription,
        url: `${SITE_ORIGIN}${page.path}`,
        provider: {
          "@type": "Organization",
          name: "Coompass",
          url: `${SITE_ORIGIN}/`,
        },
        areaServed: "PT",
        serviceType: page.navLabel,
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ]),
  ),
  {
    ...route(
      "/thank-you/demo",
      "Your demo is booked. | Coompass",
      "Thank you for booking a Coompass demo.",
    ),
    robots: "noindex, follow",
  },
  {
    ...route(
      "/thank-you/contact",
      "Thank you for getting in touch. | Coompass",
      "Thank you for contacting Coompass.",
    ),
    robots: "noindex, follow",
  },
  ...customerStories.filter(isStoryPublic).flatMap((story) => [
    route(story.path, story.seoTitle, story.seoDescription),
  ]),
  ...(customerStories.some(isStoryPublic)
    ? [
        route(
          "/customer-stories",
          "Customer Stories | Coompass",
          "See how companies and institutions use Coompass to turn social commitments into action.",
        ),
      ]
    : []),
  route(
    "/blog",
    "Blog | Social Impact Management Insights | Coompass",
    "Articles on corporate volunteering, social impact, ESG, nonprofit partnerships and Coompass news.",
  ),
  ...blogCatalog
    .filter((post) => post.publicationStatus === "published" && post.language !== "pt" && post.language !== "pt-PT")
    .map(blogRoute),
  ...buildPortugueseRoutes(),
];

function canonicalFor(path: string): string {
  return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

function withLanguageAlternates(entry: PublicRouteSeo): PublicRouteSeo {
  const pair = getLocaleRoutePair(entry.path);
  const htmlLang = entry.path === "/pt" || entry.path.startsWith("/pt/") ? "pt-PT" : entry.language === "pt" || entry.language === "pt-PT" ? "pt-PT" : "en";
  if (!pair?.translated) {
    return { ...entry, htmlLang, language: entry.language ?? (htmlLang === "pt-PT" ? "pt" : "en") };
  }

  return {
    ...entry,
    htmlLang,
    language: htmlLang === "pt-PT" ? "pt" : "en",
    hreflang: [
      { lang: "en", href: canonicalFor(pair.en) },
      { lang: "pt-PT", href: canonicalFor(pair.pt) },
      { lang: "x-default", href: canonicalFor(pair.en) },
    ],
  };
}

function ptRoute(path: string, jsonLd: Record<string, unknown>[] = []): PublicRouteSeo {
  const seo = PT_ROUTE_SEO[path];
  if (!seo) {
    throw new Error(`Missing Portuguese SEO copy for ${path}`);
  }
  return route(path, seo.title, seo.description, jsonLd);
}

function buildPortugueseRoutes(): PublicRouteSeo[] {
  const stories = getPublishedCustomerStories("pt-PT");
  return [
    ptRoute("/pt", [organization]),
    ptRoute("/pt/sobre-nos"),
    ptRoute("/pt/servicos"),
    ptRoute("/pt/precos"),
    ptRoute("/pt/para-empresas"),
    ptRoute("/pt/para-organizacoes-sociais"),
    ptRoute("/pt/para-universidades-e-escolas"),
    ptRoute("/pt/para-municipios"),
    ptRoute("/pt/para-investidores-e-parceiros"),
    ptRoute("/pt/programas-organizacoes-sociais"),
    ptRoute("/pt/informacao-voluntariado"),
    ptRoute("/pt/centro-de-ajuda"),
    ptRoute("/pt/termos-e-condicoes"),
    ptRoute("/pt/politica-de-privacidade"),
    ...SOLUTION_PAGES_PT.map((page) =>
      route(page.path, page.seoTitle, page.seoDescription, [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_ORIGIN}/pt` },
            { "@type": "ListItem", position: 2, name: page.navLabel, item: `${SITE_ORIGIN}${page.path}` },
          ],
        },
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.h1,
          description: page.seoDescription,
          url: `${SITE_ORIGIN}${page.path}`,
          provider: {
            "@type": "Organization",
            name: "Coompass",
            url: `${SITE_ORIGIN}/`,
          },
          areaServed: "PT",
          serviceType: page.navLabel,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ]),
    ),
    {
      ...ptRoute("/pt/obrigado/demonstracao"),
      robots: "noindex, follow",
    },
    {
      ...ptRoute("/pt/obrigado/contacto"),
      robots: "noindex, follow",
    },
    ...stories.map((story) => route(story.path, story.seoTitle, story.seoDescription)),
    ...(stories.length > 0 ? [ptRoute("/pt/casos-de-sucesso")] : []),
    ptRoute("/pt/blog"),
    ...blogCatalog
      .filter(
        (post) =>
          post.publicationStatus === "published" && (post.language === "pt" || post.language === "pt-PT"),
      )
      .map(blogRoute),
  ];
}

function getBlogPostPath(post: Pick<BlogPost, "slug" | "language">): string {
  return post.language === "pt" || post.language === "pt-PT" ? `/pt/blog/${post.slug}` : `/blog/${post.slug}`;
}

function blogRoute(post: BlogCatalogEntry): PublicRouteSeo {
  const path = getBlogPostPath(post);
  const canonical = `${SITE_ORIGIN}${path}`;
  const imagePath = post.ogImage || post.coverImage;
  const image = imagePath ? `${SITE_ORIGIN}${imagePath}` : OG_IMAGE_URL;
  const portuguese = post.language === "pt" || post.language === "pt-PT";
  const faqs =
    post.translationId === ARTICLE_001_ID
      ? portuguese
        ? ARTICLE_001_FAQS.pt
        : ARTICLE_001_FAQS.en
      : post.translationId === ARTICLE_002_ID
        ? portuguese
          ? ARTICLE_002_FAQS.pt
          : ARTICLE_002_FAQS.en
        : [];
  return {
    path,
    title: `${post.title} | Coompass`,
    description: post.description,
    canonical,
    ogType: "article",
    image,
    imageWidth: post.ogImage ? 1200 : undefined,
    imageHeight: post.ogImage ? 630 : undefined,
    publishedTime: post.publishedAt,
    modifiedTime: post.modifiedAt,
    author: post.author,
    language: portuguese ? "pt" : post.language,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.modifiedAt,
        inLanguage: portuguese ? "pt-PT" : post.language,
        mainEntityOfPage: canonical,
        image,
        author: {
          "@type": "Organization",
          name: post.author,
          url: post.authorProfile || `${SITE_ORIGIN}/about-us`,
        },
        publisher: {
          "@type": "Organization",
          name: "Coompass",
          url: `${SITE_ORIGIN}/`,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_ORIGIN}/favicon.png`,
          },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: portuguese ? "Início" : "Home", item: portuguese ? `${SITE_ORIGIN}/pt` : `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: portuguese ? `${SITE_ORIGIN}/pt/blog` : `${SITE_ORIGIN}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: canonical },
        ],
      },
      ...(faqs.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };
}

const reviewCustomerStoryRoutes: PublicRouteSeo[] = [
  ...(customerStories.some(isStoryPublic)
    ? []
    : [
        {
          ...route(
            "/customer-stories",
            "Customer Stories | Coompass",
            "See how companies and institutions use Coompass to turn social commitments into action.",
          ),
          robots: "noindex, nofollow",
        },
      ]),
  ...customerStories
    .filter((story) => !isStoryPublic(story))
    .flatMap((story) => [
      {
        ...route(story.path, story.seoTitle, story.seoDescription),
        robots: "noindex, nofollow",
      },
      {
        ...route("/pt/casos-de-sucesso/iseg", "ISEG Civic Scholar Programme | Caso de sucesso Coompass", "Como o ISEG utiliza a Coompass para coordenar o envolvimento social no ensino superior."),
        robots: "noindex, nofollow",
      },
    ]),
];

export function normalizePublicPath(pathname: string): string {
  const withoutHtml = pathname.endsWith(".html") ? pathname.slice(0, -".html".length) : pathname;
  const collapsed = withoutHtml === "/index" ? "/" : withoutHtml;
  if (collapsed.length > 1 && collapsed.endsWith("/")) return collapsed.slice(0, -1);
  return collapsed || "/";
}

export function getPublicRoute(pathname: string): PublicRouteSeo | undefined {
  const path = normalizePublicPath(pathname);
  const published = publicRoutes.find((entry) => entry.path === path);
  if (published) {
    return withLanguageAlternates(published);
  }

  if (!canReviewUnpublishedContent()) {
    return undefined;
  }

  const reviewPost = blogCatalog.find(
    (post) => getBlogPostPath(post) === path && post.publicationStatus !== "published" && canReviewUnpublishedContent(),
  );
  if (reviewPost) {
    return {
      ...blogRoute(reviewPost),
      robots: "noindex, nofollow",
    };
  }

  const review = reviewCustomerStoryRoutes.find((entry) => entry.path === path);
  return review ? withLanguageAlternates(review) : undefined;
}

export function getPrerenderPaths(): string[] {
  const paths = publicRoutes.map((entry) => entry.path);
  if (!canReviewUnpublishedContent()) {
    return paths;
  }

  const reviewPosts = blogCatalog
    .filter((post) => post.publicationStatus !== "published")
    .map((post) => getBlogPostPath(post));

  return [...paths, ...reviewCustomerStoryRoutes.map((entry) => entry.path), ...reviewPosts];
}
