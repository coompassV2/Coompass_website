import { Link } from "react-router-dom";
import { CompaniesPersonaHowItWorks } from "@/components/for-pages/companies/CompaniesPersonaHowItWorks";
import { CompaniesCsrResourcesSection } from "@/components/personas/CompaniesCsrResourcesSection";
import PersonaLandingTemplate from "@/pages/personas/PersonaLandingTemplate";
import { getCompaniesPersonaCopy } from "@/content/personaCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";

const FEATURE_ICONS = [
  "/covers/companies-feature-program-automation.png",
  "/covers/companies-feature-employee-experience.png",
  "/covers/companies-feature-impact-visibility.png",
];

const PLATFORM_PREVIEWS = [
  "/covers/platform-card-employee-engagement.png",
  "/covers/platform-card-esg-metrics.png",
  "/covers/platform-card-mission-builder.png",
  "/covers/platform-card-partnership.png",
  "/covers/platform-card-recognition.png",
  "/covers/platform-card-impact-verification.png",
  "/covers/platform-card-events.png",
  "/covers/platform-card-analytics.png",
];

export default function CompaniesPersona() {
  const locale = useLocale();
  const persona = getCompaniesPersonaCopy(locale);

  return (
    <PersonaLandingTemplate
      seoTitle="Coompass for Companies"
      seoDescription="Manage corporate volunteering, employee engagement, partner collaboration and impact reporting in one platform."
      canonicalUrl="/personas/companies"
      heroTitle={persona.heroTitle}
      heroDescription={persona.heroDescription}
      heroBackgroundImageSrc="/covers/companies-csr-hero.png"
      heroBackgroundSize="80% auto"
      heroBackgroundPosition="right center"
      heroBackgroundFadeLeft
      hideWhyCard
      centerFeatureHeading
      featureTitle={persona.featureTitle}
      features={persona.features.map((feature, index) => ({
        ...feature,
        iconSrc: FEATURE_ICONS[index],
      }))}
      platformSectionTitle={persona.platformSectionTitle}
      platformSectionSubtitle={persona.platformSectionSubtitle}
      platformHubLogoSrc="/covers/coompass-platform-hub-logo.png"
      platformHubLogoAlt={persona.platformHubLogoAlt}
      platformFeatures={persona.platformFeatures.map((feature, index) => ({
        ...feature,
        previewImageSrc: PLATFORM_PREVIEWS[index],
      }))}
      afterPlatformSection={
        <>
          <CompaniesPersonaHowItWorks />
          <CompaniesCsrResourcesSection />
          <section className="bg-white py-12">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
              <h2 className="text-2xl font-light text-[#111827]">{persona.relatedTitle}</h2>
              <p className="mt-3 max-w-3xl text-sm font-light leading-relaxed text-slate-600">
                {persona.relatedBody}
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {persona.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={localizePath(link.href, locale)} className="text-[#0f5f4d] underline-offset-4 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      }
      ctaTitle={persona.ctaTitle}
      ctaDescription={persona.ctaDescription}
    />
  );
}
