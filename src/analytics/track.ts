import { canUseAnalytics, isBrowser } from "@/analytics/config";
import { hasRecordedAnalyticsConsent } from "@/analytics/consent";
import { sendGtagEvent } from "@/analytics/gtag";
import {
  getArticleSlug,
  getCustomerStorySlug,
  getPageType,
  getPersona,
  getSafePageLocation,
  getSafePagePath,
} from "@/analytics/page";
import type { AnalyticsEventName, AnalyticsParams } from "@/analytics/types";

const recentEvents = new Map<string, number>();
const seenContentViews = new Set<string>();
let lastPageViewKey: string | null = null;

function currentPageParams(): AnalyticsParams {
  const pathname = window.location.pathname;
  return {
    page_path: getSafePagePath(pathname),
    page_type: getPageType(pathname),
    persona: getPersona(pathname),
    article_slug: getArticleSlug(pathname),
    customer_story_slug: getCustomerStorySlug(pathname),
    page_location: getSafePageLocation(window.location.origin, pathname, window.location.search),
    page_title: document.title,
  };
}

function compactParams(params: AnalyticsParams): AnalyticsParams {
  return Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== ""),
  ) as AnalyticsParams;
}

function isDuplicate(key: string, windowMs = 800): boolean {
  const now = Date.now();
  const previous = recentEvents.get(key);
  recentEvents.set(key, now);
  return previous !== undefined && now - previous < windowMs;
}

export function canSendAnalytics(): boolean {
  return isBrowser() && canUseAnalytics() && hasRecordedAnalyticsConsent();
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsParams = {}): void {
  if (!canSendAnalytics()) return;

  const payload = compactParams({
    ...currentPageParams(),
    ...params,
  });
  const dedupeKey = `${name}:${payload.page_path}:${payload.cta_id ?? ""}:${payload.pricing_segment ?? ""}:${payload.provider ?? ""}:${payload.placement ?? ""}`;
  if (name !== "page_view" && isDuplicate(dedupeKey)) return;

  sendGtagEvent(name, payload);
}

export function trackPageView(): void {
  if (!canSendAnalytics()) return;

  const pagePath = getSafePagePath(window.location.pathname);
  const pageViewKey = `${pagePath}?${window.location.search}`;
  if (lastPageViewKey === pageViewKey) return;
  lastPageViewKey = pageViewKey;

  trackEvent("page_view");

  const pageType = getPageType(window.location.pathname);
  if (pageType === "pricing") {
    trackContentView("pricing_view", pagePath);
  }
  if (pageType === "blog_article") {
    trackContentView("blog_article_view", pagePath, {
      article_slug: getArticleSlug(window.location.pathname),
    });
  }
  if (pageType === "customer_story") {
    trackContentView("customer_story_view", pagePath, {
      customer_story_slug: getCustomerStorySlug(window.location.pathname),
    });
  }
}

function trackContentView(
  name: Extract<AnalyticsEventName, "pricing_view" | "blog_article_view" | "customer_story_view">,
  pagePath: string,
  params: AnalyticsParams = {},
): void {
  const key = `${name}:${pagePath}`;
  if (seenContentViews.has(key)) return;
  seenContentViews.add(key);
  trackEvent(name, params);
}

export function resetAnalyticsTrackingState(): void {
  lastPageViewKey = null;
  seenContentViews.clear();
  recentEvents.clear();
}
