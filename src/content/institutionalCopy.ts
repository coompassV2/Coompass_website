import type { SiteLocale } from "@/i18n/locale";
import { pickLocale } from "@/i18n/locale";

export type PricingPlanCopy = {
  name: string;
  price: string;
  billing: string;
  description: string;
  cta: "Get Started" | "Subscribe" | "Request";
  features: string[];
};

export type PricingSegmentId = "companies" | "nonprofits" | "volunteers";

const ABOUT_EN = {
  eyebrow: "About Coompass",
  title: "We are building the missing infrastructure for social impact management.",
  body: "Coompass helps companies and partner organizations move from intention to execution, with the structure and visibility needed to run volunteering, engagement and reporting.",
  heroAlt: "Professional working at laptop",
  visionEyebrow: "Our Vision",
  visionTitle: "A future where social impact is easier to manage for every organization.",
  visionBody:
    "We help organizations reduce complexity, simplify daily operations, and manage social impact with clearer records and follow-through.",
  whyTitle: "Why we built Coompass",
  whyParagraphs: [
    "Coompass started from a simple frustration: too many good ideas for social impact never become real action.",
    "Companies want to help, employees want to contribute, and nonprofits need support. But between intention and impact, there is often too much friction and slow decision making progress.",
    "We built Coompass to make that connection easier.",
    "A platform where companies can manage their entire sustainability and social impact chain in one place. From employee engagement and nonprofit partnerships to impact tracking and reporting, Coompass makes it easier for organisations to connect with the social economy and turn plans into action.",
    "For us, social responsibility should not feel like an isolated campaign or a yearly report. It should be something practical, human, and part of the way organisations work.",
  ],
  foundersAlt: "Notebook sketch of the Coompass social impact overview dashboard",
  goingTitle: "Where we are going",
  goingParagraphs: [
    "We believe impact will become a core operational layer inside every company. Our mission is to offer a simple tool and reliable support that help teams understand their impact, set meaningful goals, and report outcomes with confidence. We focus on creating a smoother, clearer path to sustainability one that works for everyday operations.",
    "Coompass aims to become the standard infrastructure that organisations use to manage and scale their impact globally.",
  ],
  roadAlt: "Road through forest",
  ctaTitle: "Let’s build your impact infrastructure",
  ctaBody: "Speak with our team about structuring and scaling your company’s impact operations.",
};

const ABOUT_PT = {
  eyebrow: "Sobre a Coompass",
  title: "Estamos a construir a infraestrutura em falta para a gestão de impacto social.",
  body: "A Coompass ajuda empresas e organizações parceiras a passar da intenção à execução, com a estrutura e a visibilidade necessárias para gerir voluntariado, envolvimento e reporting.",
  heroAlt: "Profissional a trabalhar num portátil",
  visionEyebrow: "A nossa visão",
  visionTitle: "Um futuro em que o impacto social seja mais fácil de gerir para todas as organizações.",
  visionBody:
    "Ajudamos as organizações a reduzir a complexidade, simplificar as operações do dia a dia e gerir o impacto social com registos mais claros e melhor acompanhamento.",
  whyTitle: "Porque criámos a Coompass",
  whyParagraphs: [
    "A Coompass nasceu de uma frustração simples: demasiadas boas ideias de impacto social nunca chegam a tornar-se ação real.",
    "As empresas querem ajudar, os colaboradores querem contribuir e as organizações sociais precisam de apoio. Entre a intenção e o impacto, há muitas vezes demasiada fricção e decisões lentas.",
    "Criámos a Coompass para tornar essa ligação mais fácil.",
    "Uma plataforma onde as empresas podem gerir a cadeia de sustentabilidade e impacto social num só sítio. Do envolvimento dos colaboradores e das parcerias com organizações sociais ao acompanhamento e reporting de impacto, a Coompass facilita a ligação à economia social e a passagem dos planos à ação.",
    "Para nós, a responsabilidade social não deve parecer uma campanha isolada ou um relatório anual. Deve ser algo prático, humano e parte da forma como as organizações trabalham.",
  ],
  foundersAlt: "Esboço em caderno do dashboard de visão geral de impacto social da Coompass",
  goingTitle: "Para onde vamos",
  goingParagraphs: [
    "Acreditamos que o impacto se tornará uma camada operacional central em cada empresa. A nossa missão é oferecer uma ferramenta simples e um apoio fiável que ajudem as equipas a compreender o seu impacto, definir objetivos com significado e reportar resultados com confiança. Focamo-nos em criar um caminho mais claro para a sustentabilidade, que funcione nas operações do dia a dia.",
    "A Coompass pretende tornar-se a infraestrutura de referência que as organizações usam para gerir e escalar o seu impacto a nível global.",
  ],
  roadAlt: "Estrada através da floresta",
  ctaTitle: "Vamos construir a infraestrutura de impacto da sua organização",
  ctaBody: "Fale com a nossa equipa sobre a estruturação e o crescimento das operações de impacto da sua empresa.",
};

