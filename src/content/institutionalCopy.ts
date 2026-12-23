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
  eyebrow: "Services",
  title: "Manage social impact with structure and visibility",
  body: "Coompass helps companies run volunteering, employee engagement, partner collaboration and impact reporting. Nonprofits, universities, municipalities and foundations can use the same platform to coordinate programs.",
  carouselAlt: "Coompass impact operations preview",
  builtFor: "Built for the full impact chain",
  readMore: "Read more",
  orgs: [
    {
      title: "Companies",
      description:
        "Manage volunteering, nonprofit partnerships, employee engagement, social impact data and sustainability reporting from one place.",
      imageAlt: "Corporate social impact coordination session",
      href: "/personas/companies",
    },
    {
      title: "Nonprofits and Social Organizations",
      description:
        "Coordinate volunteers, donations, beneficiaries, missions and community programs with less manual work and more visibility.",
      imageAlt: "Nonprofit community volunteering operations",
      href: "/personas/nonprofits",
    },
    {
      title: "Municipalities and Institutions",
      description: "Map community needs, activate partnerships and monitor local initiatives across territories.",
      imageAlt: "Institution-led local community program support",
      href: "/personas/municipalities",
    },
    {
      title: "Investors and Stakeholders",
      description:
        "Access a clearer view of social sustainability performance, ESG-related social indicators and impact evolution.",
      imageAlt: "Impact monitoring and sustainability outcomes",
      href: "/personas/investors-stakeholders",
    },
  ],
  clarityTitle: "Your impact, managed with clarity",
  clarityBody:
    "Built to help organizations centralize initiatives, mobilize people, automate workflows, and report social impact with confidence.",
  movementsTitle: "Clear impact movements",
  movementsBody: "Every initiative is easy to track, categorized clearly, and updated in real time.",
  recentActivity: "Recent Impact Activity",
  recentItems: [
    "New volunteering mission created",
    "Donation recorded",
    "Nonprofit partnership updated",
    "Impact report generated",
  ],
  supportTitle: "Support always within reach",
  supportBody:
    "Our team supports each partner throughout the entire process, from setup and implementation to ongoing improvement. We adapt the platform, workflows, and support model to your specific needs, ensuring close guidance, personalized assistance, and continuous follow-up as your impact programs evolve.",
  supportAlt: "People collaborating and supporting each other",
  workflowsTitle: "Automated workflows",
  workflowsBody: "Reduce manual steps across registrations, approvals, communications, tracking, and reporting.",
  workflowItems: ["Mission approved", "Volunteer matched", "Report ready", "Updated document"],
  informedTitle: "Stay informed without chasing updates",
  informedBody:
    "Get real-time visibility into important impact activity, from volunteer engagement to reporting milestones.",
  notifications: "Notifications",
  notificationItems: [
    "New nonprofit application received",
    "Volunteer hours submitted",
    "Partnership milestone reached",
    "ESG report data updated",
  ],
  reportingTitle: "Reporting built into every action",
  reportingBody:
    "Every mission, donation, partnership, and volunteering hour becomes structured data ready for dashboards, internal updates and broader sustainability reporting.",
  reportingItems: ["ESG social indicators", "Partnership outcomes", "Volunteer engagement", "Monthly missions"],
  toolsTitle: "Works with the tools and teams you already use",
  toolsBody: "Keep impact operations aligned with the teams, partners and reporting needs already involved in your programs.",
  toolLabels: ["Flows", "Teams", "Reports", "Partners", "Data", "Links", "Approvals", "Orgs", "Social", "Impact"],
  commercialTitle: "Commercial solutions",
  commercialBody:
    "These pages explain distinct buyer needs. Audience pages remain available for companies, nonprofits and institutions.",
  commercialLinks: [
    { href: "/solutions/corporate-volunteering", label: "Corporate volunteering software" },
    { href: "/solutions/social-impact-management", label: "Social impact management software" },
    { href: "/solutions/social-impact-reporting", label: "Social impact measurement and reporting" },
    { href: "/solutions/nonprofit-partnerships", label: "Nonprofit partnership software" },
    { href: "/solutions/volunteer-management", label: "Volunteer management software" },
  ],
  whyTitle: "Why it matters",
  whyParagraphs: [
    "Social impact can no longer be managed as a side process. Organizations are increasingly expected to show what they do, how they do it, who benefits, and what outcomes they create.",
    "Coompass helps bring structure, accountability and intelligence to that responsibility, so impact becomes easier to manage, easier to measure and easier to communicate.",
  ],
  pills: ["More structure", "Less friction", "Better data", "Stronger reporting", "Clearer stakeholder visibility"],
  ctaTitle: "Ready to manage social impact with more structure and less friction?",
  ctaBody:
    "Whether you are a company, nonprofit, municipality, foundation or stakeholder looking for better visibility into social sustainability, Coompass helps you manage, measure and scale your impact.",
};

