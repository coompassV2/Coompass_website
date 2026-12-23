import { credibilityGroups, credibilityLogos } from "@/content/credibilityLogos";
import { getHomeCopy } from "@/content/homeCopy";
import { useLocale } from "@/hooks/useLocale";

export function TrustLogosSection() {
  const locale = useLocale();
  const home = getHomeCopy(locale);
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-light tracking-[0.08em] text-black/55">{home.credibilityEyebrow}</p>
          <h2 className="mt-3 text-3xl font-light leading-tight text-black md:text-4xl">
            {home.credibilityTitle}
          </h2>
          <p className="mt-3 text-sm font-light leading-relaxed text-black/65 md:text-base">
            {home.credibilityBody}
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {credibilityGroups.map((group) => (
            <div key={group.id}>
              <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-black/45">
                {group.id === "featured-projects" ? home.featuredProjects : home.brisaCompanies}
              </p>
              <div className="mx-auto mt-4 grid max-w-5xl grid-cols-2 justify-items-center gap-x-6 gap-y-4 sm:grid-cols-4">
                {credibilityLogos
                  .filter((logo) => logo.group === group.id)
                  .map((logo) => (
                    <div key={logo.name} className="flex h-16 w-full items-center justify-center px-2">
                      <img
                        src={logo.src}
                        alt={locale === "pt-PT" ? `Logótipo ${logo.name}` : logo.alt}
                        loading="lazy"
                        className="h-11 w-auto max-h-11 max-w-[10.5rem] object-contain opacity-90"
                      />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