const PRICING_EN = {
  title: "Plans for companies and partner organizations",
  body: "Company rollouts start with a conversation. Nonprofit and individual plans remain available.",
  companies: "Companies",
  nonprofits: "Nonprofits",
  individuals: "Individuals",
  moneyBack: "14-day money-back guarantee.",
  segments: {
    volunteers: {
      plans: [
        {
          name: "Basic",
          price: "0€",
          billing: "Free",
          description: "Access volunteer opportunities and get involved in social impact.",
          cta: "Get Started" as const,
          features: ["Browse volunteer opportunities", "Apply to missions"],
        },
        {
          name: "Coompass Member",
          price: "5,99€",
          billing: "/month",
          description: "Unlock your full impact journey.",
          cta: "Subscribe" as const,
          features: [
            "Engagement tracking",
            "Activity history",
            "Impact certificate",
            "Vote on causes",
            "Donations",
            "Access to international volunteering",
          ],
        },
      ],
    },
    nonprofits: {
      plans: [
        {
          name: "Basic",
          price: "0€",
          billing: "Free",
          description: "Start sharing opportunities and engaging volunteers.",
          cta: "Get Started" as const,
          features: ["Post volunteer opportunities", "Engage with volunteers"],
        },
        {
          name: "Pro Plan",
          price: "29,99€",
          billing: "/month",
          description: "Manage and showcase your organization's impact.",
          cta: "Subscribe" as const,
          features: ["Impact tracking", "Volunteer management", "AI-powered impact tools", "Impact reports"],
        },
      ],
    },
    companies: {
      plans: [
        {
          name: "Basic",
          price: "Starting at 250€",
          billing: "/month",
          description: "Engage employees and track your company's social impact.",
          cta: "Request" as const,
          features: [
            "Employee engagement stats",
            "Company impact reports",
            "Activity log",
            "Nonprofit partnerships",
            "Access to nonprofit community",
          ],
        },
        {
          name: "Custom Solution",
          price: "Custom",
          billing: "",
          description: "Fully tailored solution for large organizations.",
          cta: "Request" as const,
          features: ["Everything in Basic", "Custom integrations", "Advanced reporting", "Dedicated onboarding & support"],
        },
      ],
    },
  },
};

