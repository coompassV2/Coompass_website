import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const templatePath = join(root, "dist/index.html");
const template = readFileSync(templatePath, "utf8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error("Client template is missing an empty #root. Refusing to prerender over existing content.");
}

const serverEntry = pathToFileURL(join(root, "build/ssr/entry-server.js")).href;
const { render, publicPaths, publishedBlogPosts } = await import(serverEntry);

const requiredPublicPaths = [
  "/",
  "/about-us",
  "/services",
  "/pricing",
  "/personas/companies",
  "/personas/nonprofits",
  "/personas/universities-schools",
  "/personas/municipalities",
  "/personas/investors-stakeholders",
  "/for-nonprofits",
  "/for-volunteers",
  "/help-center",
  "/terms-conditions",
  "/privacy-policy",
  "/solutions/corporate-volunteering",
  "/solutions/social-impact-management",
  "/solutions/social-impact-reporting",
  "/solutions/nonprofit-partnerships",
  "/solutions/volunteer-management",
  "/customer-stories",
  "/customer-stories/brisa",
  "/customer-stories/cruz-vermelha-sonae-sierra",
  "/customer-stories/grace",
];

if (!Array.isArray(publicPaths) || requiredPublicPaths.some((path) => !publicPaths.includes(path))) {
  throw new Error(`Expected the 18 public paths, received ${publicPaths?.length ?? 0}`);
}
if (!publicPaths.includes("/blog")) {
  throw new Error("Expected /blog to be prerendered.");
}
const requiredPortuguesePaths = [
  "/pt",
  "/pt/sobre-nos",
  "/pt/precos",
  "/pt/servicos",
  "/pt/solucoes/voluntariado-empresarial",
  "/pt/casos-de-sucesso/brisa",
  "/pt/blog",
  "/pt/blog/como-criar-programa-voluntariado-empresarial",
  "/pt/blog/o-que-e-gestao-de-impacto-social",
];
if (requiredPortuguesePaths.some((path) => !publicPaths.includes(path))) {
  throw new Error("Expected Portuguese routes to be prerendered.");
}
const articlePaths = publicPaths.filter((path) => path.startsWith("/blog/"));
if (articlePaths.length === 0) {
  throw new Error("Expected published blog article paths to be prerendered.");
}
if (!publicPaths.includes("/blog/how-to-build-a-corporate-volunteering-programme")) {
  throw new Error("Expected the English Article 001 path to be prerendered.");
}
if (!publicPaths.includes("/blog/what-is-social-impact-management")) {
  throw new Error("Expected the English Article 002 path to be prerendered.");
}
if (publicPaths.includes("/customer-stories/iseg") && process.env.VERCEL_ENV === "production") {
  throw new Error("ISEG must remain unpublished in production prerendering.");
}

