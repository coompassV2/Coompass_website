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
const { render, publicPaths } = await import(serverEntry);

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
  "/customer-stories",
  "/customer-stories/brisa",
  "/customer-stories/cruz-vermelha-sonae-sierra",
  "/customer-stories/grace",
];

if (!Array.isArray(publicPaths) || requiredPublicPaths.some((path) => !publicPaths.includes(path))) {
  throw new Error(`Expected the 18 public paths, received ${publicPaths?.length ?? 0}`);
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
  if (!document.includes("https://coompass.org/og/coompass-og.jpg")) {
    throw new Error(`${routePath} is missing the local Open Graph image`);
  }
  if (routePath === "/" && (!document.includes("/images/marketing/v1/what-we-do-initiatives.webp") || !document.includes("C-4.7-desktop.webp"))) {
    throw new Error("Homepage is missing local marketing images or approved hero posters");
  }

  const outputPath = routePath === "/" ? templatePath : join(root, "dist", `${routePath.slice(1)}.html`);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, document);
  console.log(`prerendered ${routePath} -> ${outputPath}`);
}
