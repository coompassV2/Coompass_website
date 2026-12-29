import type { PricingSegmentId } from "@/content/pricingCatalog";
import { cn } from "@/lib/utils";

type PricingAudienceOption = {
  id: PricingSegmentId;
  label: string;
};

type PricingAudienceTabsProps = {
  segments: PricingAudienceOption[];
  selectedSegment: PricingSegmentId;
  label: string;
  tone?: "dark" | "light";
  onSelect: (segment: PricingSegmentId) => void;
};

export function PricingAudienceTabs({
  segments,
  selectedSegment,
  label,
  tone = "dark",
  onSelect,
}: PricingAudienceTabsProps) {
  return (
    <div
      className={cn(
        "inline-flex max-w-full flex-wrap justify-center rounded-full border p-1",
        tone === "light" ? "border-black/10 bg-white" : "border-white/15 bg-white/5",
      )}
      role="tablist"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const index = segments.findIndex((segment) => segment.id === selectedSegment);
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const next = segments[(index + delta + segments.length) % segments.length];
        if (!next || next.id === selectedSegment) return;
        onSelect(next.id);
        const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("[role='tab']");
        buttons[segments.findIndex((segment) => segment.id === next.id)]?.focus();
      }}
    >
      {segments.map((segment) => {
        const selected = selectedSegment === segment.id;
        return (
          <button
            key={segment.id}
            type="button"
            role="tab"
            tabIndex={selected ? 0 : -1}
            aria-selected={selected}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-light tracking-[0.01em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93eac1] sm:px-5",
              selected
                ? "bg-[#93eac1] text-[#10241f]"
                : tone === "light"
                  ? "text-[#10241f]/70 hover:text-[#10241f]"
                  : "text-white/80 hover:text-white",
            )}
            onClick={() => onSelect(segment.id)}
          >
            {segment.label}
          </button>
        );
      })}
    </div>
  );
}