const PRICING_PT = {
  title: "Planos para empresas e organizações parceiras",
  body: "As implementações empresariais começam com uma conversa. Os planos para organizações sociais e particulares continuam disponíveis.",
  companies: "Empresas",
  nonprofits: "Organizações sociais",
  individuals: "Particulares",
  moneyBack: "Garantia de reembolso de 14 dias.",
  segments: {
    volunteers: {
      plans: [
        {
          name: "Básico",
          price: "0€",
          billing: "Gratuito",
          description: "Aceda a oportunidades de voluntariado e participe no impacto social.",
          cta: "Get Started" as const,
          features: ["Consultar oportunidades de voluntariado", "Candidatar-se a missões"],
        },
        {
          name: "Membro Coompass",
          price: "5,99€",
          billing: "/mês",
          description: "Desbloqueie o percurso completo de impacto.",
          cta: "Subscribe" as const,
          features: [
            "Acompanhamento do envolvimento",
            "Histórico de atividade",
            "Certificado de impacto",
            "Votar em causas",
            "Donativos",
            "Acesso a voluntariado internacional",
          ],
        },
      ],
    },
    nonprofits: {
      plans: [
        {
          name: "Básico",
          price: "0€",
          billing: "Gratuito",
          description: "Comece a partilhar oportunidades e a envolver voluntários.",
          cta: "Get Started" as const,
          features: ["Publicar oportunidades de voluntariado", "Envolver voluntários"],
        },
        {
          name: "Plano Pro",
          price: "29,99€",
          billing: "/mês",
          description: "Gira e apresente o impacto da sua organização.",
          cta: "Subscribe" as const,
          features: [
            "Acompanhamento de impacto",
            "Gestão de voluntariado",
            "Ferramentas de impacto com IA",
            "Relatórios de impacto",
          ],
        },
      ],
    },
    companies: {
      plans: [
        {
          name: "Básico",
          price: "A partir de 250€",
          billing: "/mês",
          description: "Envolva colaboradores e acompanhe o impacto social da empresa.",
          cta: "Request" as const,
          features: [
            "Estatísticas de envolvimento dos colaboradores",
            "Relatórios de impacto da empresa",
            "Registo de atividade",
            "Parcerias com organizações sociais",
            "Acesso à comunidade de organizações sociais",
          ],
        },
        {
          name: "Solução à medida",
          price: "À medida",
          billing: "",
          description: "Solução totalmente adaptada a organizações de maior dimensão.",
          cta: "Request" as const,
          features: [
            "Tudo o que está no plano Básico",
            "Integrações à medida",
            "Reporting avançado",
            "Integração e apoio dedicados",
          ],
        },
      ],
    },
  },
};