const assetReferences = [...template.matchAll(/\/assets\/[^"']+/g)].map((match) => match[0]);
if (!assetReferences.some((asset) => asset.endsWith(".js")) || !assetReferences.some((asset) => asset.endsWith(".css"))) {
  throw new Error("Client template is missing hashed JavaScript or CSS references.");
}

for (const routePath of publicPaths) {
  const rendered = await render(routePath);
  const htmlAttributes = rendered.htmlAttributes?.trim();
  let document = template.replace("<html lang=\"en\">", htmlAttributes ? `<html ${htmlAttributes}>` : "<html lang=\"en\">");
  document = document.replace("</head>", `${rendered.head}\n</head>`);
  document = document.replace('<div id="root"></div>', `<div id="root">${rendered.html}</div>`);

  const titleCount = document.match(/<title[\s>]/g)?.length ?? 0;
  const descriptionCount = document.match(/name="description"/g)?.length ?? 0;
  const canonicalCount = document.match(/rel="canonical"/g)?.length ?? 0;
  if (titleCount !== 1 || descriptionCount !== 1 || canonicalCount !== 1 || !document.includes("<h1")) {
    throw new Error(
      `${routePath} failed head checks (titles=${titleCount}, descriptions=${descriptionCount}, canonicals=${canonicalCount})`,
    );
  }
  if (document.includes("gptengineer") || document.includes("priceCurrency")) {
    throw new Error(`${routePath} contains a removed script or unsupported price schema`);
  }
  for (const blocked of ["unsplash.com", "images.unsplash.com", "coompass.lovable.app", "img.icons8.com", "i.ibb.co", "fonts.googleapis.com"]) {
    if (document.includes(blocked)) {
      throw new Error(`${routePath} still references blocked external asset host: ${blocked}`);
    }
  }
  const hasDefaultOg = document.includes("https://coompass.org/og/coompass-og.jpg");
  const hasLocalBlogOg = document.includes("https://coompass.org/images/blog/");
  if (!hasDefaultOg && !hasLocalBlogOg) {
    throw new Error(`${routePath} is missing the local Open Graph image`);
  }
  if (routePath === "/" && (!document.includes("/images/marketing/v1/what-we-do-initiatives.webp") || !document.includes("C-4.7-desktop.webp"))) {
    throw new Error("Homepage is missing local marketing images or approved hero posters");
  }
  if ((routePath === "/pt" || routePath.startsWith("/pt/")) && !document.includes('lang="pt-PT"')) {
    throw new Error(`${routePath} is missing html lang=pt-PT`);
  }
  if (
    (routePath === "/pt" || routePath.startsWith("/pt/")) &&
    !routePath.startsWith("/pt/obrigado") &&
    routePath !== "/pt/casos-de-sucesso/iseg" &&
    !document.includes('hreflang="pt-PT"') &&
    !document.includes('hrefLang="pt-PT"')
  ) {
    throw new Error(`${routePath} is missing Portuguese hreflang`);
  }

  const outputPath = routePath === "/" ? templatePath : join(root, "dist", `${routePath.slice(1)}.html`);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, document);
  console.log(`prerendered ${routePath} -> ${outputPath}`);
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const sitemapExcluded = new Set([
  "/customer-stories/iseg",
  "/pt/casos-de-sucesso/iseg",
  "/thank-you/demo",
  "/thank-you/contact",
  "/pt/obrigado/demonstracao",
  "/pt/obrigado/contacto",
]);
const sitemapPaths = publicPaths.filter((path) => !sitemapExcluded.has(path));
const localePairs = [
  ["/", "/pt"],
  ["/about-us", "/pt/sobre-nos"],
  ["/pricing", "/pt/precos"],
  ["/services", "/pt/servicos"],
  ["/personas/companies", "/pt/para-empresas"],
  ["/personas/nonprofits", "/pt/para-organizacoes-sociais"],
  ["/personas/universities-schools", "/pt/para-universidades-e-escolas"],
  ["/personas/municipalities", "/pt/para-municipios"],
  ["/personas/investors-stakeholders", "/pt/para-investidores-e-parceiros"],
  ["/solutions/corporate-volunteering", "/pt/solucoes/voluntariado-empresarial"],
  ["/solutions/social-impact-management", "/pt/solucoes/gestao-de-impacto-social"],
  ["/solutions/social-impact-reporting", "/pt/solucoes/medicao-e-reporting-de-impacto-social"],
  ["/solutions/nonprofit-partnerships", "/pt/solucoes/parcerias-sociais"],
  ["/solutions/volunteer-management", "/pt/solucoes/gestao-de-voluntariado"],
  ["/customer-stories", "/pt/casos-de-sucesso"],
  ["/customer-stories/brisa", "/pt/casos-de-sucesso/brisa"],
  ["/customer-stories/cruz-vermelha-sonae-sierra", "/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra"],
  ["/customer-stories/grace", "/pt/casos-de-sucesso/grace"],
  ["/for-nonprofits", "/pt/programas-organizacoes-sociais"],
  ["/for-volunteers", "/pt/informacao-voluntariado"],
  ["/help-center", "/pt/centro-de-ajuda"],
  ["/terms-conditions", "/pt/termos-e-condicoes"],
  ["/privacy-policy", "/pt/politica-de-privacidade"],
  ["/blog", "/pt/blog"],
  ["/blog/how-to-build-a-corporate-volunteering-programme", "/pt/blog/como-criar-programa-voluntariado-empresarial"],
  ["/blog/what-is-social-impact-management", "/pt/blog/o-que-e-gestao-de-impacto-social"],
];
const pairByPath = new Map(localePairs.flatMap(([en, pt]) => [[en, { en, pt }], [pt, { en, pt }]]));

function absoluteUrl(path) {
  return `https://coompass.org${path === "/" ? "/" : path}`;
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapPaths
  .map((path) => {
    const loc = absoluteUrl(path);
    const pair = pairByPath.get(path);
    if (!pair) {
      return `  <url><loc>${loc}</loc></url>`;
    }
    return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${absoluteUrl(pair.en)}" />
    <xhtml:link rel="alternate" hreflang="pt-PT" href="${absoluteUrl(pair.pt)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(pair.en)}" />
  </url>`;
  })
  .join("\n")}
</urlset>
`;
writeFileSync(join(root, "dist/sitemap.xml"), sitemap);

const rssItems = (publishedBlogPosts ?? [])
  .map(
    (post) => `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>https://coompass.org/blog/${xmlEscape(post.slug)}</link>
      <guid>https://coompass.org/blog/${xmlEscape(post.slug)}</guid>
      <pubDate>${new Date(`${post.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${xmlEscape(post.description)}</description>
      <author>${xmlEscape(post.author)}</author>
    </item>`,
  )
  .join("\n");
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Coompass Blog</title>
    <link>https://coompass.org/blog</link>
    <description>Articles on social impact management, corporate volunteering and nonprofit partnerships.</description>
    <language>en</language>
${rssItems}
  </channel>
</rss>
`;
writeFileSync(join(root, "dist/rss.xml"), rss);
