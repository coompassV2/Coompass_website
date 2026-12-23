import { BentoGridSection } from "../BentoGridSection";
import { 
  Handshake,
  BarChart4,
  Users,
  Heart,
  MessageSquare,
  FileText,
  CheckCircle,
  Calendar,
  Globe,
  TrendingUp
} from "lucide-react";
import { getForNonprofitsCopy } from "@/content/forPagesCopy";
import { useLocale } from "@/hooks/useLocale";

const META = [
  { icon: Handshake, bgColorClass: "from-green-50 to-green-100", textColorClass: "text-green-600", colSpan: 2 },
  { icon: BarChart4, bgColorClass: "from-blue-50 to-blue-100", textColorClass: "text-blue-600" },
  { icon: Users, bgColorClass: "from-purple-50 to-purple-100", textColorClass: "text-purple-600" },
  { icon: Heart, bgColorClass: "from-amber-50 to-amber-100", textColorClass: "text-amber-600", colSpan: 2 },
  { icon: MessageSquare, bgColorClass: "from-indigo-50 to-indigo-100", textColorClass: "text-indigo-600", colSpan: 2 },
  { icon: FileText, bgColorClass: "from-rose-50 to-rose-100", textColorClass: "text-rose-600" },
  { icon: CheckCircle, bgColorClass: "from-teal-50 to-teal-100", textColorClass: "text-teal-600" },
  { icon: Calendar, bgColorClass: "from-cyan-50 to-cyan-100", textColorClass: "text-cyan-600" },
  { icon: Globe, bgColorClass: "from-emerald-50 to-emerald-100", textColorClass: "text-emerald-600" },
  { icon: TrendingUp, bgColorClass: "from-fuchsia-50 to-fuchsia-100", textColorClass: "text-fuchsia-600", colSpan: 3 },
];

export function NonprofitBentoGrid() {
  const copy = getForNonprofitsCopy(useLocale());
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
