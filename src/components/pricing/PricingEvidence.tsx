import { CustomerStoryCard } from "@/components/customer-stories/CustomerStoryCard";
import { getPublishedCustomerStories } from "@/content/customerStories";
import { useLocale } from "@/hooks/useLocale";

type PricingEvidenceProps = {
  title: string;
  body: string;
};

export function PricingEvidence({ title, body }: PricingEvidenceProps) {
  const stories = getPublishedCustomerStories(useLocale());

  if (stories.length === 0) {
    return null;
  }

  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
        <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-3xl text-sm font-light leading-relaxed text-[#10241f]/75 md:text-base">{body}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {stories.map((story) => (
            <CustomerStoryCard key={story.slug} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
}
