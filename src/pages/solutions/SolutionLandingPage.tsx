import { Link } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { SolutionDiagram } from "@/components/solutions/SolutionDiagram";
import { SolutionEvidence } from "@/components/solutions/SolutionEvidence";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { SolutionProcess } from "@/components/solutions/SolutionProcess";
import { getSolutionPage } from "@/content/solutionPages";
import { getSolutionVisual } from "@/content/solutionVisuals";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import NotFound from "@/pages/NotFound";

export default function SolutionLandingPage({ slug }: { slug: string }) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const page = getSolutionPage(slug, locale);
  const visual = getSolutionVisual(slug, locale);

  if (!page || !visual) {
    return <NotFound />;
  }

  const showProcess = visual.diagram === "corporate-process";

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main>
        <SolutionHero page={page} visual={visual} />

        <section className="border-b border-black/5 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="max-w-3xl text-base font-light leading-relaxed text-slate-700 dark:text-slate-300">{page.audience}</p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
            <div>
              <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">
                {page.problemsTitle}
              </h2>
              <p className="mt-4 text-base font-light leading-relaxed text-slate-700 dark:text-slate-300">
                {copy.problemsIntro}
              </p>
            </div>
            <div className="space-y-6">
              {page.problems.map((problem) => (
                <article key={problem.title} className="border-l-2 border-[#9bd9b3] pl-5">
                  <h3 className="text-xl font-medium text-[#174c43] dark:text-white">{problem.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">{problem.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {showProcess ? (
          <SolutionProcess title={visual.processTitle} intro={visual.processIntro} steps={visual.process} />
        ) : (
          <SolutionDiagram
            kind={visual.diagram}
            title={visual.diagramTitle}
            intro={visual.diagramIntro}
            steps={visual.process}
          />
        )}

        <section className="bg-[#f8fafc] py-16 dark:bg-slate-900">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-12">
            <div>
              <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">
                {page.approachTitle}
              </h2>
              <div className="mt-6 space-y-4 text-base font-light leading-relaxed text-slate-700 dark:text-slate-300">
                {page.approach.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <figure className="overflow-hidden rounded-[28px]">
              <img
                src={visual.editorialImage.src}
                alt={visual.editorialImage.alt}
                width={visual.editorialImage.width}
                height={visual.editorialImage.height}
                className="h-auto w-full"
                loading="lazy"
              />
              <figcaption className="mt-3 text-xs font-light text-slate-500 dark:text-slate-400">
                {copy.illustrativeCaption}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-12">
          <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">
            {page.capabilitiesTitle}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {page.capabilities.map((capability) => (
              <article key={capability.title}>
                <h3 className="text-xl font-medium text-[#174c43] dark:text-white">{capability.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">{capability.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white py-8 dark:bg-slate-950">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">
              {page.useCasesTitle}
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {page.useCases.map((useCase) => (
                <li key={useCase.title}>
                  <h3 className="text-lg font-medium text-[#174c43] dark:text-white">{useCase.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">{useCase.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SolutionEvidence title={page.evidenceTitle} intro={page.evidenceIntro} evidence={page.evidence} />

        <SolutionFaq faqs={page.faqs} />

        <section className="bg-[#f3f4f6] py-16 dark:bg-slate-900">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-12">
            <div>
              <h2 className="text-2xl font-light text-[#111827] dark:text-white">{copy.relatedPages}</h2>
              <ul className="mt-4 space-y-2">
                {page.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-[#0f5f4d] underline-offset-4 hover:underline dark:text-[#9bd9b3]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-light text-[#111827] dark:text-white">{copy.relatedArticles}</h2>
              <ul className="mt-4 space-y-2">
                {page.blogLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-[#0f5f4d] underline-offset-4 hover:underline dark:text-[#9bd9b3]">
                      {link.label}
                      {locale === "pt-PT" ? ` (${copy.articleInEnglish})` : ""}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <HomeCtaSection
          title={copy.solutionCtaTitle}
          description={copy.solutionCtaBody}
          buttonText={copy.bookDemo}
          ctaLocation="solution_footer"
          ctaId={`solution_footer:book_demo:${page.slug}`}
        />
      </main>
    </div>
  );
}