const SERVICES_EN = {
  eyebrow: "Social impact management platform",
  title: "Everything you need to manage social impact.",
  body: "Bring people, initiatives, partners and impact information together in one platform.",
  exploreSolutions: "Explore our solutions",
  visualCaption: "How the platform capabilities connect",
  visualFlow: ["People", "Initiatives", "Partners", "Reporting"],
  visualNote: "Illustrative view of verified Coompass capabilities. This is not a product screenshot.",
  heroCapabilities: [
    { title: "Corporate volunteering", body: "Plan missions and keep participation records." },
    { title: "Employee engagement", body: "See who takes part and how programmes develop." },
    { title: "Nonprofit partnerships", body: "Coordinate collaboration with social organisations." },
    { title: "Volunteer participation", body: "Follow applications, attendance and hours." },
    { title: "Programme coordination", body: "Keep initiatives, people and partners in one place." },
    { title: "Impact reporting", body: "Turn recorded activity into structured reports." },
  ],
  builtFor: "Built for the full impact chain",
  builtForBody: "Companies remain the primary commercial audience. The same platform also supports the organisations and institutions around each programme.",
  viewAudience: "View audience page",
  viewSolution: "View solution page",
  orgs: [
    {
      title: "Companies",
      description:
        "Engage employees, coordinate volunteering and nonprofit partners, and keep company impact records in one place.",
      imageAlt: "Corporate buildings representing company impact programmes",
      href: "/personas/companies",
    },
    {
      title: "Nonprofits and Social Organizations",
      description:
        "Share opportunities, coordinate volunteers and keep clearer records of missions, participation and programme activity.",
      imageAlt: "Nonprofit community volunteering operations",
      href: "/personas/nonprofits",
    },
    {
      title: "Universities and Schools",
      description: "Coordinate student and institutional social initiatives, participation and reporting.",
      imageAlt: "Students collaborating on a university campus",
      href: "/personas/universities-schools",
    },
    {
      title: "Municipalities and Institutions",
      description: "Coordinate local partners and follow community initiatives across a territory.",
      imageAlt: "Institution-led local community program support",
      href: "/personas/municipalities",
    },
    {
      title: "Investors and Stakeholders",
      description: "Give leadership and stakeholders a clearer view of programmes, participation and reported impact.",
      imageAlt: "Impact monitoring and programme visibility",
      href: "/personas/investors-stakeholders",
    },
  ],
  clarityTitle: "Your impact, managed with clarity",
  clarityBody:
    "Coompass helps organisations centralise initiatives, mobilise people, coordinate partners and keep structured records for reporting.",
  illustrativeLabel: "Illustrative example",
  movementsTitle: "Programme activity in one record",
  movementsBody: "Initiatives, missions, participation and partner updates can be followed as structured programme activity.",
  recentActivity: "Programme activity",
  recentItems: [
    "Volunteering mission created",
    "Employee participation recorded",
    "Nonprofit partnership updated",
    "Impact report prepared",
  ],
  supportTitle: "Implementation starts with a conversation",
  supportBody:
    "Company rollouts begin with a conversation about programme structure, people, partners and reporting needs. Dedicated onboarding and support can be agreed for a custom solution.",
  supportAlt: "People collaborating and supporting each other",
  workflowsTitle: "Clearer programme steps",
  workflowsBody: "Keep registrations, participation, partner coordination and reporting steps visible to the teams involved.",
  workflowItems: ["Mission published", "Participation recorded", "Partner coordination updated", "Report prepared"],
  informedTitle: "Follow activity without rebuilding the record",
  informedBody:
    "Use the same programme records to see participation, volunteering hours and partnership updates when reporting is needed.",
  activityRecords: "Activity records",
  notificationItems: [
    "Volunteer application received",
    "Volunteering hours recorded",
    "Partnership update logged",
    "Participation figures ready for reporting",
  ],
  reportingTitle: "Reporting built from recorded activity",
  reportingBody:
    "Missions, participation, partnerships and volunteering hours become structured information for internal updates and company impact reports. Coompass does not certify regulatory compliance.",
  reportingItems: ["Participation records", "Partnership activity", "Volunteer engagement", "Company impact reports"],
  toolsTitle: "Works with the teams and partners already involved",
  toolsBody:
    "Keep programme work aligned with internal teams, nonprofit partners and reporting needs. Custom integrations are discussed case by case.",
  toolLabels: ["Teams", "Partners", "Missions", "People", "Hours", "Reports"],
  commercialTitle: "Commercial solutions",
  commercialBody:
    "Each solution page explains a distinct buyer need. Audience pages remain available for companies, nonprofits, education, institutions and stakeholders.",
  commercialLinks: [
    {
      href: "/solutions/corporate-volunteering",
      label: "Corporate Volunteering",
      body: "Missions, participation records and partner coordination.",
    },
    {
      href: "/solutions/social-impact-management",
      label: "Social Impact Management",
      body: "Initiatives, people, partners and programme records in one place.",
    },
    {
      href: "/solutions/social-impact-reporting",
      label: "Social Impact Measurement and Reporting",
      body: "Participation, hours, beneficiaries, causes and structured reports.",
    },
    {
      href: "/solutions/nonprofit-partnerships",
      label: "Nonprofit Partnerships",
      body: "Find, request and coordinate collaboration with nonprofit partners.",
    },
    {
      href: "/solutions/volunteer-management",
      label: "Volunteer Management",
      body: "Missions, applications, participation and volunteering hours.",
    },
  ],
  whyTitle: "Why it matters",
  whyParagraphs: [
    "Social impact can no longer be managed as a side process. Organizations are increasingly expected to show what they do, how they do it, who benefits, and what outcomes they create.",
    "Coompass helps bring structure to that responsibility, so impact becomes easier to manage, easier to record and easier to communicate.",
  ],
  pills: [
    "More structure",
    "Less administrative friction",
    "Better organised information",
    "Stronger reporting processes",
    "Clearer stakeholder visibility",
  ],
  evidenceTitle: "Programmes already using Coompass",
  evidenceBody:
    "These published stories describe programme activity reported through the platform. They are not presented as results delivered by Coompass alone.",
  storiesCta: "View all customer stories",
  ctaTitle: "Social impact, made actionable.",
  ctaBody: "Talk with our team about your programme requirements, partners and reporting needs.",
};

