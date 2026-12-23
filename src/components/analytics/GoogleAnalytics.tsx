import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { canUseAnalytics, isBrowser } from "@/analytics/config";
import { startClickTracking } from "@/analytics/clicks";
import {
  ensureGrantedConsentRecorded,
  hasRecordedAnalyticsConsent,
  readConsentPreference,
  subscribeConsent,
} from "@/analytics/consent";
import { clearConversionMarker, stripThankYouQuery, trackPendingConversion } from "@/analytics/conversion";
import { applySanitizedPageContext, disableGoogleAnalytics, enableGoogleAnalytics } from "@/analytics/gtag";
import { resetAnalyticsTrackingState, trackPageView } from "@/analytics/track";
import { ConsentBanner } from "@/components/analytics/ConsentBanner";

export function GoogleAnalytics() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<"granted" | "denied" | null>(null);
  const [recordedGrant, setRecordedGrant] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!isBrowser()) return;
    const preference = readConsentPreference();
    setConsent(preference);
    if (preference !== "granted") {
      disableGoogleAnalytics();
      setRecordedGrant(false);
      setReady(true);
    } else {
      void ensureGrantedConsentRecorded().then((recorded) => {
        setRecordedGrant(recorded);
        if (!recorded) {
          disableGoogleAnalytics();
          setConsent(null);
        }
        setReady(true);
      });
    }
    return subscribeConsent((preference) => {
      setConsent(preference);
      setRecordedGrant(preference === "granted" && hasRecordedAnalyticsConsent());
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

    if (consent !== "granted" || !recordedGrant) {
      disableGoogleAnalytics();
      resetAnalyticsTrackingState();
      clearConversionMarker();
      return;
    }

    let cancelled = false;
    stripThankYouQuery(location.pathname);
    void enableGoogleAnalytics().then((enabled) => {
      if (!cancelled && enabled) {
        applySanitizedPageContext();
        trackPageView();
        trackPendingConversion(location.pathname);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [consent, recordedGrant, location.pathname, location.search, ready]);

  if (!ready || !canUseAnalytics()) return null;

  const showBanner = settingsOpen || consent === null;
  if (!showBanner) return null;

  return (
    <ConsentBanner
      onDecision={() => {
        setSettingsOpen(false);
      }}
    />
  );
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event("coompass:open-consent"));
}
