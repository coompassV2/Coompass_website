import type { SolutionFaq as FaqItem } from "@/content/solutionPages";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

export function SolutionFaq({ faqs }: { faqs: FaqItem[] }) {
  const copy = getUiCopy(useLocale());
  return (
    <section className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">
          {copy.faqTitle}
        </h2>
        <div className="mt-8 max-w-3xl divide-y divide-black/10 dark:divide-slate-700">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-4">
              <summary className="cursor-pointer list-none text-lg font-medium text-[#161616] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5f4d] dark:text-white">
                <span className="flex items-start justify-between gap-4">
                  {faq.question}
                  <span aria-hidden="true" className="mt-1 text-[#0f5f4d] transition group-open:rotate-45 dark:text-[#9bd9b3]">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-base font-light leading-relaxed text-[#161616]/80 dark:text-slate-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
