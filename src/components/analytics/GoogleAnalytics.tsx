import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { canUseAnalytics, isBrowser } from "@/analytics/config";
import { startClickTracking } from "@/analytics/clicks";
import { denyAnalyticsConsent, readConsentPreference, subscribeConsent } from "@/analytics/consent";
import { applySanitizedPageContext, disableGoogleAnalytics, enableGoogleAnalytics } from "@/analytics/gtag";
import { resetAnalyticsTrackingState, trackPageView } from "@/analytics/track";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";

export function GoogleAnalytics() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!isBrowser()) return;
    setConsent(readConsentPreference());
    setReady(true);
    return subscribeConsent((preference) => {
      setConsent(preference);
      setSettingsOpen(false);
    });
  }, []);

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener("coompass:open-consent", openSettings);
    return () => window.removeEventListener("coompass:open-consent", openSettings);
  }, []);

  useEffect(() => {
    if (!ready || !canUseAnalytics()) return;
    return startClickTracking();
  }, [ready]);

  useEffect(() => {
    if (!ready || !canUseAnalytics()) return;

    if (consent !== "granted") {
      disableGoogleAnalytics();
      resetAnalyticsTrackingState();
      return;
    }

    let cancelled = false;
    void enableGoogleAnalytics().then((enabled) => {
      if (!cancelled && enabled) {
        applySanitizedPageContext();
        trackPageView();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [consent, location.pathname, location.search, ready]);

  if (!ready || !canUseAnalytics()) return null;

  const showBanner = settingsOpen || consent === null;
  if (!showBanner) return null;

  return (
    <ConsentBanner
      onDecision={() => {
        setSettingsOpen(false);
        if (readConsentPreference() !== "granted") {
          denyAnalyticsConsent();
        }
      }}
    />
  );
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event("coompass:open-consent"));
}
