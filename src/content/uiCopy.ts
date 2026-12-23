import type { SiteLocale } from "@/i18n/locale";
import { pickLocale } from "@/i18n/locale";

export type UiCopy = {
  bookDemo: string;
  services: string;
  aboutUs: string;
  pricing: string;
  blog: string;
  solutions: string;
  useCases: string;
  whoWeServe: string;
  openMenu: string;
  menu: string;
  company: string;
  customerStories: string;
  legal: string;
  helpCenter: string;
  terms: string;
  privacy: string;
  contactUs: string;
  cookieSettings: string;
  takingAction: string;
  associatedWith: string;
  legalAdvisedBy: string;
  rightsReserved: string;
  language: string;
  english: string;
  portuguese: string;
  articleInEnglish: string;
  conceptualDiagram: string;
  illustrativeCaption: string;
  approvedStory: string;
  readFullStory: string;
  viewStory: string;
  relatedPages: string;
  relatedArticles: string;
  faqTitle: string;
  problemsIntro: string;
  homepage: string;
  playVideo: string;
  pauseVideo: string;
  draft: string;
  draftReview: string;
  pending: string;
  programme: string;
  platformSupport: string;
  capabilitiesUsed: string;
  results: string;
  futureObjective: string;
  seeInAction: string;
  seeInActionBody: string;
  solutionCtaTitle: string;
  solutionCtaBody: string;
  homeCtaTitle: string;
  homeCtaBody: string;
  consentTitle: string;
  consentBody: string;
  consentPrivacy: string;
  consentReject: string;
  consentAccept: string;
  consentError: string;
  notFoundTitle: string;
  notFoundBody: string;
  backHome: string;
  thankYouDemoTitle: string;
  thankYouDemoBody: string;
  thankYouContactTitle: string;
  thankYouContactBody: string;
};

const EN: UiCopy = {
  bookDemo: "Book a demo",
  services: "Services",
  aboutUs: "About Us",
  pricing: "Pricing",
  blog: "Blog",
  solutions: "Solutions",
  useCases: "Use cases",
  whoWeServe: "Who we serve",
  openMenu: "Open menu",
  menu: "Menu",
  company: "Company",
  customerStories: "Customer Stories",
  legal: "Legal",
  helpCenter: "Help Center",
  terms: "Terms & Conditions",
  privacy: "Privacy Policy",
  contactUs: "Contact Us",
  cookieSettings: "Cookie settings",
  takingAction: "Taking action for the",
  associatedWith: "Associated with",
  legalAdvisedBy: "Legal advised by",
  rightsReserved: "All rights reserved.",
  language: "Language",
  english: "English",
  portuguese: "Português",
  articleInEnglish: "Article in English",
  conceptualDiagram: "Conceptual diagram",
  illustrativeCaption: "Illustrative photography. It does not depict a named Coompass customer or project.",
  approvedStory: "Approved customer story",
  readFullStory: "Read the full customer story",
  viewStory: "View story",
  relatedPages: "Related pages",
  relatedArticles: "Related articles",
  faqTitle: "Frequently asked questions",
  problemsIntro: "These are the operating problems this solution is meant to address.",
  homepage: "Homepage",
  playVideo: "Play background video",
  pauseVideo: "Pause background video",
  draft: "Draft",
  draftReview: "Draft for review",
  pending: "Pending",
  programme: "Programme",
  platformSupport: "How the platform supports the programme",
  capabilitiesUsed: "Platform capabilities used",
  results: "Results",
  futureObjective: "Future programme objective",
  seeInAction: "See Coompass in action",
  seeInActionBody: "Book a demo focused on volunteering, engagement, partner collaboration and reporting.",
  solutionCtaTitle: "See this solution in a short demo",
  solutionCtaBody: "Book a conversation about the programme, participation and reporting needs of your organisation.",
  homeCtaTitle: "Here when you're ready to begin",
  homeCtaBody: "Reach out for a quick conversation with someone from our team.",
  consentTitle: "Analytics cookies",
  consentBody:
    "Optional Google Analytics cookies help us understand how coompass.org is used. They stay off until you accept and that choice has been recorded. Advertising and personalization stay off. A random consent identifier, your choice, the time of the choice and the consent policy version are stored in this browser and on a private Coompass record. We ask again after six months, or if the consent policy changes. You can change it later in Cookie settings.",
  consentPrivacy: "Privacy Policy",
  consentReject: "Reject analytics",
  consentAccept: "Accept analytics",
  consentError: "Analytics stayed off because the consent choice could not be recorded. Please try again.",
  notFoundTitle: "Oops! Seems like someone got lost...",
  notFoundBody: "Don't worry, we've got your back.",
  backHome: "Back to homepage",
  thankYouDemoTitle: "Your demo is booked.",
  thankYouDemoBody: "Thank you for your interest in Coompass. We look forward to discussing your organization's social impact goals.",
  thankYouContactTitle: "Thank you for getting in touch.",
  thankYouContactBody: "Your request has been submitted. Our team will be in touch.",
};

