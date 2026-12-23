import type { SiteLocale } from "@/i18n/locale";

type FigureCopy = {
  sixStepsTitle: string;
  sixStepsIntro: string;
  sixSteps: { n: string; title: string; body: string }[];
  ninetyTitle: string;
  ninetyIntro: string;
  ninety: { period: string; title: string; body: string }[];
  textAlternative: string;
};

const EN: FigureCopy = {
  sixStepsTitle: "Six steps to a corporate volunteering programme",
  sixStepsIntro: "A practical sequence from objectives to coordinated delivery.",
  sixSteps: [
    { n: "1", title: "Define objectives", body: "Choose two or three goals and how progress will be assessed." },
    { n: "2", title: "Set ownership", body: "Name the coordinator, approval rules, hours policy and reporting." },
    { n: "3", title: "Build partnerships", body: "Start from community needs, skills and realistic group sizes." },
    { n: "4", title: "Enable participation", body: "Make opportunities, requirements and registration easy to follow." },
    { n: "5", title: "Measure beyond hours", body: "Separate activity records from community outcomes." },
    { n: "6", title: "Coordinate with technology", body: "Keep people, partners and activity information in one place." },
  ],
  ninetyTitle: "A 90-day implementation plan",
  ninetyIntro: "Start with a manageable pilot, then review before expanding.",
  ninety: [
    { period: "Days 1-30", title: "Planning", body: "Objectives, programme owner, policies and initial partner selection." },
    { period: "Days 31-60", title: "Pilot", body: "First activities, employee communication and participation records." },
    { period: "Days 61-90", title: "Evaluation", body: "Employee feedback, partner feedback, indicator review and improvement plan." },
  ],
  textAlternative: "Text alternative",
};

const PT: FigureCopy = {
  sixStepsTitle: "Seis passos para um programa de voluntariado empresarial",
  sixStepsIntro: "Uma sequência prática, dos objetivos à coordenação das atividades.",
  sixSteps: [
    { n: "1", title: "Definir objetivos", body: "Escolher dois ou três objetivos e a forma de acompanhar a evolução." },
    { n: "2", title: "Definir responsabilidades", body: "Nomear a coordenação, as regras de aprovação, o horário e o reporting." },
    { n: "3", title: "Desenvolver parcerias", body: "Partir das necessidades da comunidade, das competências e da dimensão adequada." },
    { n: "4", title: "Facilitar a participação", body: "Tornar claras as oportunidades, as condições e a inscrição." },
    { n: "5", title: "Medir além das horas", body: "Distinguir os registos de atividade dos resultados nas comunidades." },
    { n: "6", title: "Coordenar com tecnologia", body: "Manter pessoas, parceiros e informação de atividade num só sítio." },
  ],
  ninetyTitle: "Plano de implementação: os primeiros 90 dias",
  ninetyIntro: "Começar com um projeto-piloto controlado e rever antes de expandir.",
  ninety: [
    { period: "Dias 1-30", title: "Planeamento", body: "Objetivos, responsáveis, regras e seleção inicial de parceiros." },
    { period: "Dias 31-60", title: "Projeto-piloto", body: "Primeiras atividades, comunicação interna e registo da participação." },
    { period: "Dias 61-90", title: "Avaliação", body: "Feedback, análise dos indicadores e plano de melhoria." },
  ],
  textAlternative: "Alternativa em texto",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSixSteps(copy: FigureCopy): string {
  const items = copy.sixSteps
    .map(
      (step) => `<li class="blog-step">
        <span class="blog-step-n" aria-hidden="true">${escapeHtml(step.n)}</span>
        <strong>${escapeHtml(step.title)}</strong>
        <span>${escapeHtml(step.body)}</span>
      </li>`,
    )
    .join("");
  const textItems = copy.sixSteps
    .map((step) => `<li>${escapeHtml(step.n)}. ${escapeHtml(step.title)}: ${escapeHtml(step.body)}</li>`)
    .join("");

  return `<figure class="blog-infographic" aria-labelledby="figure-six-steps-title">
    <figcaption>
      <p id="figure-six-steps-title" class="blog-infographic-title">${escapeHtml(copy.sixStepsTitle)}</p>
      <p>${escapeHtml(copy.sixStepsIntro)}</p>
    </figcaption>
    <ol class="blog-steps">${items}</ol>
    <details>
      <summary>${escapeHtml(copy.textAlternative)}</summary>
      <ol>${textItems}</ol>
    </details>
  </figure>`;
}

function renderNinetyDays(copy: FigureCopy): string {
  const items = copy.ninety
    .map(
      (phase) => `<li class="blog-phase">
        <span class="blog-phase-period">${escapeHtml(phase.period)}</span>
        <strong>${escapeHtml(phase.title)}</strong>
        <span>${escapeHtml(phase.body)}</span>
      </li>`,
    )
    .join("");
  const textItems = copy.ninety
    .map((phase) => `<li>${escapeHtml(phase.period)} — ${escapeHtml(phase.title)}: ${escapeHtml(phase.body)}</li>`)
    .join("");

  return `<figure class="blog-infographic" aria-labelledby="figure-ninety-days-title">
    <figcaption>
      <p id="figure-ninety-days-title" class="blog-infographic-title">${escapeHtml(copy.ninetyTitle)}</p>
      <p>${escapeHtml(copy.ninetyIntro)}</p>
    </figcaption>
    <ol class="blog-phases">${items}</ol>
    <details>
      <summary>${escapeHtml(copy.textAlternative)}</summary>
      <ol>${textItems}</ol>
    </details>
  </figure>`;
}

export function renderArticleFigure(id: string, locale: SiteLocale): string | null {
  const copy = locale === "pt-PT" ? PT : EN;
  if (id === "six-steps") return renderSixSteps(copy);
  if (id === "ninety-days") return renderNinetyDays(copy);
  return null;
}
