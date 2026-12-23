import { useState } from "react";
import { grantAnalyticsConsent, denyAnalyticsConsent } from "@/analytics/consent";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";

type ConsentBannerProps = {
  onDecision: () => void;
};

export function ConsentBanner({ onDecision }: ConsentBannerProps) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const decide = async (choice: "granted" | "denied") => {
    if (pending) return;
    setPending(true);
    setError(null);
    const recorded = choice === "granted" ? await grantAnalyticsConsent() : await denyAnalyticsConsent();
    setPending(false);
    if (choice === "granted" && !recorded) {
      setError(copy.consentError);
      return;
    }
    onDecision();
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[80] p-4"
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-banner-title"
      aria-describedby="consent-banner-copy"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:p-5">
        <h2 id="consent-banner-title" className="text-base font-semibold text-slate-900">
          {copy.consentTitle}
        </h2>
        <p id="consent-banner-copy" className="mt-2 text-sm leading-relaxed text-slate-600">
          {copy.consentBody}{" "}
          <a href={localizePath("/privacy-policy", locale)} className="text-[#0f5f4d] underline">
            {copy.consentPrivacy}
          </a>
        </p>
        {error ? <p className="mt-2 text-sm text-slate-700">{error}</p> : null}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={pending}
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition hover:bg-slate-50 disabled:opacity-60"
            onClick={() => {
              void decide("denied");
            }}
          >
            {copy.consentReject}
          </button>
          <button
            type="button"
            disabled={pending}
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition hover:bg-slate-50 disabled:opacity-60"
            onClick={() => {
              void decide("granted");
            }}
          >
            {copy.consentAccept}
          </button>
        </div>
      </div>
    </div>
  );
}
