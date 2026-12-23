export function SolutionProcess({
  title,
  intro,
  steps,
}: {
  title: string;
  intro: string;
  steps: { title: string; body: string }[];
}) {
  return (
    <section className="bg-[#f4f7f5] py-16 dark:bg-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-3xl text-base font-light leading-relaxed text-slate-700 dark:text-slate-300">{intro}</p>
        <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-black/10 bg-white p-5 dark:border-slate-700 dark:bg-slate-950"
            >
              <p className="text-sm font-medium tracking-[0.14em] text-[#0f5f4d] dark:text-[#9bd9b3]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-lg font-medium text-[#174c43] dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
