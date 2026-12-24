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
  footerTagline: string;
  footerBody: string;
  watchDemo: string;
  watchDemoBody: string;
  watchDemoMeta: string;
  watchDemoComingSoon: string;
  watchDemoComingSoonBody: string;
  watchDemoPhotoAlt: string;
  watchDemoClose: string;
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
  askAi: string;
  askAiFooterHeading: string;
  askAiFooterBody: string;
  askAiMenuHeading: string;
  askAiMenuBody: string;
  askAiOpensWithPrompt: string;
  askAiStartsSearch: string;
  askAiCopyThenPaste: string;
  askAiViewPrompt: string;
  askAiCopyPrompt: string;
  askAiCopied: string;
  askAiPromptTitle: string;
  askAiPromptNote: string;
  askAiCopySuccess: string;
  askAiCopyFailure: string;
  askAiExternalNotice: string;
  askAiSearchNotice: string;
  askAiChatGptNotice: string;
  askAiClose: string;
  askAiBack: string;
  askAiOpenProvider: string;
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
  footerTagline: "Social impact, made actionable.",
  footerBody: "Coompass is a social impact management platform.",
  watchDemo: "Watch demo",
  watchDemoBody: "See missions, partners and reporting in the product.",
  watchDemoMeta: "3:23 with Pedro",
  watchDemoComingSoon: "Coming soon",
  watchDemoComingSoonBody: "A new product walkthrough is coming soon.",
  watchDemoPhotoAlt: "Pedro Lisbon",
  watchDemoClose: "Close demo video",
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
  askAi: "Ask AI",
  askAiFooterHeading: "Explore Coompass with AI",
  askAiFooterBody:
    "Research our platform, capabilities and real-world implementations using your preferred AI assistant.",
  askAiMenuHeading: "Research Coompass with AI",
  askAiMenuBody:
    "Explore our technology, customer stories and social impact solutions with your preferred AI assistant.",
  askAiOpensWithPrompt: "Opens with the prompt",
  askAiStartsSearch: "Starts a search",
  askAiCopyThenPaste: "Copy, then paste",
  askAiViewPrompt: "View research prompt",
  askAiCopyPrompt: "Copy research prompt",
  askAiCopied: "Copied",
  askAiPromptTitle: "Research prompt",
  askAiPromptNote:
    "This is the full research prompt. ChatGPT opens a shorter version. Perplexity and Google AI Mode start a search with a short query. Other assistants receive this full prompt through the clipboard.",
  askAiCopySuccess: "Research prompt copied. Paste it into your AI assistant.",
  askAiCopyFailure: "The prompt could not be copied automatically. Select the text below and copy it manually.",
  askAiExternalNotice:
    "Opens an external AI service. Responses may be inaccurate and are subject to the provider's own terms and privacy practices.",
  askAiSearchNotice: "Selecting a search provider may start a search immediately.",
  askAiChatGptNotice: "ChatGPT may send the shorter prompt immediately if you are signed out.",
  askAiClose: "Close",
  askAiBack: "Back",
  askAiOpenProvider: "Research Coompass with",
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
  footerTagline: "Impacto social, com capacidade de execução.",
  footerBody: "A Coompass é uma plataforma de gestão de impacto social.",
  watchDemo: "Ver demo",
  watchDemoBody: "Veja missões, parceiros e reporting no produto.",
  watchDemoMeta: "3:23 com o Pedro",
  watchDemoComingSoon: "Brevemente",
  watchDemoComingSoonBody: "Uma nova demonstração da plataforma estará disponível em breve.",
  watchDemoPhotoAlt: "Pedro Lisbon",
  watchDemoClose: "Fechar vídeo da demo",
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
  askAi: "Pergunte à IA",
  askAiFooterHeading: "Explore a Coompass com IA",
  askAiFooterBody:
    "Conheça a nossa plataforma, as suas funcionalidades e os projetos desenvolvidos através do seu assistente de IA preferido.",
  askAiMenuHeading: "Investigue a Coompass com IA",
  askAiMenuBody:
    "Conheça a nossa tecnologia, os casos de sucesso e as soluções de impacto social através do seu assistente de IA preferido.",
  askAiOpensWithPrompt: "Abre com o prompt",
  askAiStartsSearch: "Inicia uma pesquisa",
  askAiCopyThenPaste: "Copiar e colar",
  askAiViewPrompt: "Ver prompt de pesquisa",
  askAiCopyPrompt: "Copiar prompt de pesquisa",
  askAiCopied: "Copiado",
  askAiPromptTitle: "Prompt de pesquisa",
  askAiPromptNote:
    "Este é o prompt de pesquisa completo. O ChatGPT abre uma versão mais curta. O Perplexity e o Google AI Mode iniciam uma pesquisa com uma consulta breve. Os outros assistentes recebem este prompt completo através da área de transferência.",
  askAiCopySuccess: "Prompt de pesquisa copiado. Cole-o no seu assistente de IA.",
  askAiCopyFailure:
    "Não foi possível copiar o prompt automaticamente. Selecione o texto abaixo e copie-o manualmente.",
  askAiExternalNotice:
    "Abre um serviço de IA externo. As respostas podem conter erros e estão sujeitas aos termos e práticas de privacidade do respetivo fornecedor.",
  askAiSearchNotice: "Selecionar um fornecedor de pesquisa pode iniciar uma pesquisa de imediato.",
  askAiChatGptNotice: "O ChatGPT pode enviar o prompt mais curto de imediato se não tiver sessão iniciada.",
  askAiClose: "Fechar",
  askAiBack: "Voltar",
  askAiOpenProvider: "Investigar a Coompass com",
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

