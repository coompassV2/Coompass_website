import { getHelpCopy } from "@/content/helpCopy";
import { useLocale } from "@/hooks/useLocale";

export function VideoTutorials() {
  const copy = getHelpCopy(useLocale());
  return (
    <div className="text-center py-12 px-4 border border-dashed rounded-lg border-gray-300">
      <p className="text-gray-600">
        {copy.videosSoon}
      </p>
    </div>
  );
}
