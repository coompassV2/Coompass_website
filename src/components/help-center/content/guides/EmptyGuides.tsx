import { getHelpCopy } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

export function EmptyGuides() {
  const copy = getHelpCopy(useLocale());
  return (
    <div className="text-center py-8">
      <p className="text-gray-500">{copy.noGuides}</p>
    </div>
  );
}
