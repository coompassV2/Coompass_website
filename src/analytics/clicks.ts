import { rememberConversionIntent } from "@/analytics/conversion";
import { getSafeDestination } from "@/analytics/page";
import { trackEvent } from "@/analytics/track";
import type { AnalyticsEventName } from "@/analytics/types";

const DEMO_HOST = "cal.com";
const CONTACT_HOST = "tally.so";
const CONTACT_MAILTO = "mailto:hello@coompass.org";

function getCtaLocation(element: Element): string {
  const explicit = element.closest("[data-cta-location]")?.getAttribute("data-cta-location");
  if (explicit) return explicit;
  if (element.closest("header")) return "header";
  if (element.closest("footer")) return "footer";
  return "page";
}

function getCtaId(element: Element, eventName: AnalyticsEventName, location: string): string {
  const explicit = element.getAttribute("data-cta-id") || element.closest("[data-cta-id]")?.getAttribute("data-cta-id");
  if (explicit) return explicit;
  const label = (element.textContent || "").trim().toLowerCase().replace(/\s+/g, "_").slice(0, 48);
  return `${location}:${eventName}:${label || "cta"}`;
}

function classifyClick(anchor: HTMLAnchorElement): AnalyticsEventName | null {
  const explicit = anchor.getAttribute("data-analytics-event") || anchor.closest("[data-analytics-event]")?.getAttribute("data-analytics-event");
  if (explicit === "custom_solution_click" || explicit === "book_demo_click" || explicit === "contact_click") {
    return explicit;
  }

  const href = anchor.getAttribute("href") || "";
  if (!href) return null;

  if (href.startsWith(CONTACT_MAILTO) || href.includes(CONTACT_HOST)) {
    return "contact_click";
  }

  try {
    const url = new URL(href, window.location.origin);
    if (url.hostname === DEMO_HOST || url.hostname.endsWith(`.${DEMO_HOST}`)) {
      return "book_demo_click";
    }
  } catch {
    return null;
  }

  return null;
}

export function handleAnalyticsClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const anchor = target.closest("a");
  if (!(anchor instanceof HTMLAnchorElement)) return;

  const eventName = classifyClick(anchor);
  if (!eventName) return;

  const href = anchor.getAttribute("href") || "";
  if (eventName === "book_demo_click" || eventName === "custom_solution_click") {
    rememberConversionIntent("demo");
  } else if (eventName === "contact_click" && href.includes(CONTACT_HOST)) {
    rememberConversionIntent("contact");
  }

  const ctaLocation = getCtaLocation(anchor);
  trackEvent(eventName, {
    cta_location: ctaLocation,
    cta_id: getCtaId(anchor, eventName, ctaLocation),
    destination: getSafeDestination(anchor.href),
  });
}

export function startClickTracking(): () => void {
  document.addEventListener("click", handleAnalyticsClick, true);
  return () => {
    document.removeEventListener("click", handleAnalyticsClick, true);
  };
}
