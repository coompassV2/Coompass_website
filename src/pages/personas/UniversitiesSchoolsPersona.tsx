import universitiesStudentMatching from "@/assets/personas/universities-student-matching.png";
import { IsegCspCoompassBanner } from "@/components/personas/IsegCspCoompassBanner";
import { ResearchEvidenceSection } from "@/components/personas/ResearchEvidenceSection";
import PersonaLandingTemplate from "@/pages/personas/PersonaLandingTemplate";
import { getUniversitiesPersonaCopy } from "@/content/personaCopy";
import { useLocale } from "@/hooks/useLocale";

export default function UniversitiesSchoolsPersona() {
  const persona = getUniversitiesPersonaCopy(useLocale());

  return (
    <PersonaLandingTemplate
      seoTitle="Coompass for Universities and Schools"
      seoDescription="Coordinate student and institutional social impact initiatives with clear structure, participation tracking and reporting."
      canonicalUrl="/personas/universities-schools"
      heroTitle={persona.heroTitle}
      heroDescription={persona.heroDescription}
      heroBackgroundImageSrc="/covers/universities-schools-hero.png"
      heroBackgroundSize="80% auto"
      heroBackgroundPosition="right center"
      heroBackgroundFadeLeft
      hideWhyCard
      centerFeatureHeading
      featureTitle={persona.featureTitle}
      features={persona.features}
      afterFeaturesAsideTitle={persona.afterFeaturesAsideTitle}
      afterFeaturesAsideBanner={<IsegCspCoompassBanner />}
      afterFeaturesAsideBody={persona.afterFeaturesAsideBody}
      afterFeaturesAsideImageSrc={universitiesStudentMatching}
      afterFeaturesAsideImageAlt={persona.afterFeaturesAsideImageAlt}
      afterFeaturesAsideSection={<ResearchEvidenceSection />}
      ctaTitle={persona.ctaTitle}
      ctaDescription={persona.ctaDescription}
    />
  );
}
