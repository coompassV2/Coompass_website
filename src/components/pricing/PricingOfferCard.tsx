import { Check } from "lucide-react";
import type { PricingCtaKind } from "@/content/pricingCatalog";
import { PRICING_BOOKING_URL } from "@/content/pricingCatalog";

type PricingOfferCardProps = {
  name: string;
  audience: string;
  value: string;
  price: string;
  billing: string;
  highlights: string[];
  cta: PricingCtaKind;
  ctaLabel: string;
  featured?: boolean;
};

export function PricingOfferCard({
  name,
  audience,
  value,
  price,
  billing,
  highlights,
  cta,
  ctaLabel,
  featured = false,
}: PricingOfferCardProps) {
  const ctaId =
    cta === "custom"
      ? "pricing_custom_solution:book_demo"
      : cta === "demo"
        ? "pricing_company_basic:book_demo"
        : `pricing_${cta}:${name.toLowerCase().replace(/\s+/g, "_")}`;

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-white p-6 ${
        featured ? "border-[#0f5f4d]/30 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)]" : "border-black/10"
      }`}
    >
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f5f4d]">{audience}</p>
      <h2 className="mt-2 text-2xl font-light tracking-[-0.02em] text-[#10241f]">{name}</h2>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-3xl font-medium tracking-[-0.02em] text-[#10241f]">{price}</span>
        {billing ? <span className="text-sm font-light text-[#10241f]/70">{billing}</span> : null}
      </div>
      <p className="mt-3 text-sm font-light leading-relaxed text-[#10241f]/75">{value}</p>
      <ul className="mt-6 grow space-y-3 text-sm font-light text-[#10241f]">
        {highlights.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0f5f4d]" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href={PRICING_BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-location="pricing"
        data-cta-id={ctaId}
        {...(cta === "custom" ? { "data-analytics-event": "custom_solution_click" } : {})}
        className={`mt-6 inline-flex w-full items-center justify-center rounded-full px-4 py-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5f4d] ${
          featured
            ? "bg-[#93eac1] text-[#10241f] hover:bg-[#b4f3d4]"
            : "border border-[#10241f]/15 bg-white text-[#10241f] hover:bg-[#f7f8f6]"
        }`}
      >
        {ctaLabel}
      </a>
    </article>
  );
}
