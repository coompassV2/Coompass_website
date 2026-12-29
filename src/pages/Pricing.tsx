import { useState } from "react";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { TrustLogosSection } from "@/components/home/TrustLogosSection";
import { PricingAudienceTabs } from "@/components/pricing/PricingAudienceTabs";
import { PricingComparison } from "@/components/pricing/PricingComparison";
import { PricingEvidence } from "@/components/pricing/PricingEvidence";
import { PricingFaq } from "@/components/pricing/PricingFaq";
import { PricingOfferCard } from "@/components/pricing/PricingOfferCard";
import { trackEvent } from "@/analytics/track";
import {
  getPricingComparison,
  getPricingFaqs,
  getPricingPageCopy,
  getPricingPlans,
  type PricingSegmentId,
} from "@/content/pricingCatalog";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

export default function Pricing() {
  const locale = useLocale();
  const copy = getPricingPageCopy(locale);
  const ui = getUiCopy(locale);
  const [selectedSegment, setSelectedSegment] = useState<PricingSegmentId>("companies");
  const plans = getPricingPlans(locale, selectedSegment);
  const comparison = getPricingComparison(locale, selectedSegment);

  const segments: { id: PricingSegmentId; label: string }[] = [
    { id: "companies", label: copy.companies },
    { id: "nonprofits", label: copy.nonprofits },
    { id: "volunteers", label: copy.individuals },
  ];

  const selectSegment = (segment: PricingSegmentId) => {
    if (segment === selectedSegment) return;
    setSelectedSegment(segment);
    trackEvent("pricing_segment_select", { pricing_segment: segment });
  };

  const audienceTabs = (tone: "dark" | "light") => (
    <PricingAudienceTabs
      segments={segments}
      selectedSegment={selectedSegment}
      label={copy.audienceLabel}
      tone={tone}
      onSelect={selectSegment}
    />
  );

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        <section className="bg-[#10241f] pb-16 pt-28">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <div className="mx-auto max-w-4xl text-center">
              <h1 className="text-4xl font-light leading-[1.05] tracking-[-0.02em] text-white md:text-5xl lg:text-6xl">
                {copy.title}
              </h1>
              <p className="mx-auto mt-5 max-w-3xl text-base font-light leading-relaxed text-white/75 md:text-lg">
                {copy.body}
              </p>
            </div>

            <div className="mt-8 flex justify-center">{audienceTabs("dark")}</div>

            {selectedSegment !== "companies" ? (
              <div className="mt-3 flex justify-center">
                <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-light tracking-[0.01em] text-white/80">
                  {copy.moneyBack}
                </span>
              </div>
            ) : null}
          </div>
        </section>

        <section className="bg-[#f7f8f6] py-12 sm:py-16">
          <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-12">
            {plans.map((plan) => (
              <PricingOfferCard
                key={plan.id}
                name={plan.name}
                audience={plan.audience}
                value={plan.value}
                price={plan.price}
                billing={plan.billing}
                highlights={plan.highlights}
                cta={plan.cta}
                ctaLabel={plan.ctaLabel}
                featured={plan.cta === "demo" || plan.cta === "subscribe"}
              />
            ))}
          </div>
        </section>

        <TrustLogosSection />

        <PricingComparison
          title={copy.compareTitle}
          body={copy.compareBody}
          plans={plans.map((plan) => ({ id: plan.id, name: plan.name }))}
          groups={comparison}
          availabilityLabels={copy.availability}
          caption={copy.capabilityLabel}
          renderAudienceControl={() => audienceTabs("light")}
        />

        <PricingEvidence title={copy.evidenceTitle} body={copy.evidenceBody} />

        <PricingFaq title={copy.faqTitle} items={getPricingFaqs(locale)} />

        <HomeCtaSection
          title={copy.ctaTitle}
          description={copy.ctaBody}
          buttonText={ui.bookDemo}
          ctaLocation="pricing_cta"
          ctaId="pricing_cta:book_demo"
        />
      </main>
    </div>
  );
}
