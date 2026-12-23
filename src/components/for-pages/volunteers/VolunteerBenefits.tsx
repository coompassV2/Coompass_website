import { Users, Award, BadgeCheck, Briefcase } from "lucide-react";
import { BenefitCard } from "../BenefitCard";
import { getForVolunteersCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

const ICONS = [Users, Award, BadgeCheck, Briefcase];
const COLORS = ["purple", "blue", "green", "amber"] as const;

export function VolunteerBenefits() {
  const copy = getForVolunteersCopy(useLocale());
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
