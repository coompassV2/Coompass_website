import { Pause, Play } from "lucide-react";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

type HeroPlaybackControlProps = {
  paused: boolean;
  onToggle: () => void;
};

export function HeroPlaybackControl({ paused, onToggle }: HeroPlaybackControlProps) {
  const copy = getUiCopy(useLocale());
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? copy.playVideo : copy.pauseVideo}
      aria-pressed={paused}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-black/55 text-white shadow-sm backdrop-blur-sm transition hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {paused ? <Play className="h-5 w-5" aria-hidden="true" /> : <Pause className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}
