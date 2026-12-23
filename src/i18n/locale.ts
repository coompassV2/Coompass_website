export type SiteLocale = "en" | "pt-PT";

export function normalizePathname(pathname: string): string {
  const withoutHtml = pathname.endsWith(".html") ? pathname.slice(0, -".html".length) : pathname;
  const collapsed = withoutHtml === "/index" ? "/" : withoutHtml;
  if (collapsed.length > 1 && collapsed.endsWith("/")) return collapsed.slice(0, -1);
  return collapsed || "/";
}

export function getLocaleFromPath(pathname: string): SiteLocale {
  const path = normalizePathname(pathname);
  return path === "/pt" || path.startsWith("/pt/") ? "pt-PT" : "en";
}

export function htmlLang(locale: SiteLocale): "en" | "pt-PT" {
  return locale === "pt-PT" ? "pt-PT" : "en";
}

export function isPortugueseLocale(locale: SiteLocale): boolean {
  return locale === "pt-PT";
}

export function pickLocale<T>(locale: SiteLocale, english: T, portuguese: T): T {
  return locale === "pt-PT" ? portuguese : english;
}
