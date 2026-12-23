import { BentoGridSection } from "../BentoGridSection";
import { 
  Search,
  BarChart4, 
  Award,
  Users,
  Globe,
  Calendar,
  Heart,
  BadgeCheck,
  BookOpen
} from "lucide-react";
import { getForVolunteersCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

const META = [
  { icon: Search, bgColorClass: "from-purple-50 to-purple-100", textColorClass: "text-purple-600", colSpan: 2 },
  { icon: BarChart4, bgColorClass: "from-blue-50 to-blue-100", textColorClass: "text-blue-600" },
  { icon: Calendar, bgColorClass: "from-amber-50 to-amber-100", textColorClass: "text-amber-600" },
  { icon: Award, bgColorClass: "from-green-50 to-green-100", textColorClass: "text-green-600", colSpan: 2 },
  { icon: Users, bgColorClass: "from-indigo-50 to-indigo-100", textColorClass: "text-indigo-600", colSpan: 2 },
  { icon: Globe, bgColorClass: "from-teal-50 to-teal-100", textColorClass: "text-teal-600" },
  { icon: BadgeCheck, bgColorClass: "from-rose-50 to-rose-100", textColorClass: "text-rose-600", colSpan: 2 },
  { icon: BookOpen, bgColorClass: "from-emerald-50 to-emerald-100", textColorClass: "text-emerald-600" },
  { icon: Heart, bgColorClass: "from-cyan-50 to-cyan-100", textColorClass: "text-cyan-600", colSpan: 3 },
];

export function VolunteerBentoGrid() {
  const copy = getForVolunteersCopy(useLocale());
  const bentoItems = copy.bento.map((item, index) => ({
    ...item,
    ...META[index],
  }));

  return (
    <BentoGridSection 
      title={copy.bentoTitle}
      items={bentoItems}
    />
  );
}
