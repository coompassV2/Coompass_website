import { InvestorsEsgRatingActivitiesSection } from "@/components/personas/InvestorsEsgRatingActivitiesSection";
import { InvestorsExecutiveGovernanceSection } from "@/components/personas/InvestorsExecutiveGovernanceSection";
import { InvestorsExecutiveLayerOutcomesSection } from "@/components/personas/InvestorsExecutiveLayerOutcomesSection";
import PersonaLandingTemplate from "@/pages/personas/PersonaLandingTemplate";
import { getInvestorsPersonaCopy } from "@/content/personaCopy";
import { useLocale } from "@/hooks/useLocale";

export default function InvestorsStakeholdersPersona() {
  const persona = getInvestorsPersonaCopy(useLocale());

  return (
    <PersonaLandingTemplate
      seoTitle="Coompass for Investors and Stakeholders"
      seoDescription="Access clear and comparable social impact visibility across portfolios, programs and partners."
      canonicalUrl="/personas/investors-stakeholders"
      eyebrow={persona.eyebrow}
      heroTitle={persona.heroTitle}
      heroDescription={persona.heroDescription}
      heroSectionClassName="bg-black"
      heroBackgroundImageSrc="/covers/investors-esg-globe-hero.png"
      heroBackgroundSize="min(62%, 760px) auto"
      heroBackgroundPosition="right center"
      heroBackgroundFadeLeft
      heroImageOverlayClassName="persona-hero-overlay persona-hero-overlay--dark"
      hideWhyCard
      featuresSection={
        <>
          <InvestorsExecutiveGovernanceSection />
          <InvestorsExecutiveLayerOutcomesSection />
          <InvestorsEsgRatingActivitiesSection />
        </>
      }
      ctaTitle={persona.ctaTitle}
      ctaDescription={persona.ctaDescription}
    />
  );
}
