import { BenefitsSection } from "@/components/for-pages/BenefitsSection";
import { ContentSection } from "@/components/for-pages/ContentSection";
import { PageLayout } from "@/components/for-pages/PageLayout";
import { CallToActionSection } from "@/components/for-pages/CallToActionSection";
import { NonprofitBenefits } from "@/components/for-pages/nonprofits/NonprofitBenefits";
import { NonprofitBentoGrid } from "@/components/for-pages/nonprofits/NonprofitBentoGrid";
import { NonprofitHowItWorks } from "@/components/for-pages/nonprofits/NonprofitHowItWorks";
import NonprofitsHero from "@/components/for-pages/nonprofits/NonprofitsHero";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { getForNonprofitsCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

export default function ForNonprofits() {
  const copy = getForNonprofitsCopy(useLocale());

  return (
    <>
      <NonprofitsHero />

      <PageLayout
        title={copy.pageTitle}
        subtitle={copy.pageSubtitle}
        textColor="green-500"
      >
        <div className="relative w-full">
          <AnimatedGridPattern className="absolute inset-0 w-full h-full z-0" />
          <div className="relative z-10 py-16">
            <ContentSection>
              <section className="mb-8">
                <h2 className="text-xl font-semibold mb-2">{copy.unlockTitle}</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm">
                  {copy.unlockBody}
                </p>
              </section>
              <BenefitsSection title={copy.benefitsTitle}>
                <NonprofitBenefits />
              </BenefitsSection>
              <NonprofitBentoGrid />
              <NonprofitHowItWorks />
              <CallToActionSection 
                title={copy.ctaTitle}
                description={copy.ctaBody}
                buttonText={copy.ctaButton}
                buttonHref="https://tally.so/r/3xYk7o"
                bgColor="green-50"
                buttonColor="green-600"
              />
            </ContentSection>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