const SERVICES_PT = {
  eyebrow: "Plataforma de gestão de impacto social",
  title: "Tudo o que precisa para gerir o impacto social.",
  body: "Reúna pessoas, iniciativas, parceiros e informação de impacto numa única plataforma.",
  exploreSolutions: "Explorar as nossas soluções",
  visualCaption: "Como as capacidades da plataforma se ligam",
  visualFlow: ["Pessoas", "Iniciativas", "Parceiros", "Reporting"],
  visualNote: "Vista ilustrativa de capacidades verificadas da Coompass. Não é uma captura do produto.",
  heroCapabilities: [
    { title: "Voluntariado empresarial", body: "Planeie missões e mantenha registos de participação." },
    { title: "Envolvimento dos colaboradores", body: "Veja quem participa e como os programas evoluem." },
    { title: "Parcerias sociais", body: "Coordene a colaboração com organizações sociais." },
    { title: "Participação de voluntários", body: "Acompanhe candidaturas, presenças e horas." },
    { title: "Coordenação de programas", body: "Mantenha iniciativas, pessoas e parceiros no mesmo sítio." },
    { title: "Reporting de impacto", body: "Transforme a atividade registada em relatórios estruturados." },
  ],
  builtFor: "Pensada para toda a cadeia de impacto",
  builtForBody:
    "As empresas continuam a ser o principal público comercial. A mesma plataforma apoia também as organizações e instituições em torno de cada programa.",
  viewAudience: "Ver página do público",
  viewSolution: "Ver página da solução",
  orgs: [
    {
      title: "Empresas",
      description:
        "Envolva colaboradores, coordene voluntariado e parceiros sociais, e mantenha os registos de impacto da empresa num só sítio.",
      imageAlt: "Edifícios empresariais que representam programas de impacto de empresas",
      href: "/personas/companies",
    },
    {
      title: "Organizações sociais",
      description:
        "Partilhe oportunidades, coordene voluntários e mantenha registos mais claros de missões, participação e atividade do programa.",
      imageAlt: "Operações de voluntariado comunitário de uma organização social",
      href: "/personas/nonprofits",
    },
    {
      title: "Universidades e escolas",
      description: "Coordene iniciativas sociais de estudantes e da instituição, participação e reporting.",
      imageAlt: "Estudantes a colaborar num campus universitário",
      href: "/personas/universities-schools",
    },
    {
      title: "Municípios e instituições",
      description: "Coordene parceiros locais e acompanhe iniciativas comunitárias no território.",
      imageAlt: "Apoio a um programa comunitário local liderado por uma instituição",
      href: "/personas/municipalities",
    },
    {
      title: "Investidores e parceiros",
      description: "Dê à liderança e aos stakeholders uma visão mais clara dos programas, da participação e do impacto reportado.",
      imageAlt: "Acompanhamento de impacto e visibilidade de programas",
      href: "/personas/investors-stakeholders",
    },
  ],
  clarityTitle: "O seu impacto, gerido com clareza",
  clarityBody:
    "A Coompass ajuda as organizações a centralizar iniciativas, mobilizar pessoas, coordenar parceiros e manter registos estruturados para reporting.",
  illustrativeLabel: "Exemplo ilustrativo",
  movementsTitle: "Atividade do programa num só registo",
  movementsBody: "Iniciativas, missões, participação e atualizações de parceiros podem ser acompanhadas como atividade estruturada do programa.",
  recentActivity: "Atividade do programa",
  recentItems: [
    "Missão de voluntariado criada",
    "Participação de colaboradores registada",
    "Parceria com organização social atualizada",
    "Relatório de impacto preparado",
  ],
  supportTitle: "A implementação começa com uma conversa",
  supportBody:
    "As implementações empresariais começam com uma conversa sobre a estrutura do programa, as pessoas, os parceiros e as necessidades de reporting. A integração e o apoio dedicados podem ser acordados numa solução à medida.",
  supportAlt: "Pessoas a colaborar e a apoiar-se mutuamente",
  workflowsTitle: "Passos de programa mais claros",
  workflowsBody: "Mantenha visíveis, para as equipas envolvidas, os passos de inscrição, participação, coordenação de parceiros e reporting.",
  workflowItems: ["Missão publicada", "Participação registada", "Coordenação de parceiros atualizada", "Relatório preparado"],
  informedTitle: "Acompanhe a atividade sem reconstruir o registo",
  informedBody:
    "Use os mesmos registos do programa para ver participação, horas de voluntariado e atualizações de parcerias quando o reporting for necessário.",
  activityRecords: "Registos de atividade",
  notificationItems: [
    "Candidatura de voluntário recebida",
    "Horas de voluntariado registadas",
    "Atualização de parceria registada",
    "Valores de participação prontos para reporting",
  ],
  reportingTitle: "Reporting a partir da atividade registada",
  reportingBody:
    "Missões, participação, parcerias e horas de voluntariado tornam-se informação estruturada para atualizações internas e relatórios de impacto da empresa. A Coompass não certifica conformidade regulamentar.",
  reportingItems: ["Registos de participação", "Atividade de parcerias", "Envolvimento de voluntários", "Relatórios de impacto da empresa"],
  toolsTitle: "Funciona com as equipas e os parceiros já envolvidos",
  toolsBody:
    "Mantenha o trabalho do programa alinhado com as equipas internas, os parceiros sociais e as necessidades de reporting. As integrações à medida são discutidas caso a caso.",
  toolLabels: ["Equipas", "Parceiros", "Missões", "Pessoas", "Horas", "Relatórios"],
  commercialTitle: "Soluções comerciais",
  commercialBody:
    "Cada página de solução explica uma necessidade de compra distinta. As páginas por público continuam disponíveis para empresas, organizações sociais, educação, instituições e stakeholders.",
  commercialLinks: [
    {
      href: "/solutions/corporate-volunteering",
      label: "Voluntariado empresarial",
      body: "Missões, registos de participação e coordenação de parceiros.",
    },
    {
      href: "/solutions/social-impact-management",
      label: "Gestão de impacto social",
      body: "Iniciativas, pessoas, parceiros e registos de programa no mesmo sítio.",
    },
    {
      href: "/solutions/social-impact-reporting",
      label: "Medição e reporting de impacto social",
      body: "Participação, horas, beneficiários, causas e relatórios estruturados.",
    },
    {
      href: "/solutions/nonprofit-partnerships",
      label: "Parcerias sociais",
      body: "Encontrar, pedir e coordenar colaboração com organizações sociais.",
    },
    {
      href: "/solutions/volunteer-management",
      label: "Gestão de voluntariado",
      body: "Missões, candidaturas, participação e horas de voluntariado.",
    },
  ],
  whyTitle: "Porque é importante",
  whyParagraphs: [
    "O impacto social já não pode ser gerido como um processo secundário. Espera-se cada vez mais que as organizações mostrem o que fazem, como o fazem, quem beneficia e que resultados criam.",
    "A Coompass ajuda a trazer estrutura a essa responsabilidade, para que o impacto seja mais fácil de gerir, registar e comunicar.",
  ],
  pills: [
    "Mais estrutura",
    "Menos fricção administrativa",
    "Informação mais organizada",
    "Processos de reporting mais sólidos",
    "Visibilidade mais clara para stakeholders",
  ],
  evidenceTitle: "Programas que já usam a Coompass",
  evidenceBody:
    "Estes casos publicados descrevem a atividade dos programas reportada através da plataforma. Não são apresentados como resultados entregues apenas pela Coompass.",
  storiesCta: "Ver todos os casos de sucesso",
  ctaTitle: "Impacto social, com capacidade de execução.",
  ctaBody: "Fale com a nossa equipa sobre os requisitos do seu programa, os parceiros e as necessidades de reporting.",
};

