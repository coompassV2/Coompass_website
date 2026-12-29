import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CapabilityAvailability } from "@/content/pricingCatalog";
import { cn } from "@/lib/utils";

type ComparisonPlan = {
  id: string;
  name: string;
};

type ComparisonGroup = {
  id: string;
  title: string;
  capabilities: {
    id: string;
    label: string;
    availability: Record<string, CapabilityAvailability>;
  }[];
};

type PricingComparisonProps = {
  title: string;
  body: string;
  plans: ComparisonPlan[];
  groups: ComparisonGroup[];
  availabilityLabels: Record<CapabilityAvailability, string>;
  caption: string;
  renderAudienceControl: () => ReactNode;
};

function AvailabilityValue({
  value,
  labels,
}: {
  value: CapabilityAvailability | undefined;
  labels: Record<CapabilityAvailability, string>;
}) {
  const resolved = value ?? "not_included";
  return <span>{labels[resolved]}</span>;
}

export function PricingComparison({
  title,
  body,
  plans,
  groups,
  availabilityLabels,
  caption,
  renderAudienceControl,
}: PricingComparisonProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState({ active: false, top: 68 });

  useEffect(() => {
    const updatePin = () => {
      const section = sectionRef.current;
      const body = bodyRef.current;
      const bar = barRef.current;
      if (!section || !body || !bar) return;

      const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 68;
      const sectionRect = section.getBoundingClientRect();
      const bodyRect = body.getBoundingClientRect();
      const barHeight = bar.offsetHeight;
      const active = sectionRect.top <= headerHeight && bodyRect.bottom > headerHeight + barHeight;

      setPin((current) => {
        if (current.active === active && current.top === headerHeight) return current;
        return { active, top: headerHeight };
      });
    };

    updatePin();
    window.addEventListener("scroll", updatePin, { passive: true });
    window.addEventListener("resize", updatePin);
    return () => {
      window.removeEventListener("scroll", updatePin);
      window.removeEventListener("resize", updatePin);
    };
  }, []);

  const audienceBar = (fixed: boolean) => (
    <div
      ref={fixed ? undefined : barRef}
      className={cn(
        "border-b border-black/5 bg-[#f7f8f6]/95 backdrop-blur-md",
        fixed && "fixed left-0 right-0 z-20",
      )}
      style={fixed ? { top: pin.top } : undefined}
      aria-hidden={fixed ? undefined : pin.active}
      {...(!fixed && pin.active ? { inert: "" } : {})}
    >
      <div className="mx-auto flex w-full max-w-7xl justify-center px-4 py-3 sm:px-6 lg:px-12">
        {renderAudienceControl()}
      </div>
    </div>
  );

  return (
    <section ref={sectionRef} className="bg-[#f7f8f6]">
      {audienceBar(false)}
      {pin.active ? audienceBar(true) : null}
      <div ref={bodyRef} className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
        <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-3xl text-sm font-light leading-relaxed text-[#10241f]/75 md:text-base">{body}</p>

        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-black/10 bg-white md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr className="border-b border-black/10">
                <th scope="col" className="px-5 py-4 text-sm font-medium text-[#10241f]">
                  {caption}
                </th>
                {plans.map((plan) => (
                  <th key={plan.id} scope="col" className="px-5 py-4 text-sm font-medium text-[#10241f]">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <FragmentGroup
                  key={group.id}
                  group={group}
                  plans={plans}
                  availabilityLabels={availabilityLabels}
                />
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 space-y-6 md:hidden">
          {groups.map((group) => (
            <section key={group.id} className="rounded-2xl border border-black/10 bg-white p-4">
              <h3 className="text-base font-medium text-[#10241f]">{group.title}</h3>
              <div className="mt-4 space-y-4">
                {group.capabilities.map((capability) => (
                  <article key={capability.id} className="border-t border-black/5 pt-4 first:border-t-0 first:pt-0">
                    <h4 className="text-sm font-medium text-[#10241f]">{capability.label}</h4>
                    <dl className="mt-3 grid gap-2">
                      {plans.map((plan) => (
                        <div key={plan.id} className="flex items-start justify-between gap-3 text-sm">
                          <dt className="text-[#10241f]/70">{plan.name}</dt>
                          <dd className="text-right font-medium text-[#10241f]">
                            <AvailabilityValue
                              value={capability.availability[plan.id]}
                              labels={availabilityLabels}
                            />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function FragmentGroup({
  group,
  plans,
  availabilityLabels,
}: {
  group: ComparisonGroup;
  plans: ComparisonPlan[];
  availabilityLabels: Record<CapabilityAvailability, string>;
}) {
  return (
    <>
      <tr className="bg-[#f7f8f6]">
        <th
          scope="colgroup"
          colSpan={plans.length + 1}
          className="px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0f5f4d]"
        >
          {group.title}
        </th>
      </tr>
      {group.capabilities.map((capability) => (
        <tr key={capability.id} className="border-t border-black/5">
          <th scope="row" className="px-5 py-3 text-sm font-normal text-[#10241f]">
            {capability.label}
          </th>
          {plans.map((plan) => (
            <td key={plan.id} className="px-5 py-3 text-sm text-[#10241f]/80">
              <AvailabilityValue value={capability.availability[plan.id]} labels={availabilityLabels} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
