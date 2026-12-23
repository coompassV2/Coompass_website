import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { getCustomerStoryBySlug, getFeaturedKpis, getFutureTargets, isStoryPublic } from "@/content/customerStories";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import NotFound from "@/pages/NotFound";

function ContentBlock({ label, paragraphs }: { label: string; paragraphs: string[] }) {
  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6">
      <h2 className="text-2xl font-light text-[#111827]">{label}</h2>
      <div className="mt-3 space-y-3">
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base font-light leading-relaxed text-slate-600">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

export default function CustomerStoryDetail({ slug }: { slug: string }) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const story = getCustomerStoryBySlug(slug, locale);

  if (!story) {
    return <NotFound />;
  }

  const featuredKpis = getFeaturedKpis(story);
  const futureTargets = getFutureTargets(story);
  const kpiGridClass = featuredKpis.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <div className="min-h-screen bg-[#f7f8f6]">
      <Header />
      <main>
        <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-12">
            <img src={story.logoSrc} alt={story.logoAlt} className="h-12 w-auto max-h-12 max-w-[200px] object-contain brightness-0 invert" />
            {!isStoryPublic(story) ? (
              <p className="w-fit rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-white">
                {copy.draftReview}
              </p>
            ) : null}
            <p className="text-sm font-light tracking-[0.12em] text-white/75">{story.industry}</p>
            <p className="text-sm font-light text-white/80">{story.displayName}</p>
            <h1 className="max-w-4xl text-4xl font-light leading-tight text-white md:text-6xl">
              {story.headline ?? story.displayName}
            </h1>
            <p className="max-w-3xl text-base font-light leading-relaxed text-white/85 md:text-lg">
              {story.overview ?? copy.pending}
            </p>
          </div>
        </section>

        <section className={`mx-auto grid w-full max-w-7xl gap-5 px-4 py-12 sm:px-6 lg:px-12 ${kpiGridClass}`}>
          {featuredKpis.map((kpi) => (
            <div
              key={kpi.id}
              className={`rounded-2xl border bg-white p-5 ${kpi.primary ? "border-[#0f5f4d]/30 ring-1 ring-[#0f5f4d]/15" : "border-black/10"}`}
            >
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">{kpi.label}</p>
              <p className={`mt-3 font-light text-[#111827] ${kpi.primary ? "text-4xl" : "text-2xl"}`}>{kpi.value ?? copy.pending}</p>
              <p className="mt-2 text-sm font-light leading-relaxed text-slate-500">{kpi.definition}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 pb-12 sm:px-6 lg:px-12">
          {story.overviewParagraphs.length > 0 ? (
            <ContentBlock label={copy.programme} paragraphs={story.overviewParagraphs} />
          ) : (
            <ContentBlock label={copy.programme} paragraphs={[copy.pending]} />
          )}
          {story.platformRole ? <ContentBlock label={copy.platformSupport} paragraphs={[story.platformRole]} /> : null}
          <section className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-2xl font-light text-[#111827]">{copy.capabilitiesUsed}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {story.capabilities.map((capability) => (
                <li key={capability} className="text-base font-light text-slate-600">
                  {capability}
                </li>
              ))}
            </ul>
          </section>
          {story.results ? <ContentBlock label={copy.results} paragraphs={[story.results]} /> : null}
          {futureTargets.length > 0 ? (
            <section className="rounded-2xl border border-black/10 bg-white p-6">
              <h2 className="text-2xl font-light text-[#111827]">{copy.futureObjective}</h2>
              {futureTargets.map((kpi) => (
                <div key={kpi.id} className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">{kpi.label}</p>
                  <p className="mt-2 text-2xl font-light text-[#111827]">{kpi.value}</p>
                  <p className="mt-2 text-sm font-light leading-relaxed text-slate-500">{kpi.definition}</p>
                </div>
              ))}
            </section>
          ) : null}
          {story.testimonial ? (
            <blockquote className="rounded-2xl border border-black/10 bg-white p-6">
              <p className="text-xl font-light leading-relaxed text-[#111827]">“{story.testimonial.quote}”</p>
              <footer className="mt-4 text-sm font-light text-slate-500">
                {story.testimonial.attribution}
                {story.testimonial.role ? ` · ${story.testimonial.role}` : ""}
              </footer>
            </blockquote>
          ) : null}
          {story.images.length > 0 ? (
            <section className="grid gap-4 md:grid-cols-2">
              {story.images.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} className="w-full rounded-2xl object-cover" loading="lazy" />
              ))}
            </section>
          ) : null}
        </section>

        <HomeCtaSection
          title={copy.seeInAction}
          description={copy.seeInActionBody}
        />
      </main>
    </div>
  );
}
