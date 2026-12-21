import { canReviewUnpublishedContent } from "@/content/publication";
import { productShowcaseItems } from "@/content/productShowcase";

export function ProductShowcase() {
  const showPlaceholders = canReviewUnpublishedContent();

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-light tracking-[0.08em] text-black/55">Product</p>
          <h2 className="mt-3 text-4xl font-light leading-tight text-[#111827] md:text-5xl">
            See the operating surfaces teams use
          </h2>
          <p className="mt-4 text-sm font-light leading-relaxed text-slate-600 md:text-base">
            Coompass supports impact reporting, volunteering management, employee engagement and partner collaboration in one platform.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {productShowcaseItems.map((item, index) => {
            const hasScreenshot = Boolean(item.screenshotSrc);
            const showMedia = hasScreenshot || showPlaceholders;

            return (
              <article
                key={item.id}
                className={`grid items-center gap-8 rounded-[28px] border border-black/10 bg-[#f8fafc] p-6 md:p-8 lg:grid-cols-2 ${
                  index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <h3 className="text-3xl font-light leading-tight text-[#111827]">{item.title}</h3>
                  <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-slate-600">{item.description}</p>
                </div>
                {showMedia ? (
                  <div className="overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white">
                    {hasScreenshot && item.screenshotSrc ? (
                      <img
                        src={item.screenshotSrc}
                        alt={item.screenshotAlt}
                        className="aspect-[16/10] h-auto w-full object-cover object-top"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex aspect-[16/10] items-center justify-center px-6 text-center">
                        <p className="text-sm font-light text-slate-500">
                          Screenshot placeholder: {item.title}
                          <span className="mt-2 block text-xs uppercase tracking-[0.12em] text-slate-400">
                            Visible in local and Preview review only
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
