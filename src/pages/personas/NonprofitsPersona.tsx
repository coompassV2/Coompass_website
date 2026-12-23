import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import PersonaLandingTemplate from "@/pages/personas/PersonaLandingTemplate";
import { getNonprofitsPersonaCopy } from "@/content/personaCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";

const FEATURE_ICONS = [
  "/covers/nonprofits-feature-volunteer-coordination.png",
  "/covers/nonprofits-feature-program-management.png",
  "/covers/nonprofits-feature-reporting-clarity.png",
];

export default function NonprofitsPersona() {
  const locale = useLocale();
  const persona = getNonprofitsPersonaCopy(locale);

  return (
    <PersonaLandingTemplate
      seoTitle="Coompass for Nonprofits"
      seoDescription="Coordinate volunteers, partners and programs with better operational visibility and less friction."
      canonicalUrl="/personas/nonprofits"
      heroTitle={persona.heroTitle}
      heroDescription={persona.heroDescription}
      featureTitle={persona.featureTitle}
      featureSubtitle={persona.featureSubtitle}
      centerFeatureHeading
      features={persona.features.map((feature, index) => ({
        ...feature,
        iconSrc: FEATURE_ICONS[index],
      }))}
      resultsSectionTitle={persona.resultsSectionTitle}
      resultsImageSrc="/covers/nonprofit-powerful-results.png"
      resultsImageAlt={persona.resultsImageAlt}
      processSectionTitle={persona.processSectionTitle}
      processSectionDescription={persona.processSectionDescription}
      processSteps={persona.processSteps}
      ctaTitle={persona.ctaTitle}
      ctaDescription={persona.ctaDescription}
      icon={Users}
      afterPlatformSection={
        <section className="bg-white py-12">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <h2 className="text-2xl font-light text-[#111827]">{persona.relatedTitle}</h2>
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
      }
      hideWhyCard
      heroBackgroundImageSrc="/covers/nonprofit-hero-handshake.png"
      heroBackgroundSize="100% auto"
      heroBackgroundPosition="right center"
      heroBackgroundFadeLeft
    />
  );
}
