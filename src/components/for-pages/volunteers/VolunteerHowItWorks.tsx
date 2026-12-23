import { HowItWorksSection } from "../HowItWorksSection";
import { getForVolunteersCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

export function VolunteerHowItWorks() {
  const copy = getForVolunteersCopy(useLocale());
  const steps = copy.howSteps.map((text) => ({ text }));

  return (
    <HowItWorksSection 
      title={copy.howTitle}
      description={copy.howBody}
      steps={steps}
    />
  );
}
