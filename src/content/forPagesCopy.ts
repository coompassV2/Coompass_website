import type { SiteLocale } from "@/i18n/locale";
import { pickLocale } from "@/i18n/locale";

const NONPROFITS_EN = {
  heroTitle: "For Nonprofits",
  heroBody: "Expand your reach and amplify your impact",
  pageTitle: "Nonprofits",
  pageSubtitle: "Expand your reach and amplify your impact",
  unlockTitle: "Unlock New Opportunities",
  unlockBody:
    "Coompass connects your nonprofit with mission-aligned companies and skilled volunteers, providing a sustainable ecosystem to help you achieve your social impact goals.",
  benefitsTitle: "Key Benefits for Nonprofits",
  benefits: [
    {
      title: "Partnership Management",
      description:
        "Easily track which companies or organizations currently support your nonprofit in the Partnerships dashboard. Start, end, or view collaboration details with real organizations.",
    },
    {
      title: "Volunteer Directory",
      description:
        "Maintain a list of skilled and engaged volunteers. Onboard, contact, and organize volunteers linked to your actual projects—with hours, missions, and participation tracked.",
    },
    {
      title: "Donation Tracking",
      description:
        "See an up-to-date record of donations received, including amounts, supporter details, and your funding progress, directly from the Donations overview section.",
    },
    {
      title: "Simple Project & Impact Reporting",
      description:
        "Create project reports and download simple activity summaries to share impact with funders, partners, and volunteers—generated from your real dashboard data.",
    },
  ],
  bentoTitle: "Your Coompass Nonprofit Dashboard",
  bento: [
    { title: "Partnerships", description: "Track and update partnerships with companies supporting your nonprofit.", badge: "Manage connections" },
    { title: "Impact Overview", description: "See summaries of recent activities, new donations, and volunteer involvement.", badge: "Dashboard summary" },
    { title: "Volunteer Directory", description: "Browse all currently enrolled volunteers and view their missions or hours.", badge: "Active volunteers" },
    { title: "Mission Showcase", description: "Show your purpose, live missions, and achievements—visible to partners.", badge: "Profile display" },
    { title: "Team Messaging", description: "Send direct updates to active team members or partner contacts.", badge: "Internal comms" },
    { title: "Document Center", description: "Store downloadable reports, funding documents, or records for projects.", badge: "Document storage" },
    { title: "Project Tracking", description: "List each project and track basic milestones such as launch dates.", badge: "Current projects" },
    { title: "Events & Calendar", description: "Keep deadlines and important activities organized for your whole team.", badge: "Shared calendar" },
    { title: "Cause Profile", description: "Highlight your nonprofit’s cause and SDG priorities for supporters.", badge: "Public profile" },
    { title: "Growth Metrics", description: "Track participation, donations, and hours—no exaggerated KPIs.", badge: "Live activity" },
  ],
  howTitle: "How It Works",
  howBody: "See exactly how your nonprofit can use Coompass today—each step matches the real dashboard:",
  howSteps: [
    "Sign up and create your organization’s public profile with your core mission and details.",
    "Post new projects or missions, listing your current needs for volunteers or partnerships.",
    "Respond to companies or volunteers who message or apply to help with your missions.",
    "Use the dashboard to track volunteer involvement, manage partners, and update your organization’s status.",
    "Download basic reports to share activity updates and demonstrate your impact with supporters.",
  ],
  ctaTitle: "Ready to expand your organization's impact?",
  ctaBody: "Join our network of nonprofits connecting with corporate resources and skilled volunteers.",
  ctaButton: "Join the Network",
};

