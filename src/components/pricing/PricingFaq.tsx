type PricingFaqProps = {
  title: string;
  items: { question: string; answer: string }[];
};

export function PricingFaq({ title, items }: PricingFaqProps) {
  return (
    <section className="bg-[#f7f8f6]">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-12">
        <h2 className="text-3xl font-light tracking-[-0.02em] text-[#10241f] md:text-4xl">{title}</h2>
        <div className="mt-8 max-w-3xl divide-y divide-black/10">
          {items.map((item) => (
            <details key={item.question} className="group py-4">
              <summary className="cursor-pointer list-none text-lg font-medium text-[#10241f] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f5f4d]">
                <span className="flex items-start justify-between gap-4">
                  {item.question}
                  <span aria-hidden="true" className="mt-1 text-[#0f5f4d] transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 text-base font-light leading-relaxed text-[#10241f]/80">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
