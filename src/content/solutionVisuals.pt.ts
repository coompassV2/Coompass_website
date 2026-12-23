import type { SolutionVisual } from "@/content/solutionVisuals";

const APPROVED_LOCAL = "Approved Coompass website asset, reused locally";

export const SOLUTION_VISUALS_PT: Record<string, SolutionVisual> = {
  "corporate-volunteering": {
    heroImage: {
      src: "/images/marketing/v2/solutions/corporate-volunteering-hero.webp",
      alt: "Pessoas a organizar roupa e bens doados em conjunto num espaço comunitário",
      width: 1400,
      height: 933,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/volunteer-editorial.webp",
      alt: "Um grupo de voluntários reunido junto a uma carrinha durante uma atividade comunitária",
      width: 1200,
      height: 869,
      source: "/for-volunteers-hero.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/pt/casos-de-sucesso/brisa", label: "Ler o caso BRISA" },
    processTitle: "Do compromisso à participação",
    processIntro:
      "Um programa de voluntariado empresarial torna-se mais fácil de gerir quando as oportunidades, as pessoas e a atividade dos parceiros permanecem numa sequência operacional.",
    process: [
      { title: "Publicar oportunidades", body: "Abrir missões que os colaboradores possam encontrar e a que possam aderir." },
      { title: "Envolver colaboradores", body: "Dar às pessoas uma forma clara de registar a participação." },
      { title: "Coordenar parceiros", body: "Manter a colaboração com organizações sociais visível para a equipa do programa." },
      { title: "Acompanhar a atividade", body: "Rever participação, causas e parcerias a partir de registos partilhados." },
    ],
    diagram: "corporate-process",
    diagramTitle: "Como avança um programa de voluntariado empresarial",
    diagramIntro: "A sequência abaixo é uma visão operacional do trabalho. Não é uma captura do produto.",
  },
  "social-impact-management": {
    heroImage: {
      src: "/images/marketing/v2/solutions/social-impact-management-hero.webp",
      alt: "Dois colegas a discutir trabalho com portáteis numa sala de reuniões luminosa",
      width: 1200,
      height: 800,
      source: "/images/marketing/v1/what-we-do-execute.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/management-editorial.webp",
      alt: "Voluntários da comunidade a preparar doações em conjunto à volta de uma mesa de trabalho",
      width: 1200,
      height: 800,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/pt/precos", label: "Ver preços" },
    processTitle: "Uma estrutura operacional partilhada",
    processIntro:
      "A gestão de impacto social liga as organizações, as pessoas e os programas envolvidos na execução.",
    process: [
      { title: "Planear iniciativas", body: "Manter programas, projetos e missões numa visão operacional única." },
      { title: "Envolver pessoas", body: "Permitir que os participantes encontrem oportunidades e mantenham registos de participação." },
      { title: "Coordenar parceiros", body: "Ligar empresas, organizações sociais e instituições em torno de atividade partilhada." },
      { title: "Rever resultados", body: "Usar dashboards e relatórios estruturados para atualizações internas e externas." },
    ],
    diagram: "ecosystem",
    diagramTitle: "Pessoas, organizações e programas numa só estrutura",
    diagramIntro:
      "Este diagrama conceptual mostra relações. Não é uma arquitetura técnica nem um mapa de módulos de produto com nome.",
  },
  "social-impact-reporting": {
    heroImage: {
      src: "/images/marketing/v2/solutions/social-impact-reporting-hero.webp",
      alt: "Uma equipa a rever gráficos e notas impressas à volta de uma mesa de reunião",
      width: 1400,
      height: 788,
      source: "/images/marketing/v1/home-cta.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/reporting-editorial.webp",
      alt: "Colegas a comparar notas e gráficos de programa durante uma reunião de revisão",
      width: 1200,
      height: 675,
      source: "/images/marketing/v1/home-cta.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/pt/casos-de-sucesso/brisa", label: "Ver um exemplo de reporting" },
    processTitle: "Da ação social à evidência",
    processIntro:
      "A medição começa na atividade do programa, depois na participação e, em seguida, em indicadores estruturados que as equipas podem usar como evidência de impacto social.",
    process: [
      { title: "Iniciativas sociais", body: "Missões, parcerias e atividade do programa criam o registo de origem." },
      { title: "Participação", body: "As pessoas aderem, comparecem e, quando suportado, registam horas de voluntariado." },
      { title: "Indicadores estruturados", body: "As equipas revêm beneficiários, causas, parceiros e atividade do programa." },
      { title: "Evidência de impacto social", body: "Os relatórios estruturados apoiam revisões internas e comunicação externa." },
    ],
    diagram: "reporting-flow",
    diagramTitle: "Das iniciativas sociais à evidência de impacto social",
    diagramIntro:
      "O fluxo é conceptual. Os indicadores suportados estão listados abaixo; os números aprovados de clientes mantêm o significado publicado na secção de evidência.",
  },
  "nonprofit-partnerships": {
    heroImage: {
      src: "/images/marketing/v2/solutions/nonprofit-partnerships-hero.webp",
      alt: "Duas pessoas a trabalhar lado a lado enquanto preparam bens para a comunidade",
      width: 1293,
      height: 1050,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/partnerships-editorial.webp",
      alt: "Dois profissionais a discutir trabalho em conjunto numa mesa",
      width: 1200,
      height: 800,
      source: "/images/marketing/v1/what-we-do-execute.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: { href: "/pt/casos-de-sucesso/grace", label: "Ler o caso GRACE" },
    processTitle: "Da necessidade de colaboração à parceria",
    processIntro:
      "A sequência é informada pelo caso aprovado GRACE / Plataforma +Impacto. O matching de catálogo e a revisão humana são capacidades do programa GRACE, não uma afirmação universal para todos os clientes.",
    process: [
      { title: "Necessidades de colaboração", body: "Uma empresa ou rede define a causa, a geografia ou o tipo de ação que pretende apoiar." },
      { title: "Potenciais parceiros sociais", body: "Quando um catálogo curado faz parte do programa, as equipas podem explorar organizações relevantes." },
      { title: "Matching estruturado e revisão", body: "Na Plataforma +Impacto, a GRACE combina matching estruturado com revisão humana." },
      { title: "Proposta de parceria", body: "As empresas podem receber propostas com organizações selecionadas e oportunidades de colaboração." },
      { title: "Colaboração", body: "O trabalho confirmado pode continuar através de missões, registos de participação e reporting." },
    ],
    diagram: "partnership-flow",
    diagramTitle: "Um caminho estruturado para a colaboração",
    diagramIntro: "Esta visão de processo é conceptual e informada pelo caso GRACE. Não é uma interface de produto.",
  },
  "volunteer-management": {
    heroImage: {
      src: "/images/marketing/v2/solutions/volunteer-management-hero.webp",
      alt: "Voluntários juntos junto a uma carrinha antes de uma atividade comunitária",
      width: 1400,
      height: 1014,
      source: "/for-volunteers-hero.webp",
      license: APPROVED_LOCAL,
    },
    editorialImage: {
      src: "/images/marketing/v2/solutions/management-editorial.webp",
      alt: "Pessoas a preparar bens para a comunidade em conjunto à volta de uma mesa de trabalho",
      width: 1200,
      height: 800,
      source: "/for-nonprofits-hero.webp",
      license: APPROVED_LOCAL,
    },
    secondaryCta: {
      href: "/pt/casos-de-sucesso/cruz-vermelha-sonae-sierra",
      label: "Ler o caso Geração Futuro",
    },
    processTitle: "Coordenar o voluntariado sem listas dispersas",
    processIntro:
      "As operações de voluntariado ficam mais claras quando oportunidades, candidaturas, participação e horas seguem uma sequência.",
    process: [
      { title: "Publicar oportunidades", body: "Abrir missões que os voluntários possam encontrar." },
      { title: "Receber candidaturas", body: "Permitir que as pessoas se candidatem através do programa, e não por canais informais." },
      { title: "Coordenar a participação", body: "As equipas locais podem gerir voluntários e acompanhar quem participa." },
      { title: "Registar atividade e horas", body: "Manter a participação e as horas de voluntariado associadas à atividade do programa." },
      { title: "Acompanhar resultados", body: "Os administradores podem rever utilizadores, missões, projetos e resultados." },
    ],
    diagram: "volunteer-flow",
    diagramTitle: "Operações de voluntariado em cinco passos",
    diagramIntro: "O fluxo reflete atividades de programa verificadas. Não é uma captura do produto.",
  },
};
