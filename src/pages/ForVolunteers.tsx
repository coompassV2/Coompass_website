import { IntroSection } from "@/components/for-pages/IntroSection";
import { BenefitsSection } from "@/components/for-pages/BenefitsSection";
import { ContentSection } from "@/components/for-pages/ContentSection";
import { PageLayout } from "@/components/for-pages/PageLayout";
import { VolunteerBenefits } from "@/components/for-pages/volunteers/VolunteerBenefits";
import { VolunteerBentoGrid } from "@/components/for-pages/volunteers/VolunteerBentoGrid";
import { VolunteerHowItWorks } from "@/components/for-pages/volunteers/VolunteerHowItWorks";
import VolunteersHero from "@/components/for-pages/volunteers/VolunteersHero";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { getForVolunteersCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

export default function ForVolunteers() {
  const copy = getForVolunteersCopy(useLocale());

  return (
    <>
      <VolunteersHero />

      <PageLayout
        title={copy.pageTitle}
        subtitle={copy.pageSubtitle}
        textColor="blue-500"
      >
        <div className="relative w-full">
          <AnimatedGridPattern className="absolute inset-0 w-full h-full z-0" />
          <div className="relative z-10 py-16">
            <ContentSection>
              <IntroSection 
                title={copy.introTitle}
                description={copy.introBody}
              />
              <BenefitsSection title={copy.benefitsTitle}>
                <VolunteerBenefits />
              </BenefitsSection>
              <VolunteerBentoGrid />
              <VolunteerHowItWorks />
            </ContentSection>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
