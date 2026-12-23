import { useState } from "react";
import { grantAnalyticsConsent, denyAnalyticsConsent } from "@/analytics/consent";

type ConsentBannerProps = {
  onDecision: () => void;
};

export function ConsentBanner({ onDecision }: ConsentBannerProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const decide = async (choice: "granted" | "denied") => {
    if (pending) return;
    setPending(true);
    setError(null);
    const recorded = choice === "granted" ? await grantAnalyticsConsent() : await denyAnalyticsConsent();
    setPending(false);
    if (choice === "granted" && !recorded) {
      setError("Analytics stayed off because the consent choice could not be recorded. Please try again.");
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
          Analytics cookies
        </h2>
        <p id="consent-banner-copy" className="mt-2 text-sm leading-relaxed text-slate-600">
          Optional Google Analytics cookies help us understand how coompass.org is used. They stay off until you accept
          and that choice has been recorded. Advertising and personalization stay off. A random consent identifier, your
          choice, the time of the choice and the consent policy version are stored in this browser and on a private
          Coompass record. We ask again after six months, or if the consent policy changes. You can change it later in
          Cookie settings.{" "}
          <a href="/privacy-policy" className="text-[#0f5f4d] underline">
            Privacy Policy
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
            Reject analytics
          </button>
          <button
            type="button"
            disabled={pending}
            className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition hover:bg-slate-50 disabled:opacity-60"
            onClick={() => {
              void decide("granted");
            }}
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
