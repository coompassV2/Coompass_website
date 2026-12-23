import { Link } from "react-router-dom";
import type { CustomerStory } from "@/content/customerStories";
import { getFeaturedKpis, isStoryPublic } from "@/content/customerStories";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

export function CustomerStoryCard({ story }: { story: CustomerStory }) {
  const copy = getUiCopy(useLocale());
  const featuredKpis = getFeaturedKpis(story);
  const published = isStoryPublic(story);
  const kpiGridClass = featuredKpis.length > 1 ? "sm:grid-cols-2" : "";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-black/10 bg-white p-6 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)]">
      <div className="flex items-center justify-between gap-4">
        <img src={story.logoSrc} alt={story.logoAlt} className="h-10 w-auto max-h-10 max-w-[148px] object-contain" loading="lazy" />
        {!published ? (
          <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-amber-800">
            {copy.draft}
          </span>
        ) : null}
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-[0.12em] text-[#0f5f4d]">{story.industry}</p>
      <h3 className="mt-2 text-2xl font-light leading-tight text-[#111827]">{story.displayName}</h3>
      <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-slate-600">
        {story.headline ?? story.overview ?? copy.pending}
      </p>
      <dl className={`mt-5 grid grid-cols-1 gap-3 ${kpiGridClass}`}>
        {featuredKpis.map((kpi) => (
          <div
            key={kpi.id}
            className={`min-w-0 rounded-xl px-3 py-2 ${kpi.primary ? "bg-[#0f5f4d]/10 ring-1 ring-[#0f5f4d]/20" : "bg-slate-50"} ${
              kpi.primary && featuredKpis.length > 2 ? "sm:col-span-2" : ""
            }`}
          >
            <dt className="break-words text-[11px] font-medium uppercase tracking-[0.08em] text-slate-500">{kpi.label}</dt>
            <dd className={`mt-1 font-medium text-slate-800 ${kpi.primary ? "text-lg" : "text-sm"}`}>{kpi.value ?? copy.pending}</dd>
          </div>
        ))}
      </dl>
      <Link
        to={story.path}
        className="mt-6 inline-flex text-sm font-medium text-[#0f5f4d] transition hover:text-[#174c43]"
      >
        {copy.viewStory}
      </Link>
    </article>
  );
}
