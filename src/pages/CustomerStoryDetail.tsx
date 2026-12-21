import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { getCustomerStoryBySlug, getFeaturedKpis, isStoryPublic } from "@/content/customerStories";
import NotFound from "@/pages/NotFound";

function PendingBlock({ label, value }: { label: string; value: string | null }) {
  return (
    <section className="rounded-2xl border border-black/10 bg-white p-6">
      <h2 className="text-2xl font-light text-[#111827]">{label}</h2>
      <p className="mt-3 text-base font-light leading-relaxed text-slate-600">
        {value ?? "Pending founder-approved content."}
      </p>
    </section>
  );
}

export default function CustomerStoryDetail({ slug }: { slug: string }) {
  const story = getCustomerStoryBySlug(slug);

  if (!story) {
    return <NotFound />;
  }

  const featuredKpis = getFeaturedKpis(story);

  return (
    <div className="min-h-screen bg-[#f7f8f6]">
      <Header />
      <main>
        <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-12">
            <img src={story.logoSrc} alt={story.logoAlt} className="h-12 w-auto max-w-[180px] object-contain brightness-0 invert" />
            {!isStoryPublic(story) ? (
              <p className="w-fit rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] text-white">
                Draft for review
              </p>
            ) : null}
            <p className="text-sm font-light tracking-[0.12em] text-white/75">{story.industry}</p>
            <h1 className="max-w-4xl text-4xl font-light leading-tight text-white md:text-6xl">
              {story.customerName}
              {story.projectName ? ` · ${story.projectName}` : ""}
            </h1>
            <p className="max-w-3xl text-base font-light leading-relaxed text-white/85 md:text-lg">
              {story.overview ?? "Founder-approved narrative pending."}
            </p>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-12">
          {featuredKpis.map((kpi) => (
            <div key={kpi.id} className="rounded-2xl border border-black/10 bg-white p-5">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">{kpi.label}</p>
              <p className="mt-3 text-2xl font-light text-[#111827]">{kpi.value ?? "Pending"}</p>
              <p className="mt-2 text-sm font-light leading-relaxed text-slate-500">{kpi.definition}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 pb-12 sm:px-6 lg:px-12">
          <PendingBlock label="Project overview" value={story.overview} />
          <PendingBlock label="Challenge" value={story.challenge} />
          <PendingBlock label="Solution" value={story.solution} />
          <section className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-2xl font-light text-[#111827]">Platform capabilities used</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {story.capabilities.map((capability) => (
                <li key={capability} className="text-base font-light text-slate-600">
                  {capability}
                </li>
              ))}
            </ul>
          </section>
          <PendingBlock label="Verified results" value={story.results} />
          {story.testimonial ? (
            <blockquote className="rounded-2xl border border-black/10 bg-white p-6">
              <p className="text-xl font-light leading-relaxed text-[#111827]">“{story.testimonial.quote}”</p>
              <footer className="mt-4 text-sm font-light text-slate-500">
                {story.testimonial.attribution}
                {story.testimonial.role ? ` · ${story.testimonial.role}` : ""}
              </footer>
            </blockquote>
          ) : (
            <PendingBlock label="Customer testimonial" value={null} />
          )}
          {story.images.length > 0 ? (
            <section className="grid gap-4 md:grid-cols-2">
              {story.images.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} className="w-full rounded-2xl object-cover" loading="lazy" />
              ))}
            </section>
          ) : null}
        </section>

        <HomeCtaSection
          title="See Coompass in action"
          description="Book a demo focused on volunteering, engagement, partner collaboration and reporting."
        />
      </main>
    </div>
  );
}
