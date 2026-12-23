import { Link } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { CustomerStoryCard } from "@/components/customer-stories/CustomerStoryCard";
import { getVisibleCustomerStories } from "@/content/customerStories";
import { getStoriesCopy } from "@/content/institutionalCopy";
import { useLocale } from "@/hooks/useLocale";
import { localizePath } from "@/seo/localeRoutes";
import NotFound from "@/pages/NotFound";

export default function CustomerStories() {
  const locale = useLocale();
  const storiesCopy = getStoriesCopy(locale);
  const stories = getVisibleCustomerStories(locale);

  if (stories.length === 0) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="text-sm font-light tracking-[0.12em] text-white/75">{storiesCopy.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-light leading-tight text-white md:text-6xl">
              {storiesCopy.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/85 md:text-lg">
              {storiesCopy.body}
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-12">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {stories.map((story) => (
              <CustomerStoryCard key={story.slug} story={story} />
            ))}
          </div>
          <p className="mt-8 text-sm font-light text-slate-500">
            <Link to={localizePath("/personas/companies", locale)} className="text-[#0f5f4d] hover:text-[#174c43]">
              {storiesCopy.companySolutions}
            </Link>
            {" · "}
            <Link to={localizePath("/solutions/corporate-volunteering", locale)} className="text-[#0f5f4d] hover:text-[#174c43]">
              {storiesCopy.corporateVolunteering}
            </Link>
            {" · "}
            <Link to={localizePath("/solutions/volunteer-management", locale)} className="text-[#0f5f4d] hover:text-[#174c43]">
              {storiesCopy.volunteerManagement}
            </Link>
            {" · "}
            <Link to={localizePath("/solutions/nonprofit-partnerships", locale)} className="text-[#0f5f4d] hover:text-[#174c43]">
              {storiesCopy.nonprofitPartnerships}
            </Link>
          </p>
        </section>

        <HomeCtaSection />
      </main>
    </div>
  );
}