const SERVICES_PT = {
  eyebrow: "Serviços",
  title: "Gira o impacto social com estrutura e visibilidade",
  body: "A Coompass ajuda as empresas a gerir voluntariado, envolvimento dos colaboradores, colaboração com parceiros e reporting de impacto. Organizações sociais, universidades, municípios e fundações podem usar a mesma plataforma para coordenar programas.",
  carouselAlt: "Pré-visualização das operações de impacto da Coompass",
  builtFor: "Pensada para toda a cadeia de impacto",
  readMore: "Saber mais",
  orgs: [
    {
      title: "Empresas",
      description:
        "Gira voluntariado, parcerias com organizações sociais, envolvimento dos colaboradores, dados de impacto social e reporting de sustentabilidade num só sítio.",
      imageAlt: "Sessão de coordenação de impacto social empresarial",
      href: "/personas/companies",
    },
    {
      title: "Organizações sociais",
      description:
        "Coordene voluntários, donativos, beneficiários, missões e programas comunitários com menos trabalho manual e mais visibilidade.",
      imageAlt: "Operações de voluntariado comunitário de uma organização social",
      href: "/personas/nonprofits",
    },
    {
      title: "Municípios e instituições",
      description: "Mapeie necessidades da comunidade, ative parcerias e acompanhe iniciativas locais no território.",
      imageAlt: "Apoio a um programa comunitário local liderado por uma instituição",
      href: "/personas/municipalities",
    },
    {
      title: "Investidores e parceiros",
      description:
        "Aceda a uma visão mais clara do desempenho de sustentabilidade social, de indicadores sociais relacionados com ESG e da evolução do impacto.",
      imageAlt: "Acompanhamento de impacto e resultados de sustentabilidade",
      href: "/personas/investors-stakeholders",
    },
  ],
  clarityTitle: "O seu impacto, gerido com clareza",
  clarityBody:
    "Pensada para ajudar as organizações a centralizar iniciativas, mobilizar pessoas, automatizar fluxos de trabalho e reportar impacto social com confiança.",
  movementsTitle: "Movimentos de impacto claros",
  movementsBody: "Cada iniciativa é fácil de acompanhar, está claramente categorizada e é atualizada em tempo real.",
  recentActivity: "Atividade de impacto recente",
  recentItems: [
    "Nova missão de voluntariado criada",
    "Donativo registado",
    "Parceria com organização social atualizada",
    "Relatório de impacto gerado",
  ],
  supportTitle: "Apoio sempre ao alcance",
  supportBody:
    "A nossa equipa acompanha cada parceiro ao longo de todo o processo, da configuração e implementação à melhoria contínua. Adaptamos a plataforma, os fluxos de trabalho e o modelo de apoio às suas necessidades, com orientação próxima, assistência personalizada e acompanhamento contínuo à medida que os programas de impacto evoluem.",
  supportAlt: "Pessoas a colaborar e a apoiar-se mutuamente",
  workflowsTitle: "Fluxos de trabalho automatizados",
  workflowsBody: "Reduza passos manuais em inscrições, aprovações, comunicações, acompanhamento e reporting.",
  workflowItems: ["Missão aprovada", "Voluntário associado", "Relatório pronto", "Documento atualizado"],
  informedTitle: "Mantenha-se informado sem perseguir atualizações",
  informedBody:
    "Tenha visibilidade em tempo real da atividade de impacto relevante, do envolvimento de voluntários aos marcos de reporting.",
  notifications: "Notificações",
  notificationItems: [
    "Nova candidatura de organização social recebida",
    "Horas de voluntariado submetidas",
    "Marco de parceria alcançado",
    "Dados de indicadores sociais atualizados",
  ],
  reportingTitle: "Reporting integrado em cada ação",
  reportingBody:
    "Cada missão, donativo, parceria e hora de voluntariado torna-se dado estruturado, pronto para dashboards, atualizações internas e reporting de sustentabilidade mais amplo.",
  reportingItems: [
    "Indicadores sociais de ESG",
    "Resultados de parcerias",
    "Envolvimento de voluntários",
    "Missões mensais",
  ],
  toolsTitle: "Funciona com as ferramentas e equipas que já utiliza",
  toolsBody:
    "Mantenha as operações de impacto alinhadas com as equipas, parceiros e necessidades de reporting já envolvidos nos seus programas.",
  toolLabels: ["Fluxos", "Equipas", "Relatórios", "Parceiros", "Dados", "Ligações", "Aprovações", "Orgs", "Social", "Impacto"],
  commercialTitle: "Soluções comerciais",
  commercialBody:
    "Estas páginas explicam necessidades distintas de compra. As páginas por público continuam disponíveis para empresas, organizações sociais e instituições.",
  commercialLinks: [
    { href: "/solutions/corporate-volunteering", label: "Software de voluntariado empresarial" },
    { href: "/solutions/social-impact-management", label: "Software de gestão de impacto social" },
    { href: "/solutions/social-impact-reporting", label: "Medição e reporting de impacto social" },
    { href: "/solutions/nonprofit-partnerships", label: "Software de gestão de parcerias sociais" },
    { href: "/solutions/volunteer-management", label: "Software de gestão de voluntariado" },
  ],
  whyTitle: "Porque é importante",
  whyParagraphs: [
    "O impacto social já não pode ser gerido como um processo secundário. Espera-se cada vez mais que as organizações mostrem o que fazem, como o fazem, quem beneficia e que resultados criam.",
    "A Coompass ajuda a trazer estrutura, responsabilização e inteligência a essa responsabilidade, para que o impacto seja mais fácil de gerir, medir e comunicar.",
  ],
  pills: [
    "Mais estrutura",
    "Menos fricção",
    "Melhores dados",
    "Reporting mais sólido",
    "Visibilidade mais clara para stakeholders",
  ],
  ctaTitle: "Pronto para gerir impacto social com mais estrutura e menos fricção?",
  ctaBody:
    "Seja empresa, organização social, município, fundação ou stakeholder à procura de melhor visibilidade sobre sustentabilidade social, a Coompass ajuda a gerir, medir e escalar o impacto.",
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
