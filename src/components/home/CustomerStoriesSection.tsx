import { Link } from "react-router-dom";
import { CustomerStoryCard } from "@/components/customer-stories/CustomerStoryCard";
import { getFeaturedHomepageStories } from "@/content/customerStories";
import { getHomeCopy } from "@/content/homeCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";

export function CustomerStoriesSection() {
  const locale = useLocale();
  const home = getHomeCopy(locale);
  const stories = getFeaturedHomepageStories(locale);

  if (stories.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#f7f8f6]">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-light leading-tight text-black md:text-5xl">{home.storiesTitle}</h2>
          <p className="mt-4 text-sm font-light leading-relaxed text-black/70 md:text-base">
            {home.storiesBody}
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((story) => (
            <CustomerStoryCard key={story.slug} story={story} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm font-light text-slate-500">
          <Link to={localizePath("/customer-stories", locale)} className="text-[#0f5f4d] hover:text-[#174c43]">
            {home.viewAllStories}
          </Link>
        </p>
      </div>
    </section>
  );
}
