import { HowItWorksSection } from "../HowItWorksSection";
import { getForNonprofitsCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

export function NonprofitHowItWorks() {
  const copy = getForNonprofitsCopy(useLocale());
  const steps = copy.howSteps.map((text) => ({ text }));

  return (
    <HowItWorksSection 
      title={copy.howTitle}
      description={copy.howBody}
      steps={steps}
    />
  );
}
