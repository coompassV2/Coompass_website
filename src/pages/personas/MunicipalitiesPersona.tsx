import { MunicipalitiesCsrEuropeContextSection } from "@/components/personas/MunicipalitiesCsrEuropeContextSection";
import { MunicipalitiesTerritorialImpactSection } from "@/components/personas/MunicipalitiesTerritorialImpactSection";
import PersonaLandingTemplate from "@/pages/personas/PersonaLandingTemplate";
import { getMunicipalitiesPersonaCopy } from "@/content/personaCopy";
import { useLocale } from "@/hooks/useLocale";

export default function MunicipalitiesPersona() {
  const persona = getMunicipalitiesPersonaCopy(useLocale());

  return (
    <PersonaLandingTemplate
      seoTitle="Coompass for Municipalities"
      seoDescription="Coordinate local social impact initiatives across territories, partners and public programs."
      canonicalUrl="/personas/municipalities"
      eyebrow={persona.eyebrow}
      heroTitle={persona.heroTitle}
      heroDescription={persona.heroDescription}
      heroBackgroundImageSrc="/covers/municipalities-hero.png"
      heroBackgroundFadeLeft
      hideWhyCard
      featuresSection={
        <>
          <MunicipalitiesTerritorialImpactSection />
          <MunicipalitiesCsrEuropeContextSection />
        </>
      }
      ctaTitle={persona.ctaTitle}
      ctaDescription={persona.ctaDescription}
    />
  );
}
