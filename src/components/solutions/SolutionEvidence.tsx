import { Link } from "react-router-dom";
import { getVisibleCustomerStories } from "@/content/customerStories";
import type { SolutionEvidence as EvidenceItem } from "@/content/solutionPages";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";
import { toEnglishPath } from "@/seo/localeRoutes";

export function SolutionEvidence({
  title,
  intro,
  evidence,
}: {
  title: string;
  intro: string;
  evidence: EvidenceItem[];
}) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const stories = getVisibleCustomerStories(locale);
  return (
    <section className="bg-[#f8fafc] py-16 dark:bg-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-3xl text-base font-light leading-relaxed text-slate-700 dark:text-slate-300">{intro}</p>
        <div className="mt-10 space-y-8">
          {evidence.map((item) => {
            const story = stories.find((entry) => entry.path === item.storyPath || entry.path === toEnglishPath(item.storyPath));
            return (
              <article
                key={item.storyPath}
                className="rounded-[28px] border border-black/10 bg-white p-6 dark:border-slate-700 dark:bg-slate-950 md:p-8"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#0f5f4d] dark:text-[#9bd9b3]">
                      {copy.approvedStory}
                    </p>
                    <h3 className="mt-2 text-2xl font-light text-[#174c43] dark:text-white">
                      <Link to={item.storyPath} className="hover:underline">
                        {item.storyLabel}
                      </Link>
                    </h3>
                  </div>
                  {story ? (
                    <img
                      src={story.logoSrc}
                      alt={story.logoAlt}
                      className="h-10 w-auto max-w-[160px] object-contain"
                    />
                  ) : null}
                </div>
                <p className="mt-4 max-w-3xl text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
                <dl className="mt-6 grid gap-4 md:grid-cols-3">
                  {item.metrics.map((metric) => (
                    <div key={`${item.storyPath}-${metric.label}`} className="rounded-2xl bg-[#eaf8ef] p-4 dark:bg-slate-900">
                      <dt className="text-sm font-medium text-[#174c43] dark:text-[#9bd9b3]">{metric.label}</dt>
                      <dd className="mt-1 text-3xl font-light text-[#0f5f4d] dark:text-white">{metric.value}</dd>
                      <dd className="mt-2 text-xs font-light leading-relaxed text-[#174c43]/80 dark:text-slate-300">
                        {metric.note}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5">
                  <Link to={item.storyPath} className="text-sm font-medium text-[#0f5f4d] underline-offset-4 hover:underline dark:text-[#9bd9b3]">
                    {copy.readFullStory}
                  </Link>
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