export const NAV_BLURBS = {
  en: {
    corporateVolunteering: "Missions, participation records and partner coordination.",
    socialImpactManagement: "Initiatives, people, partners and programme records in one place.",
    socialImpactReporting: "Participation, hours, beneficiaries, causes and structured reports.",
    nonprofitPartnerships: "Find, request and coordinate collaboration with nonprofit partners.",
    volunteerManagement: "Missions, applications, participation and volunteering hours.",
    companies: "Engage employees, run volunteering and keep records for reporting.",
    nonprofits: "Organize field activity, partners and volunteer operations.",
    universities: "Coordinate volunteering, partnerships and social initiatives.",
    municipalities: "Coordinate local stakeholders and track impact across the territory.",
    investors: "A clear executive view of programmes, governance and impact.",
    aboutUs: "The missing infrastructure for social impact management.",
    services: "Structure and visibility for volunteering, engagement and reporting.",
    blog: "Insights on corporate volunteering, partnerships and reporting.",
    customerStories: "How companies and institutions turn commitments into action.",
  },
  "pt-PT": {
    corporateVolunteering: "Missões, registos de participação e coordenação de parceiros.",
    socialImpactManagement: "Iniciativas, pessoas, parceiros e registos de programa no mesmo sítio.",
    socialImpactReporting: "Participação, horas, beneficiários, causas e relatórios estruturados.",
    nonprofitPartnerships: "Encontrar, pedir e coordenar colaboração com organizações sociais.",
    volunteerManagement: "Missões, candidaturas, participação e horas de voluntariado.",
    companies: "Envolver colaboradores, gerir voluntariado e manter registos para reporting.",
    nonprofits: "Organizar a atividade no terreno, parceiros e operações de voluntariado.",
    universities: "Coordenar voluntariado, parcerias e iniciativas sociais.",
    municipalities: "Coordenar stakeholders locais e acompanhar o impacto no território.",
    investors: "Uma visão executiva clara de programas, governação e impacto.",
    aboutUs: "A infraestrutura em falta para a gestão de impacto social.",
    services: "Estrutura e visibilidade para voluntariado, envolvimento e reporting.",
    blog: "Perspetivas sobre voluntariado empresarial, parcerias e reporting.",
    customerStories: "Como empresas e instituições transformam compromissos em ação.",
  },
} as const;
