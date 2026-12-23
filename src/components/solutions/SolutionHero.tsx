import { Link } from "react-router-dom";
import type { SolutionPageContent } from "@/content/solutionPages";
import type { SolutionVisual } from "@/content/solutionVisuals";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

const BOOKING_URL = "https://cal.com/coompass/30min";

export function SolutionHero({
  page,
  visual,
}: {
  page: SolutionPageContent;
  visual: SolutionVisual;
}) {
  const copy = getUiCopy(useLocale());
  return (
    <section className="bg-[#0b1a3a] pt-28 text-white dark:bg-slate-950">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 pb-14 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:px-12 lg:pb-20">
        <div>
          <p className="text-sm font-light tracking-[0.12em] text-white/75">{page.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-light leading-tight md:text-5xl lg:text-[3.4rem]">
            {page.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/88 md:text-lg">
            {page.definition}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="solution_hero"
              data-cta-id={`solution_hero:book_demo:${page.slug}`}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-medium text-[#0b1a3a] transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {copy.bookDemo}
            </a>
            {visual.secondaryCta.href.startsWith("/") ? (
              <Link
                to={visual.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {visual.secondaryCta.label}
              </Link>
            ) : (
              <a
                href={visual.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                {visual.secondaryCta.label}
              </a>
            )}
          </div>
        </div>
        <figure className="overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.65)]">
          <img
            src={visual.heroImage.src}
            alt={visual.heroImage.alt}
            width={visual.heroImage.width}
            height={visual.heroImage.height}
            className="h-auto w-full"
              {...{ fetchpriority: "high" }}
          />
        </figure>
      </div>
    </section>
  );
}