const PT: UiCopy = {
  bookDemo: "Marcar demonstração",
  services: "Serviços",
  aboutUs: "Sobre nós",
  pricing: "Preços",
  blog: "Blog",
  solutions: "Soluções",
  useCases: "Casos de utilização",
  whoWeServe: "A quem servimos",
  openMenu: "Abrir menu",
  menu: "Menu",
  company: "Empresa",
  customerStories: "Casos de sucesso",
  legal: "Legal",
  helpCenter: "Centro de ajuda",
  terms: "Termos e condições",
  privacy: "Política de privacidade",
  contactUs: "Contacte-nos",
  cookieSettings: "Definições de cookies",
  takingAction: "A agir pelos",
  associatedWith: "Associados a",
  legalAdvisedBy: "Aconselhamento jurídico",
  rightsReserved: "Todos os direitos reservados.",
  language: "Idioma",
  english: "English",
  portuguese: "Português",
  articleInEnglish: "Artigo em inglês",
  conceptualDiagram: "Diagrama conceptual",
  illustrativeCaption: "Fotografia ilustrativa. Não representa um cliente ou projeto identificado da Coompass.",
  approvedStory: "Caso de sucesso aprovado",
  readFullStory: "Ler o caso de sucesso completo",
  viewStory: "Ver caso",
  relatedPages: "Páginas relacionadas",
  relatedArticles: "Artigos relacionados",
  faqTitle: "Perguntas frequentes",
  problemsIntro: "Estes são os problemas operacionais a que esta solução pretende responder.",
  homepage: "Página inicial",
  playVideo: "Reproduzir vídeo de fundo",
  pauseVideo: "Pausar vídeo de fundo",
  draft: "Rascunho",
  draftReview: "Rascunho para revisão",
  pending: "Pendente",
  programme: "Programa",
  platformSupport: "Como a plataforma apoia o programa",
  capabilitiesUsed: "Capacidades da plataforma utilizadas",
  results: "Resultados",
  futureObjective: "Objetivo futuro do programa",
  seeInAction: "Veja a Coompass em ação",
  seeInActionBody: "Marque uma demonstração centrada em voluntariado, envolvimento, colaboração com parceiros e reporting.",
  solutionCtaTitle: "Veja esta solução numa demonstração breve",
  solutionCtaBody: "Marque uma conversa sobre o programa, a participação e as necessidades de reporting da sua organização.",
  homeCtaTitle: "Estamos aqui quando quiser começar",
  homeCtaBody: "Fale connosco para uma conversa breve com alguém da nossa equipa.",
  consentTitle: "Cookies de análise",
  consentBody:
    "Os cookies opcionais do Google Analytics ajudam-nos a compreender como o coompass.org é utilizado. Permanecem desativados até aceitar e essa escolha ter sido registada. A publicidade e a personalização permanecem desativadas. Um identificador aleatório de consentimento, a sua escolha, a hora da escolha e a versão da política de consentimento são guardados neste browser e num registo privado da Coompass. Voltamos a perguntar ao fim de seis meses, ou se a política de consentimento mudar. Pode alterar a escolha mais tarde em Definições de cookies.",
  consentPrivacy: "Política de privacidade",
  consentReject: "Rejeitar análise",
  consentAccept: "Aceitar análise",
  consentError: "A análise permaneceu desativada porque a escolha de consentimento não pôde ser registada. Tente novamente.",
  notFoundTitle: "Esta página não foi encontrada.",
  notFoundBody: "O endereço pode ter mudado. Pode voltar à página inicial em português.",
  backHome: "Voltar à página inicial",
  thankYouDemoTitle: "A sua demonstração está marcada.",
  thankYouDemoBody: "Obrigado pelo interesse na Coompass. Aguardamos a conversa sobre os objetivos de impacto social da sua organização.",
  thankYouContactTitle: "Obrigado pelo contacto.",
  thankYouContactBody: "O seu pedido foi submetido. A nossa equipa entrará em contacto.",
};

export function getUiCopy(locale: SiteLocale): UiCopy {
  return pickLocale(locale, EN, PT);
}

export const NAV_LABELS = {
  en: {
    corporateVolunteering: "Corporate Volunteering",
    socialImpactManagement: "Social Impact Management",
    socialImpactReporting: "Social Impact Reporting",
    nonprofitPartnerships: "Nonprofit Partnerships",
    volunteerManagement: "Volunteer Management",
    companies: "Companies",
    nonprofits: "Nonprofit Organizations",
    universities: "University and Schools",
    municipalities: "Municipalities and Institutions",
    investors: "Investors and Stakeholders",
  },
  "pt-PT": {
    corporateVolunteering: "Voluntariado empresarial",
    socialImpactManagement: "Gestão de impacto social",
    socialImpactReporting: "Medição e reporting de impacto social",
    nonprofitPartnerships: "Parcerias sociais",
    volunteerManagement: "Gestão de voluntariado",
    companies: "Empresas",
    nonprofits: "Organizações sociais",
    universities: "Universidades e escolas",
    municipalities: "Municípios e instituições",
    investors: "Investidores e parceiros",
  },
} as const;
