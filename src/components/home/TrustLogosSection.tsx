import { credibilityGroups, credibilityLogos } from "@/content/credibilityLogos";

export function TrustLogosSection() {
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-light tracking-[0.08em] text-black/55">Customer credibility</p>
          <h2 className="mt-3 text-3xl font-light leading-tight text-black md:text-4xl">
            Organizations in Coompass projects
          </h2>
          <p className="mt-3 text-sm font-light leading-relaxed text-black/65 md:text-base">
            Logos identify organizations connected to Coompass work. They are grouped by project role and do not imply a public endorsement.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {credibilityGroups.map((group) => (
            <div key={group.id}>
              <p className="text-center text-xs font-medium uppercase tracking-[0.14em] text-black/45">
                {group.label}
              </p>
              <div className="mx-auto mt-4 grid max-w-5xl grid-cols-2 justify-items-center gap-x-6 gap-y-4 sm:grid-cols-4">
                {credibilityLogos
                  .filter((logo) => logo.group === group.id)
                  .map((logo) => (
                    <div key={logo.name} className="flex h-16 items-center justify-center px-2">
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        loading="lazy"
                        className={`h-10 w-auto max-w-full object-contain opacity-90 ${logo.className ?? ""}`}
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
