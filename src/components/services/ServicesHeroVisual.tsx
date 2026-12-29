import { BarChart3, Building2, Handshake, Layers3, UserCheck, Users } from "lucide-react";

const icons = [Users, Building2, Handshake, UserCheck, Layers3, BarChart3];

type HeroCapability = {
  title: string;
  body: string;
};

type ServicesHeroVisualProps = {
  caption: string;
  flow: string[];
  note: string;
  capabilities: HeroCapability[];
};

export function ServicesHeroVisual({ caption, flow, note, capabilities }: ServicesHeroVisualProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#93eac1]">{caption}</p>
      <ol className="mt-4 flex flex-wrap items-center gap-2">
        {flow.map((title, index) => (
          <li key={title} className="flex items-center gap-2 text-xs font-medium text-white/80">
            <span className="rounded-full border border-white/15 bg-[#0c1c18] px-3 py-1">{title}</span>
            {index < flow.length - 1 ? <span className="text-[#93eac1]" aria-hidden>/</span> : null}
          </li>
        ))}
      </ol>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {capabilities.map((capability, index) => {
          const Icon = icons[index] ?? Layers3;
          return (
            <article key={capability.title} className="rounded-xl border border-white/10 bg-[#0c1c18] p-4">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#93eac1]/15">
                <Icon className="h-4 w-4 text-[#93eac1]" aria-hidden />
              </div>
              <p className="mt-3 text-sm font-medium text-white">{capability.title}</p>
              <p className="mt-1 text-sm font-light leading-relaxed text-white/70">{capability.body}</p>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-xs font-light leading-relaxed text-white/55">{note}</p>
    </div>
  );
}
