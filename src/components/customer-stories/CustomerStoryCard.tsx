import { Link } from "react-router-dom";
import type { CustomerStory } from "@/content/customerStories";
import { getFeaturedKpis, isStoryPublic } from "@/content/customerStories";

export function CustomerStoryCard({ story }: { story: CustomerStory }) {
  const featuredKpis = getFeaturedKpis(story);
  const published = isStoryPublic(story);

  return (
    <article className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex items-center justify-between gap-4">
        <img src={story.logoSrc} alt={story.logoAlt} className="h-10 w-auto max-w-[140px] object-contain" loading="lazy" />
        {!published ? (
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-amber-800">
            Draft
          </span>
        ) : null}
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-[0.12em] text-[#0f5f4d]">{story.industry}</p>
      <h3 className="mt-2 text-2xl font-light leading-tight text-[#111827]">
        {story.customerName}
        {story.projectName ? ` · ${story.projectName}` : ""}
      </h3>
      <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-slate-600">
        {story.overview ?? "Founder-approved narrative pending."}
      </p>
      <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {featuredKpis.map((kpi) => (
          <div key={kpi.id} className="rounded-xl bg-slate-50 px-3 py-2">
            <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-slate-500">{kpi.label}</dt>
            <dd className="mt-1 text-sm font-medium text-slate-800">{kpi.value ?? "Pending"}</dd>
          </div>
        ))}
      </dl>
      <Link
        to={story.path}
        className="mt-6 inline-flex text-sm font-medium text-[#0f5f4d] transition hover:text-[#174c43]"
      >
        View story
      </Link>
    </article>
  );
}
