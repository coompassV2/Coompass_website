import type { PageType } from "@/analytics/types";
import { toEnglishPath } from "@/seo/localeRoutes";

const SENSITIVE_PARAM = /^(email|e-mail|token|password|passwd|code|session|auth|key|secret|phone|name)$/i;
const CAMPAIGN_PARAM = /^(utm_[a-z0-9_]+|utm_id)$/i;
const EMAIL_LIKE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

function getSafeCampaignValue(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || EMAIL_LIKE.test(trimmed) || SENSITIVE_PARAM.test(trimmed)) return null;
  return trimmed.slice(0, 100);
}

export function sanitizePathname(pathname: string): string {
  if (!pathname) return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export function getSafeSearchParams(search: string): URLSearchParams {
  const input = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const safe = new URLSearchParams();

  input.forEach((value, key) => {
    if (SENSITIVE_PARAM.test(key)) return;
    if (CAMPAIGN_PARAM.test(key)) {
      const safeValue = getSafeCampaignValue(value);
      if (safeValue) safe.set(key, safeValue);
    }
  });

  return safe;
}

export function getSafePagePath(pathname: string): string {
  return sanitizePathname(pathname);
}

export function getSafePageLocation(origin: string, pathname: string, search: string): string {
  const safeSearch = getSafeSearchParams(search).toString();
  return `${origin}${sanitizePathname(pathname)}${safeSearch ? `?${safeSearch}` : ""}`;
}

export function getPageType(pathname: string): PageType {
  const path = toEnglishPath(sanitizePathname(pathname));
  if (path === "/") return "home";
  if (path === "/about-us") return "about";
  if (path === "/services") return "services";
  if (path === "/pricing") return "pricing";
  if (path.startsWith("/personas/")) return "persona";
  if (path === "/customer-stories") return "customer_stories";
  if (path.startsWith("/customer-stories/")) return "customer_story";
  const rawPath = sanitizePathname(pathname);
  if (path === "/blog" || rawPath === "/pt/blog") return "blog_index";
  if (path.startsWith("/blog/") || rawPath.startsWith("/pt/blog/")) return "blog_article";
  if (path === "/help-center") return "help";
  if (path === "/privacy-policy" || path === "/terms-conditions") return "legal";
  if (path === "/thank-you/demo" || path === "/thank-you/contact") return "thank_you";
  return "other";
}

export function getPersona(pathname: string): string | undefined {
  const path = toEnglishPath(sanitizePathname(pathname));
  if (!path.startsWith("/personas/")) return undefined;
  return path.slice("/personas/".length) || undefined;
}

export function getArticleSlug(pathname: string): string | undefined {
  const path = sanitizePathname(pathname);
  if (path.startsWith("/pt/blog/")) return path.slice("/pt/blog/".length) || undefined;
  if (!path.startsWith("/blog/")) return undefined;
  return path.slice("/blog/".length) || undefined;
}

export function getCustomerStorySlug(pathname: string): string | undefined {
  const path = toEnglishPath(sanitizePathname(pathname));
  if (!path.startsWith("/customer-stories/")) return undefined;
  return path.slice("/customer-stories/".length) || undefined;
}

export function getSafeDestination(href: string): string | undefined {
  try {
    const url = new URL(href, "https://coompass.org");
    if (url.protocol === "mailto:") {
      return "mailto:contact";
    }
    return `${url.origin}${url.pathname}`;
  } catch {
    return undefined;
  }
}