const STORIES_EN = {
  eyebrow: "Customer stories",
  title: "Real organizations. Real impact.",
  body: "See how companies and institutions use Coompass to turn their social commitments into action.",
  companySolutions: "See company solutions",
  corporateVolunteering: "Corporate volunteering",
  volunteerManagement: "Volunteer management",
  nonprofitPartnerships: "Nonprofit partnerships",
};

const STORIES_PT = {
  eyebrow: "Casos de sucesso",
  title: "Organizações reais. Impacto real.",
  body: "Veja como empresas e instituições usam a Coompass para transformar compromissos sociais em ação.",
  companySolutions: "Ver soluções para empresas",
  corporateVolunteering: "Voluntariado empresarial",
  volunteerManagement: "Gestão de voluntariado",
  nonprofitPartnerships: "Parcerias sociais",
};

const BLOG_EN = {
  eyebrow: "Blog",
  title: "Insights on social impact management",
  body: "Articles on corporate volunteering, ESG, nonprofit partnerships and the Coompass archive.",
  all: "All",
  search: "Search articles",
  empty: "No articles match this filter.",
  minRead: "min read",
  languageLabel: "English",
  originalHeading: "Latest articles",
  archiveHeading: "Archive",
  archiveBody: "",
  categories: {
    "corporate-volunteering": "Corporate Volunteering & Employee Engagement",
    "social-impact-esg": "Social Impact & ESG",
    "nonprofits-partnerships": "Nonprofits & Partnerships",
    "technology-impact": "Technology & Impact Management",
    "coompass-news": "Coompass News",
  },
};

