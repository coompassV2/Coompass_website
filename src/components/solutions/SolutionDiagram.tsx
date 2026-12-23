import type { SolutionDiagram as DiagramKind } from "@/content/solutionVisuals";
import { getUiCopy } from "@/content/uiCopy";
import { useLocale } from "@/hooks/useLocale";

const ECOSYSTEM_NODES = {
  en: [
    { label: "Companies", detail: "Programme owners and employee engagement" },
    { label: "Nonprofits", detail: "Delivery partners and community organisations" },
    { label: "Volunteers and participants", detail: "People who join missions and activities" },
    { label: "Communities", detail: "The people and places programmes are meant to serve" },
  ],
  "pt-PT": [
    { label: "Empresas", detail: "Donos do programa e envolvimento dos colaboradores" },
    { label: "Organizações sociais", detail: "Parceiros de execução e organizações da comunidade" },
    { label: "Voluntários e participantes", detail: "Pessoas que aderem a missões e atividades" },
    { label: "Comunidades", detail: "As pessoas e os lugares que os programas pretendem servir" },
  ],
};

const REPORTING_INDICATORS = {
  en: [
    "Reported beneficiaries reached",
    "Volunteering hours, where supported",
    "Social causes",
    "Participation",
    "Partner organizations",
    "Programme activity",
  ],
  "pt-PT": [
    "Beneficiários alcançados reportados",
    "Horas de voluntariado, quando suportado",
    "Causas sociais",
    "Participação",
    "Organizações parceiras",
    "Atividade do programa",
  ],
};

export function SolutionDiagram({
  kind,
  title,
  intro,
  steps,
}: {
  kind: DiagramKind;
  title: string;
  intro: string;
  steps: { title: string; body: string }[];
}) {
  const locale = useLocale();
  const copy = getUiCopy(locale);
  const nodes = ECOSYSTEM_NODES[locale];
  const indicators = REPORTING_INDICATORS[locale];
  return (
    <section className="bg-white py-16 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#0f5f4d] dark:text-[#9bd9b3]">
          {copy.conceptualDiagram}
        </p>
        <h2 className="mt-3 text-3xl font-light tracking-[-0.02em] text-[#111827] dark:text-white md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-3xl text-base font-light leading-relaxed text-slate-700 dark:text-slate-300">{intro}</p>

        {kind === "ecosystem" ? (
          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            <ul className="grid gap-4 sm:grid-cols-2">
              {nodes.slice(0, 2).map((node) => (
                <li key={node.label} className="rounded-2xl border border-black/10 p-5 dark:border-slate-700">
                  <h3 className="text-lg font-medium text-[#174c43] dark:text-white">{node.label}</h3>
                  <p className="mt-2 text-sm font-light text-slate-600 dark:text-slate-300">{node.detail}</p>
                </li>
              ))}
            </ul>
            <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-[#0b1a3a] px-4 text-center text-sm font-medium text-white dark:bg-[#123268]">
              {locale === "pt-PT" ? "Tecnologia de ligação Coompass" : "Coompass connecting technology"}
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {nodes.slice(2).map((node) => (
                <li key={node.label} className="rounded-2xl border border-black/10 p-5 dark:border-slate-700">
                  <h3 className="text-lg font-medium text-[#174c43] dark:text-white">{node.label}</h3>
                  <p className="mt-2 text-sm font-light text-slate-600 dark:text-slate-300">{node.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {kind === "reporting-flow" ? (
          <div className="mt-10 space-y-8">
            <ol className="grid gap-4 md:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title} className="relative rounded-2xl bg-[#eaf8ef] p-5 dark:bg-slate-900">
                  <p className="text-sm font-medium text-[#0f5f4d] dark:text-[#9bd9b3]">{index + 1}</p>
                  <h3 className="mt-2 text-lg font-medium text-[#174c43] dark:text-white">{step.title}</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-slate-700 dark:text-slate-300">{step.body}</p>
                </li>
              ))}
            </ol>
            <div>
              <h3 className="text-xl font-medium text-[#174c43] dark:text-white">{locale === "pt-PT" ? "Indicadores suportados" : "Supported indicators"}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {indicators.map((indicator) => (
                  <li
                    key={indicator}
                    className="rounded-xl border border-black/10 px-4 py-3 text-sm font-light text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    {indicator}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        {kind !== "ecosystem" && kind !== "reporting-flow" ? (
          <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-black/10 p-5 dark:border-slate-700">
                <p className="text-sm font-medium tracking-[0.14em] text-[#0f5f4d] dark:text-[#9bd9b3]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg font-medium text-[#174c43] dark:text-white">{step.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">{step.body}</p>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