const NONPROFITS_PT = {
  heroTitle: "Para organizações sociais",
  heroBody: "Alargue o alcance e amplifique o impacto",
  pageTitle: "Organizações sociais",
  pageSubtitle: "Alargue o alcance e amplifique o impacto",
  unlockTitle: "Desbloqueie novas oportunidades",
  unlockBody:
    "A Coompass liga a sua organização social a empresas alinhadas com a missão e a voluntários qualificados, criando um ecossistema sustentável para ajudar a alcançar os objetivos de impacto social.",
  benefitsTitle: "Principais benefícios para organizações sociais",
  benefits: [
    {
      title: "Gestão de parcerias",
      description:
        "Acompanhe facilmente que empresas ou organizações apoiam atualmente a sua organização no dashboard de Parcerias. Inicie, termine ou consulte detalhes de colaboração com organizações reais.",
    },
    {
      title: "Diretório de voluntários",
      description:
        "Mantenha uma lista de voluntários qualificados e envolvidos. Integre, contacte e organize voluntários ligados aos seus projetos, com horas, missões e participação acompanhadas.",
    },
    {
      title: "Acompanhamento de donativos",
      description:
        "Veja um registo atualizado dos donativos recebidos, incluindo montantes, dados de apoiantes e o progresso do financiamento, a partir da visão geral de Donativos.",
    },
    {
      title: "Reporting simples de projetos e impacto",
      description:
        "Crie relatórios de projeto e descarregue sínteses de atividade para partilhar impacto com financiadores, parceiros e voluntários, gerados a partir dos dados reais do dashboard.",
    },
  ],
  bentoTitle: "O dashboard Coompass para organizações sociais",
  bento: [
    { title: "Parcerias", description: "Acompanhe e atualize parcerias com empresas que apoiam a sua organização.", badge: "Gerir ligações" },
    { title: "Visão geral de impacto", description: "Veja sínteses de atividades recentes, novos donativos e envolvimento de voluntários.", badge: "Resumo do dashboard" },
    { title: "Diretório de voluntários", description: "Consulte os voluntários atualmente inscritos e veja as suas missões ou horas.", badge: "Voluntários ativos" },
    { title: "Montra de missões", description: "Mostre o propósito, as missões ativas e as conquistas, visíveis para parceiros.", badge: "Perfil público" },
    { title: "Mensagens de equipa", description: "Envie atualizações diretas a membros ativos da equipa ou contactos de parceiros.", badge: "Comunicação interna" },
    { title: "Centro de documentos", description: "Guarde relatórios descarregáveis, documentos de financiamento ou registos de projetos.", badge: "Arquivo de documentos" },
    { title: "Acompanhamento de projetos", description: "Liste cada projeto e acompanhe marcos básicos, como datas de lançamento.", badge: "Projetos atuais" },
    { title: "Eventos e calendário", description: "Mantenha prazos e atividades importantes organizados para toda a equipa.", badge: "Calendário partilhado" },
    { title: "Perfil da causa", description: "Destaque a causa da organização e as prioridades ODS para apoiantes.", badge: "Perfil público" },
    { title: "Métricas de crescimento", description: "Acompanhe participação, donativos e horas, sem KPIs exagerados.", badge: "Atividade em direto" },
  ],
  howTitle: "Como funciona",
  howBody: "Veja exatamente como a sua organização social pode usar a Coompass hoje. Cada passo corresponde ao dashboard real:",
  howSteps: [
    "Registe-se e crie o perfil público da organização com a missão e os dados principais.",
    "Publique novos projetos ou missões, indicando as necessidades atuais de voluntários ou parcerias.",
    "Responda a empresas ou voluntários que enviem mensagem ou se candidatem a ajudar nas missões.",
    "Use o dashboard para acompanhar o envolvimento de voluntários, gerir parceiros e atualizar o estado da organização.",
    "Descarregue relatórios básicos para partilhar atualizações de atividade e demonstrar o impacto junto dos apoiantes.",
  ],
  ctaTitle: "Pronto para alargar o impacto da sua organização?",
  ctaBody: "Junte-se à rede de organizações sociais ligadas a recursos empresariais e voluntários qualificados.",
  ctaButton: "Juntar-se à rede",
};

const VOLUNTEERS_EN = {
  heroTitle: "For Volunteers",
  heroBody: "Make a difference, one mission at a time",
  pageTitle: "Volunteers",
  pageSubtitle: "Make an impact with your skills and time",
  introTitle: "Unlock Your Impact Potential",
  introBody:
    "Coompass empowers professionals to contribute their skills and time to meaningful causes, creating positive social impact while developing personally and professionally.",
  benefitsTitle: "Key Benefits for Volunteers",
  benefits: [
    {
      title: "Community Connection",
      description:
        "Join a network of like-minded professionals committed to creating positive social impact through their skills and expertise.",
    },
    {
      title: "Professional Development",
      description:
        "Enhance your resume and develop new skills through meaningful volunteer experiences with nonprofits and social enterprises.",
    },
    {
      title: "Impact Recognition",
      description:
        "Receive digital certificates and badges that verify your contributions and can be shared on professional platforms.",
    },
    {
      title: "Career Opportunities",
      description: "Discover potential career paths in the impact sector by engaging with organizations aligned with your values.",
    },
  ],
  bentoTitle: "Complete Platform for Volunteer Engagement",
  bento: [
    {
      title: "Personalized Opportunity Matching",
      description: "Our advanced algorithm matches you with volunteer opportunities that align with your skills, interests, and availability.",
      badge: "Smart matching technology",
    },
    {
      title: "Impact Dashboard",
      description: "Track your volunteering hours, skills utilized, and social impact metrics in one comprehensive personal dashboard.",
      badge: "Visual impact tracking",
    },
    {
      title: "Flexible Scheduling",
      description: "Find opportunities that fit your schedule, whether you're looking for one-time events or recurring commitments.",
      badge: "Work-life balance",
    },
    {
      title: "Skills Development",
      description: "Enhance your professional toolkit by applying existing skills or learning new ones through guided volunteer experiences.",
      badge: "Career advancement",
    },
    {
      title: "Community Network",
      description: "Connect with other professionals who share your passion for social impact and build meaningful relationships.",
      badge: "Community network",
    },
    {
      title: "Global Impact",
      description: "Contribute to causes around the world with remote volunteering opportunities that transcend geographical boundaries.",
      badge: "Cross-border impact",
    },
    {
      title: "Verified Certificates",
      description: "Keep a record of volunteer contributions that can be shared with organizations and professional networks.",
      badge: "Professional recognition",
    },
    {
      title: "Learning Resources",
      description: "Access workshops, webinars, and learning materials to deepen your understanding of social impact and specific cause areas.",
      badge: "Continuous learning",
    },
    {
      title: "Personal Wellbeing",
      description: "Experience increased job satisfaction and personal fulfillment through meaningful contribution to causes you care about.",
      badge: "Purpose-driven engagement",
    },
  ],
  howTitle: "How It Works",
  howBody: "Our platform makes it easy to find and engage in meaningful volunteer opportunities:",
  howSteps: [
    "Create your volunteer profile highlighting your skills and interests",
    "Browse opportunities matched to your profile and preferences",
    "Apply for missions that align with your values and availability",
    "Complete impactful volunteer work with nonprofits and social enterprises",
    "Track your contributions and impact through our platform",
    "Receive certificates and recognition for your volunteer efforts",
  ],
};

