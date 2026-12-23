import { Link } from "react-router-dom";
import { Header } from "@/components/home/Header";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { CustomerStoryCard } from "@/components/customer-stories/CustomerStoryCard";
import { getVisibleCustomerStories } from "@/content/customerStories";
import NotFound from "@/pages/NotFound";

export default function CustomerStories() {
  const stories = getVisibleCustomerStories();

  if (stories.length === 0) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <section className="bg-[linear-gradient(115deg,#0b1a3a_0%,#123268_48%,#9bd9b3_100%)] pb-16 pt-36">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="text-sm font-light tracking-[0.12em] text-white/75">Customer stories</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-light leading-tight text-white md:text-6xl">
              Real organizations. Real impact.
            </h1>
            <p className="mt-5 max-w-2xl text-base font-light leading-relaxed text-white/85 md:text-lg">
              See how companies and institutions use Coompass to turn their social commitments into action.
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
            <Link to="/personas/companies" className="text-[#0f5f4d] hover:text-[#174c43]">
              See company solutions
            </Link>
            {" · "}
            <Link to="/solutions/corporate-volunteering" className="text-[#0f5f4d] hover:text-[#174c43]">
              Corporate volunteering
            </Link>
            {" · "}
            <Link to="/solutions/volunteer-management" className="text-[#0f5f4d] hover:text-[#174c43]">
              Volunteer management
            </Link>
            {" · "}
            <Link to="/solutions/nonprofit-partnerships" className="text-[#0f5f4d] hover:text-[#174c43]">
              Nonprofit partnerships
            </Link>
          </p>
        </section>

        <HomeCtaSection />
      </main>
    </div>
  );
}
