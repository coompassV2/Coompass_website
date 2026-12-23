import type { SiteLocale } from "@/i18n/locale";
import { pickLocale } from "@/i18n/locale";

const EN = {
  heroTitle: "Social impact, made actionable.",
  heroBody:
    "Coompass is a social impact management platform. Companies use it to engage employees, run volunteering, collaborate with partners and report what was delivered. Nonprofits, universities, municipalities and foundations use the same operating structure.",
  seeCompanySolutions: "See company solutions",
  credibilityEyebrow: "Customer credibility",
  credibilityTitle: "Organizations in Coompass projects",
  credibilityBody:
    "Logos identify organizations connected to Coompass work. They are grouped by project role and do not imply a public endorsement.",
  featuredProjects: "Featured projects",
  brisaCompanies: "Grupo BRISA companies",
  storiesTitle: "Real organizations. Real impact.",
  storiesBody: "See how companies and institutions use Coompass to turn their social commitments into action.",
  viewAllStories: "View all customer stories",
  workEyebrow: "Our Work",
  workTitle: "What teams can run with Coompass",
  workBody: "Manage initiatives, engage people, collaborate with partners and report social impact from one platform.",
  workFeatures: [
    {
      title: "Centralise all Your Initiatives",
      description:
        "Bring volunteering, donations, partnerships and internal programs into one single platform with full visibility across your organisation.",
      imageAlt: "Wind turbines in a field",
    },
    {
      title: "Manage and Execute with Control",
      description:
        "Plan, launch and manage initiatives at scale, with the structure and tools your team needs to execute consistently.",
      imageAlt: "Data dashboard on a laptop screen",
    },
    {
      title: "Track and Measure Real Impact",
      description:
        "Access real-time data on participation, outcomes and performance, turning activity into measurable results.",
      imageAlt: "Solar panels and clean energy landscape",
    },
    {
      title: "Report with Clarity and Confidence",
      description:
        "Generate structured reports that make it easy to communicate impact internally and externally, without manual work.",
      imageAlt: "Nature restoration and environmental monitoring",
    },
  ],
  explorePrefix: "Explore",
  exploreManagement: "social impact management",
  exploreVolunteering: "corporate volunteering",
  exploreReporting: "social impact measurement and reporting",
  impactEyebrow: "Our Impact",
  impactTitle: "From participation to reporting",
  impactHandsAlt: "Hands reaching connection",
  stats: [
    {
      value: "Engage",
      title: "Employee and volunteer participation",
      description: "Give people a clear way to join initiatives and keep participation records in one place.",
    },
    {
      value: "Partner",
      title: "Nonprofit and community collaboration",
      description: "Coordinate with social organizations and keep partnership activity visible to the teams involved.",
    },
    {
      value: "Report",
      title: "Structured impact records",
      description: "Turn initiatives, participation and partner activity into reports teams can share internally.",
    },
  ],
  whyTitle: "Why choose Coompass",
  whyBody:
    "Companies lead most rollouts. Nonprofits, universities, municipalities and foundations use Coompass to coordinate programs, partners and reporting with the same operating structure.",
  whyCards: [
    {
      title: "We hear you",
      description:
        "We listen closely to your company’s goals, challenges and internal processes before shaping the right impact infrastructure.",
    },
    {
      title: "We co-create",
      description:
        "We build with your team, adapting Coompass to the way your organisation wants to manage, measure and scale impact.",
    },
    {
      title: "We grow with you",
      description:
        "From first rollout to long-term expansion, Coompass supports your impact operations as your needs evolve.",
    },
  ],
  operationsTitle: "Good intentions aren't enough anymore. Impact happens when you have the infrastructure to execute.",
  centralize: "Centralize",
  automate: "Automate",
  report: "Report",
  faqEyebrow: "FAQ",
  faqTitle: "Frequently asked questions",
  faqs: [
    {
      question: "What is Coompass?",
      answer:
        "Coompass is a social impact management platform. It helps organizations plan initiatives, engage employees and volunteers, collaborate with partners, and report participation and activity in one place.",
    },
    {
      question: "What can companies do with Coompass?",
      answer:
        "Companies use Coompass to run volunteering and employee engagement, coordinate nonprofit partners, and keep structured records for internal reporting.",
    },
    {
      question: "Does Coompass offer customised solutions?",
      answer:
        "Yes. Coompass is designed to adapt to each organisation. We work closely with companies to shape solutions that match their structure, goals and internal processes.",
    },
    {
      question: "Is Coompass only for large enterprises?",
      answer:
        "No. While Coompass is built with enterprise needs in mind, it can be adapted to organisations of different sizes looking to structure and scale their impact operations.",
    },
    {
      question: "Is Coompass only for companies?",
      answer:
        "No. Companies are the primary commercial focus. Nonprofits, universities, municipalities and foundations can also use Coompass to coordinate programs, partners and reporting.",
    },
  ],
};

