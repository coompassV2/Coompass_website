import { Link } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { getSolutionPage } from "@/content/solutionPages";
import NotFound from "@/pages/NotFound";

const BOOKING_URL = "https://cal.com/coompass/30min";

export default function SolutionLandingPage({ slug }: { slug: string }) {
  const page = getSolutionPage(slug);

  if (!page) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="text-sm font-light tracking-[0.12em] text-white/75">{page.eyebrow}</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-light leading-tight text-white md:text-6xl">{page.h1}</h1>
            <p className="mt-5 max-w-3xl text-base font-light leading-relaxed text-white/85 md:text-lg">{page.definition}</p>
            <p className="mt-4 max-w-3xl text-base font-light leading-relaxed text-white/80">{page.audience}</p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="solution_hero"
              data-cta-id={`solution_hero:book_demo:${page.slug}`}
              className="mt-8 inline-flex items-center justify-center rounded-full border border-white/70 bg-white/15 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              Book a demo
            </a>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-12">
          <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-4xl">{page.problemsTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {page.problems.map((problem) => (
              <article key={problem.title} className="rounded-2xl border border-black/10 bg-white p-6 shadow-[0_22px_45px_-32px_rgba(15,23,42,0.38)]">
                <h3 className="text-xl font-medium text-[#174c43]">{problem.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-[#174c43]/85">{problem.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#f3f4f6] py-16">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-4xl">{page.approachTitle}</h2>
            <div className="mt-6 max-w-3xl space-y-4 text-base font-light leading-relaxed text-gray-700">
              {page.approach.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-12">
          <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-4xl">{page.capabilitiesTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {page.capabilities.map((capability) => (
              <article key={capability.title} className="rounded-2xl border border-black/10 p-6">
                <h3 className="text-xl font-medium text-[#174c43]">{capability.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-slate-600">{capability.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#f8fafc] py-16">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-4xl">{page.useCasesTitle}</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {page.useCases.map((useCase) => (
                <article key={useCase.title} className="rounded-2xl border border-black/10 bg-white p-6">
                  <h3 className="text-lg font-medium text-[#174c43]">{useCase.title}</h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-slate-600">{useCase.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-12">
          <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-4xl">{page.evidenceTitle}</h2>
          <p className="mt-4 max-w-3xl text-base font-light leading-relaxed text-gray-700">{page.evidenceIntro}</p>
          <div className="mt-8 space-y-8">
            {page.evidence.map((item) => (
              <article key={item.storyPath} className="rounded-2xl border border-black/10 p-6">
                <h3 className="text-xl font-medium text-[#174c43]">
                  <Link to={item.storyPath} className="hover:underline">
                    {item.storyLabel}
                  </Link>
                </h3>
                <p className="mt-3 max-w-3xl text-sm font-light leading-relaxed text-slate-600">{item.summary}</p>
                <dl className="mt-6 grid gap-4 md:grid-cols-3">
                  {item.metrics.map((metric) => (
                    <div key={`${item.storyPath}-${metric.label}`} className="rounded-xl bg-[#eaf8ef] p-4">
                      <dt className="text-sm font-medium text-[#174c43]">{metric.label}</dt>
                      <dd className="mt-1 text-3xl font-light text-[#0f5f4d]">{metric.value}</dd>
                      <dd className="mt-2 text-xs font-light leading-relaxed text-[#174c43]/80">{metric.note}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] md:text-4xl">Frequently asked questions</h2>
            <dl className="mt-8 max-w-3xl space-y-6">
              {page.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="text-lg font-medium text-[#161616]">{faq.question}</dt>
                  <dd className="mt-2 text-base font-light leading-relaxed text-[#161616]/75">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-[#f3f4f6] py-16">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-12">
            <div>
              <h2 className="text-2xl font-light text-[#111827]">Related pages</h2>
              <ul className="mt-4 space-y-2">
                {page.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-[#0f5f4d] underline-offset-4 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-light text-[#111827]">Related articles</h2>
              <ul className="mt-4 space-y-2">
                {page.blogLinks.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-[#0f5f4d] underline-offset-4 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <HomeCtaSection
          title="See this solution in a short demo"
          description="Book a conversation about the programme, participation and reporting needs of your organisation."
        />
      </main>
    </div>
  );
}
