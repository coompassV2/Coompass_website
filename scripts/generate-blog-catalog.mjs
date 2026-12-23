import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const postsDir = join(root, "src/content/blog/posts");
const outputPath = join(root, "src/content/blog/catalog.ts");

function parseScalar(value) {
  const trimmed = value.trim();
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
    return JSON.parse(trimmed);
  }
  return trimmed;
}

function parsePost(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error("Blog post is missing frontmatter.");
  const fields = {};
  let currentList = null;
  for (const line of match[1].split("\n")) {
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentList) {
      fields[currentList] = [...(fields[currentList] ?? []), parseScalar(listItem[1])];
      continue;
    }
    const pair = line.match(/^([A-Za-z0-9]+):\s*(.*)$/);
    if (!pair) continue;
    const [, key, rawValue] = pair;
    if (!rawValue) {
      currentList = key;
      fields[key] = [];
      continue;
    }
    currentList = null;
    fields[key] = parseScalar(rawValue);
  }
  const words = match[2].trim().split(/\s+/).filter(Boolean).length;
  return {
    title: fields.title ?? "",
    description: fields.description ?? "",
    excerpt: fields.excerpt ?? fields.description ?? "",
    slug: fields.slug ?? "",
    author: fields.author ?? "Coompass",
    authorProfile: fields.authorProfile ?? "",
    publishedAt: fields.publishedAt ?? "",
    modifiedAt: fields.modifiedAt ?? fields.publishedAt ?? "",
    category: fields.category ?? "coompass-news",
    tags: fields.tags ?? [],
    coverImage: fields.coverImage ?? "",
    coverImageAlt: fields.coverImageAlt ?? "",
    mediumUrl: fields.mediumUrl ?? "",
    mediumId: fields.mediumId ?? "",
    historical: Boolean(fields.historical),
    publicationStatus: fields.publicationStatus === "draft" ? "draft" : "published",
    language: fields.language ?? "en",
    commercialCta: Boolean(fields.commercialCta),
    series: fields.series ?? "",
    translationOf: fields.translationOf ?? "",
    translationId: fields.translationId ?? "",
    ogImage: fields.ogImage ?? "",
    coverImageCaption: fields.coverImageCaption ?? "",
    categoryLabel: fields.categoryLabel ?? "",
    readingTimeMinutes: Math.max(1, Math.round(words / 200)),
  };
}

const posts = readdirSync(postsDir)
  .filter((name) => name.endsWith(".md"))
  .map((name) => parsePost(readFileSync(join(postsDir, name), "utf8")))
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title));

const output = `import type { BlogPost } from "@/content/blog/types";

export type BlogCatalogEntry = Omit<BlogPost, "body"> & { readingTimeMinutes: number };

export const blogCatalog: BlogCatalogEntry[] = ${JSON.stringify(posts, null, 2)};
`;

writeFileSync(outputPath, output);
console.log(`Wrote ${posts.length} blog catalog entries`);