const VOLUNTEERS_PT = {
  heroTitle: "Para voluntários",
  heroBody: "Faça a diferença, uma missão de cada vez",
  pageTitle: "Voluntários",
  pageSubtitle: "Crie impacto com as suas competências e o seu tempo",
  introTitle: "Desbloqueie o seu potencial de impacto",
  introBody:
    "A Coompass permite que profissionais contribuam com competências e tempo para causas com significado, criando impacto social positivo e desenvolvendo-se pessoal e profissionalmente.",
  benefitsTitle: "Principais benefícios para voluntários",
  benefits: [
    {
      title: "Ligação à comunidade",
      description:
        "Junte-se a uma rede de profissionais com interesses semelhantes, empenhados em criar impacto social positivo através das suas competências.",
    },
    {
      title: "Desenvolvimento profissional",
      description:
        "Enriqueça o currículo e desenvolva novas competências através de experiências de voluntariado com organizações sociais e empresas sociais.",
    },
    {
      title: "Reconhecimento de impacto",
      description:
        "Receba certificados e distintivos digitais que verificam o seu contributo e podem ser partilhados em plataformas profissionais.",
    },
    {
      title: "Oportunidades de carreira",
      description: "Descubra possíveis percursos no setor de impacto ao colaborar com organizações alinhadas com os seus valores.",
    },
  ],
  bentoTitle: "Plataforma completa para o envolvimento de voluntários",
  bento: [
    {
      title: "Correspondência personalizada de oportunidades",
      description: "O algoritmo associa-o a oportunidades de voluntariado alinhadas com as suas competências, interesses e disponibilidade.",
      badge: "Tecnologia de correspondência",
    },
    {
      title: "Dashboard de impacto",
      description: "Acompanhe horas de voluntariado, competências utilizadas e métricas de impacto social num dashboard pessoal.",
      badge: "Acompanhamento visual de impacto",
    },
    {
      title: "Horários flexíveis",
      description: "Encontre oportunidades que se ajustem à sua agenda, seja para eventos pontuais ou compromissos recorrentes.",
      badge: "Equilíbrio entre vida pessoal e profissional",
    },
    {
      title: "Desenvolvimento de competências",
      description: "Reforce o seu conjunto profissional aplicando competências existentes ou aprendendo novas através de experiências de voluntariado.",
      badge: "Progressão de carreira",
    },
    {
      title: "Rede comunitária",
      description: "Ligue-se a outros profissionais que partilham o interesse pelo impacto social e construa relações com significado.",
      badge: "Rede comunitária",
    },
    {
      title: "Impacto global",
      description: "Contribua para causas em todo o mundo com oportunidades de voluntariado remoto que ultrapassam fronteiras geográficas.",
      badge: "Impacto transfronteiriço",
    },
    {
      title: "Certificados verificados",
      description: "Mantenha um registo de contributos de voluntariado que pode ser partilhado com organizações e redes profissionais.",
      badge: "Reconhecimento profissional",
    },
    {
      title: "Recursos de aprendizagem",
      description: "Aceda a workshops, webinars e materiais de aprendizagem para aprofundar o conhecimento sobre impacto social e causas específicas.",
      badge: "Aprendizagem contínua",
    },
    {
      title: "Bem-estar pessoal",
      description: "Experimente maior satisfação e realização pessoal através de um contributo com significado para causas que lhe interessam.",
      badge: "Envolvimento com propósito",
    },
  ],
  howTitle: "Como funciona",
  howBody: "A plataforma facilita a descoberta e a participação em oportunidades de voluntariado com significado:",
  howSteps: [
    "Crie o seu perfil de voluntário, destacando competências e interesses",
    "Consulte oportunidades correspondentes ao seu perfil e preferências",
    "Candidate-se a missões alinhadas com os seus valores e disponibilidade",
    "Realize trabalho de voluntariado com impacto junto de organizações sociais e empresas sociais",
    "Acompanhe os seus contributos e o impacto através da plataforma",
    "Receba certificados e reconhecimento pelo esforço de voluntariado",
  ],
};

export function getForNonprofitsCopy(locale: SiteLocale) {
  return pickLocale(locale, NONPROFITS_EN, NONPROFITS_PT);
}

export function getForVolunteersCopy(locale: SiteLocale) {
  return pickLocale(locale, VOLUNTEERS_EN, VOLUNTEERS_PT);
}
