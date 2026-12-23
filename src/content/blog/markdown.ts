const SAFE_URL = /^(https?:\/\/|mailto:|\/)/i;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sanitizeUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!SAFE_URL.test(trimmed) || trimmed.toLowerCase().startsWith("javascript:")) {
    return null;
  }
  return trimmed;
}

function renderInline(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_match, alt: string, src: string) => {
    const safe = sanitizeUrl(src);
    if (!safe) return escapeHtml(alt);
    return `<img src="${escapeHtml(safe)}" alt="${escapeHtml(alt)}" loading="lazy" />`;
  });
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    const safe = sanitizeUrl(href);
    if (!safe) return label;
    const internal = safe.startsWith("/") || safe.startsWith("https://coompass.org");
    const hrefValue = safe.startsWith("https://coompass.org") ? safe.replace("https://coompass.org", "") || "/" : safe;
    return `<a href="${escapeHtml(hrefValue)}"${internal ? "" : ' target="_blank" rel="noopener noreferrer"'}>${label}</a>`;
  });
  html = html.replace(/\*\*\*([^*]+)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*\*([^*]+)\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*\*([^*]+)\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*([^*]+)\*\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  html = html.replace(/\*+/g, "");
  html = html.replace(/`([^`]+)`/g, "<code>$1</code>");
  return html;
}

export type TocItem = { id: string; text: string; level: number };

const LEADING_IMAGE = /^!\[([^\]]*)\]\(([^)]+)\)$/;

export function suppressDuplicateLeadingCover(markdown: string, coverImage?: string): string {
  if (!coverImage) return markdown;

  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let index = 0;
  while (index < lines.length && !lines[index].trim()) {
    index += 1;
  }

  const match = lines[index]?.trim().match(LEADING_IMAGE);
  if (!match || match[2].trim() !== coverImage) {
    return markdown;
  }

  lines.splice(index, 1);
  return lines.join("\n");
}

function headingId(text: string, used: Set<string>): string {
  const base =
    text
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-|-$/g, "") || "section";
  let id = base;
  let i = 2;
  while (used.has(id)) {
    id = `${base}-${i}`;
    i += 1;
  }
  used.add(id);
  return id;
}

function isTableSeparator(line: string): boolean {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function renderMarkdown(
  markdown: string,
  options?: { coverImage?: string; renderFigure?: (id: string) => string | null },
): { html: string; toc: TocItem[] } {
  const lines = suppressDuplicateLeadingCover(markdown, options?.coverImage).replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  const toc: TocItem[] = [];
  const usedIds = new Set<string>();
  let listType: "ul" | "ol" | null = null;
  let paragraph: string[] = [];
  let quote: string[] = [];
  let inCode = false;
  let code: string[] = [];
  let index = 0;

  const flushParagraph = () => {
    if (paragraph.length) {
      html.push(`<p>${renderInline(paragraph.join(" "))}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  };
  const flushQuote = () => {
    if (quote.length) {
      html.push(`<blockquote>${quote.map((line) => `<p>${renderInline(line)}</p>`).join("")}</blockquote>`);
      quote = [];
    }
  };

  while (index < lines.length) {
    const rawLine = lines[index];
    const line = rawLine.trimEnd();
    index += 1;
    if (line.startsWith("```")) {
      flushParagraph();
      flushList();
      flushQuote();
      if (inCode) {
        html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
        code = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      code.push(rawLine);
      continue;
    }
    if (!line.trim()) {
      flushParagraph();
      flushList();
      flushQuote();
      continue;
    }
    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    if (heading) {
      flushParagraph();
      flushList();
      flushQuote();
      const level = heading[1].length;
      const text = heading[2].replace(/[*`]/g, "");
      const id = headingId(text, usedIds);
      toc.push({ id, text, level });
      html.push(`<h${level} id="${id}">${renderInline(heading[2])}</h${level}>`);
      continue;
    }
    if (line.startsWith("> ")) {
      flushParagraph();
      flushList();
      quote.push(line.slice(2));
      continue;
    }
    const unordered = line.match(/^[-*]\s+(.*)$/);
    const ordered = line.match(/^\d+\.\s+(.*)$/);
    if (unordered || ordered) {
      flushParagraph();
      flushQuote();
      const nextType = unordered ? "ul" : "ol";
      if (listType !== nextType) {
        flushList();
        html.push(`<${nextType}>`);
        listType = nextType;
      }
      html.push(`<li>${renderInline((unordered ?? ordered)![1])}</li>`);
      continue;
    }
    const imageOnly = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageOnly) {
      flushParagraph();
      flushList();
      flushQuote();
      html.push(`<figure>${renderInline(line)}</figure>`);
      continue;
    }
    const figure = line.trim().match(/^:::figure\s+([a-z0-9-]+)$/);
    if (figure) {
      flushParagraph();
      flushList();
      flushQuote();
      const renderedFigure = options?.renderFigure?.(figure[1]);
      if (renderedFigure) html.push(renderedFigure);
      continue;
    }
    if (line.trim().startsWith("|") && index < lines.length && isTableSeparator(lines[index])) {
      flushParagraph();
      flushList();
      flushQuote();
      const headers = splitTableRow(line);
      index += 1;
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        rows.push(splitTableRow(lines[index]));
        index += 1;
      }
      html.push(
        `<div class="blog-table-wrap"><table><thead><tr>${headers
          .map((cell) => `<th>${renderInline(cell)}</th>`)
          .join("")}</tr></thead><tbody>${rows
          .map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`,
      );
      continue;
    }
    flushList();
    flushQuote();
    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  flushQuote();
  if (inCode) {
    html.push(`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`);
  }

  return { html: html.join("\n"), toc };
}