const PT = {
  heroTitle: "Impacto social, com capacidade de execução.",
  heroBody:
    "A Coompass é uma plataforma de gestão de impacto social. As empresas usam-na para envolver colaboradores, gerir voluntariado, colaborar com parceiros e reportar o que foi realizado. Organizações sociais, universidades, municípios e fundações usam a mesma estrutura operacional.",
  seeCompanySolutions: "Ver soluções para empresas",
  credibilityEyebrow: "Credibilidade junto de clientes",
  credibilityTitle: "Organizações em projetos Coompass",
  credibilityBody:
    "Os logótipos identificam organizações ligadas ao trabalho da Coompass. Estão agrupados por papel no projeto e não implicam um apoio público.",
  featuredProjects: "Projetos em destaque",
  brisaCompanies: "Empresas do Grupo BRISA",
  storiesTitle: "Organizações reais. Impacto real.",
  storiesBody: "Veja como empresas e instituições usam a Coompass para transformar compromissos sociais em ação.",
  viewAllStories: "Ver todos os casos de sucesso",
  workEyebrow: "O nosso trabalho",
  workTitle: "O que as equipas podem gerir com a Coompass",
  workBody: "Gira iniciativas, envolva pessoas, colabore com parceiros e reporte impacto social a partir de uma plataforma.",
  workFeatures: [
    {
      title: "Centralize todas as iniciativas",
      description:
        "Reúna voluntariado, donativos, parcerias e programas internos numa única plataforma, com visibilidade em toda a organização.",
      imageAlt: "Turbinas eólicas num campo",
    },
    {
      title: "Gira e execute com controlo",
      description:
        "Planeie, lance e gira iniciativas à escala, com a estrutura e as ferramentas de que a equipa precisa para executar com consistência.",
      imageAlt: "Dashboard de dados no ecrã de um portátil",
    },
    {
      title: "Acompanhe e meça impacto real",
      description:
        "Aceda a dados de participação, resultados e desempenho, transformando atividade em resultados mensuráveis.",
      imageAlt: "Painéis solares e paisagem de energia limpa",
    },
    {
      title: "Reporte com clareza e confiança",
      description:
        "Gere relatórios estruturados que facilitam a comunicação de impacto interna e externa, sem trabalho manual.",
      imageAlt: "Restauro da natureza e monitorização ambiental",
    },
  ],
  explorePrefix: "Explore",
  exploreManagement: "a gestão de impacto social",
  exploreVolunteering: "o voluntariado empresarial",
  exploreReporting: "a medição e o reporting de impacto social",
  impactEyebrow: "O nosso impacto",
  impactTitle: "Da participação ao reporting",
  impactHandsAlt: "Mãos a estabelecer ligação",
  stats: [
    {
      value: "Envolver",
      title: "Participação de colaboradores e voluntários",
      description: "Dê às pessoas uma forma clara de aderir a iniciativas e manter registos de participação num só sítio.",
    },
    {
      value: "Parceiros",
      title: "Colaboração com organizações sociais e a comunidade",
      description: "Coordene com organizações sociais e mantenha a atividade de parceria visível para as equipas envolvidas.",
    },
    {
      value: "Reportar",
      title: "Registos estruturados de impacto",
      description: "Transforme iniciativas, participação e atividade de parceiros em relatórios que as equipas podem partilhar internamente.",
    },
  ],
  whyTitle: "Porquê escolher a Coompass",
  whyBody:
    "As empresas lideram a maior parte das implementações. Organizações sociais, universidades, municípios e fundações usam a Coompass para coordenar programas, parceiros e reporting com a mesma estrutura operacional.",
  whyCards: [
    {
      title: "Ouvimos a sua organização",
      description:
        "Ouvimos com atenção os objetivos, desafios e processos internos da empresa antes de definir a infraestrutura de impacto adequada.",
    },
    {
      title: "Cocriamos",
      description:
        "Construímos com a sua equipa, adaptando a Coompass à forma como a organização quer gerir, medir e escalar o impacto.",
    },
    {
      title: "Crescemos consigo",
      description:
        "Da primeira implementação à expansão a longo prazo, a Coompass apoia as operações de impacto à medida que as necessidades evoluem.",
    },
  ],
  operationsTitle: "As boas intenções já não bastam. O impacto acontece quando existe infraestrutura para executar.",
  centralize: "Centralizar",
  automate: "Automatizar",
  report: "Reportar",
  faqEyebrow: "FAQ",
  faqTitle: "Perguntas frequentes",
  faqs: [
    {
      question: "O que é a Coompass?",
      answer:
        "A Coompass é uma plataforma de gestão de impacto social. Ajuda as organizações a planear iniciativas, envolver colaboradores e voluntários, colaborar com parceiros e reportar participação e atividade num só sítio.",
    },
    {
      question: "O que podem as empresas fazer com a Coompass?",
      answer:
        "As empresas usam a Coompass para gerir voluntariado e envolvimento dos colaboradores, coordenar organizações sociais parceiras e manter registos estruturados para reporting interno.",
    },
    {
      question: "A Coompass oferece soluções à medida?",
      answer:
        "Sim. A Coompass foi concebida para se adaptar a cada organização. Trabalhamos de perto com as empresas para definir soluções alinhadas com a sua estrutura, objetivos e processos internos.",
    },
    {
      question: "A Coompass destina-se apenas a grandes empresas?",
      answer:
        "Não. Embora a Coompass tenha sido pensada com necessidades empresariais em mente, pode adaptar-se a organizações de diferentes dimensões que queiram estruturar e escalar as suas operações de impacto.",
    },
    {
      question: "A Coompass destina-se apenas a empresas?",
      answer:
        "Não. As empresas são o foco comercial principal. Organizações sociais, universidades, municípios e fundações também podem usar a Coompass para coordenar programas, parceiros e reporting.",
    },
  ],
};

export function getHomeCopy(locale: SiteLocale) {
  return pickLocale(locale, EN, PT);
}
