import type { BlogCategoryId, BlogPost } from "@/content/blog/types";

function parseScalar(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    try {
      return JSON.parse(trimmed.startsWith("'") ? `"${trimmed.slice(1, -1)}"` : trimmed) as string;
    } catch {
      return trimmed.slice(1, -1);
    }
  }
  return trimmed;
}

export function parseMarkdownPost(raw: string): BlogPost {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error("Blog post is missing frontmatter.");
  }

  const fields: Record<string, string | string[] | boolean> = {};
  const lines = match[1].split("\n");
  let currentList: string | null = null;

  for (const line of lines) {
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentList) {
      const existing = fields[currentList];
      const values = Array.isArray(existing) ? existing : [];
      values.push(parseScalar(listItem[1]));
      fields[currentList] = values;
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
    if (rawValue === "true" || rawValue === "false") {
      fields[key] = rawValue === "true";
    } else {
      fields[key] = parseScalar(rawValue);
    }
  }

  const slug = String(fields.slug ?? "");
  if (!slug) {
    throw new Error("Blog post is missing a slug.");
  }

  return {
    title: String(fields.title ?? ""),
    description: String(fields.description ?? ""),
    excerpt: String(fields.excerpt ?? fields.description ?? ""),
    slug,
    author: String(fields.author ?? "Coompass"),
    authorProfile: fields.authorProfile ? String(fields.authorProfile) : undefined,
    publishedAt: String(fields.publishedAt ?? ""),
    modifiedAt: String(fields.modifiedAt ?? fields.publishedAt ?? ""),
    category: String(fields.category ?? "coompass-news") as BlogCategoryId,
    tags: Array.isArray(fields.tags) ? fields.tags : [],
    coverImage: fields.coverImage ? String(fields.coverImage) : undefined,
    coverImageAlt: fields.coverImageAlt ? String(fields.coverImageAlt) : undefined,
    body: match[2].trim(),
    mediumUrl: fields.mediumUrl ? String(fields.mediumUrl) : undefined,
    mediumId: fields.mediumId ? String(fields.mediumId) : undefined,
    historical: Boolean(fields.historical),
    publicationStatus: fields.publicationStatus === "draft" ? "draft" : "published",
    language: String(fields.language ?? "en"),
    commercialCta: Boolean(fields.commercialCta),
    series: fields.series ? String(fields.series) : undefined,
    translationOf: fields.translationOf ? String(fields.translationOf) : undefined,
    translationId: fields.translationId ? String(fields.translationId) : undefined,
    ogImage: fields.ogImage ? String(fields.ogImage) : undefined,
    coverImageCaption: fields.coverImageCaption ? String(fields.coverImageCaption) : undefined,
    categoryLabel: fields.categoryLabel ? String(fields.categoryLabel) : undefined,
  };
}

export function readingTimeMinutes(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