const BLOG_PT = {
  eyebrow: "Blog",
  title: "Perspetivas sobre gestão de impacto social",
  body: "Artigos originais em português sobre voluntariado empresarial e gestão de impacto social. O arquivo histórico permanece em inglês e está identificado em separado.",
  all: "Todos",
  search: "Pesquisar artigos",
  empty: "Nenhum artigo corresponde a este filtro.",
  minRead: "min de leitura",
  languageLabel: "Inglês",
  originalHeading: "Artigos em português",
  archiveHeading: "Arquivo em inglês",
  archiveBody: "Os artigos históricos da Coompass permanecem no idioma original de publicação.",
  categories: {
    "corporate-volunteering": "Voluntariado empresarial e envolvimento dos colaboradores",
    "social-impact-esg": "Impacto social e ESG",
    "nonprofits-partnerships": "Organizações sociais e parcerias",
    "technology-impact": "Tecnologia e gestão de impacto",
    "coompass-news": "Notícias Coompass",
  },
};

export function getAboutCopy(locale: SiteLocale) {
  return pickLocale(locale, ABOUT_EN, ABOUT_PT);
}

export function getPricingCopy(locale: SiteLocale) {
  return pickLocale(locale, PRICING_EN, PRICING_PT);
}

export function getServicesCopy(locale: SiteLocale) {
  return pickLocale(locale, SERVICES_EN, SERVICES_PT);
}

export function getStoriesCopy(locale: SiteLocale) {
  return pickLocale(locale, STORIES_EN, STORIES_PT);
}

export function getBlogCopy(locale: SiteLocale) {
  return pickLocale(locale, BLOG_EN, BLOG_PT);
}
