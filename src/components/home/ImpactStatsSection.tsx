import { Reveal, RevealItem, RevealStagger } from "@/components/motion";
import { getHomeCopy } from "@/content/homeCopy";
import { useLocale } from "@/hooks/useLocale";

type StatCard = {
  value: string;
  title: string;
  description: string;
};

const STATS: StatCard[] = [
  {
    value: "Engage",
    title: "Employee and volunteer participation",
    description:
      "Give people a clear way to join initiatives and keep participation records in one place.",
  },
  {
    value: "Partner",
    title: "Nonprofit and community collaboration",
    description:
      "Coordinate with social organizations and keep partnership activity visible to the teams involved.",
  },
  {
    value: "Report",
    title: "Structured impact records",
    description:
      "Turn initiatives, participation and partner activity into reports teams can share internally.",
  },
];

export function ImpactStatsSection() {
  const home = getHomeCopy(useLocale());
  const stats = home.stats;
  return (
    <Reveal as="section" className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-12 lg:py-24">
        <Reveal className="mb-10 max-w-3xl text-center md:mb-12 md:mx-auto">
          <p className="mb-3 text-sm font-light text-black/60">{home.impactEyebrow}</p>
          <h2 className="text-4xl font-light leading-tight text-black md:text-5xl">
            {home.impactTitle}
          </h2>
        </Reveal>

        <RevealStagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.12}>
          {stats.map((stat, index) => (
            <RevealItem key={stat.title}>
              <article
                className={`min-h-[260px] rounded-2xl p-6 shadow-[0_24px_44px_-30px_rgba(15,23,42,0.35)] md:p-7 ${
                  index === 0 ? "relative overflow-hidden bg-[#1a1a1a]" : "bg-[#efefef]"
                }`}
              >
                {index === 0 && (
                  <>
                    <img
                      src="/covers/impact-hands-sky.png"
                      alt={home.impactHandsAlt}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                  </>
                )}

                <div className={`relative z-10 ${index === 0 ? "text-white" : "text-black"}`}>
                  <p
                    className={`mb-3 text-3xl font-semibold leading-none md:text-4xl ${index === 0 ? "text-white" : "text-black"}`}
                  >
                    {stat.value}
                  </p>
                  <h3
                    className={`mb-3 text-xl font-light leading-tight ${index === 0 ? "text-white/95" : "text-black/90"}`}
                  >
                    {stat.title}
                  </h3>
                  <p
                    className={`text-base font-light leading-relaxed ${index === 0 ? "text-white/90" : "text-black/70"}`}
                  >
                    {stat.description}
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </Reveal>
  );
}
