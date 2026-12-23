import { Handshake, Users, BadgeDollarSign, Lightbulb } from "lucide-react";
import { BenefitCard } from "../BenefitCard";
import { getForNonprofitsCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

const ICONS = [Handshake, Users, BadgeDollarSign, Lightbulb];
const COLORS = ["green", "purple", "blue", "orange"] as const;

export function NonprofitBenefits() {
  const copy = getForNonprofitsCopy(useLocale());
  const benefits = copy.benefits.map((benefit, index) => ({
    ...benefit,
    icon: ICONS[index],
    bgColor: COLORS[index],
  }));

  return (
    <>
      {benefits.map((benefit, index) => (
        <BenefitCard 
          key={index}
          icon={benefit.icon}
          title={benefit.title}
          description={benefit.description}
          bgColor={benefit.bgColor}
        />
      ))}
    </>
  );
}
