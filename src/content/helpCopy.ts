import type { SiteLocale } from "@/i18n/locale";
import { pickLocale } from "@/i18n/locale";
import type { PersonaType } from "@/utils/personaLabels";

type Faq = { question: string; answer: string };
type Issue = { issue: string; solution: string; steps: string[] };
type Feature = { id: string; title: string; description: string };
type Step = { title: string; description: string };

const EN = {
  title: "Help Center",
  subtitle: "Find answers and learn how to make the most of Coompass",
  viewAs: "View As",
  categories: "Categories",
  gettingStarted: "Getting Started",
  guides: "User Guides",
  faqs: "FAQs",
  features: "Features",
  troubleshooting: "Troubleshooting",
  bookmarks: "My Bookmarks",
  company: "Company",
  nonprofit: "Nonprofit",
  volunteer: "Volunteer",
  selectPersona: "Please select a persona to view getting started information.",
  gettingStartedTitle: "Getting Started with Coompass",
  gettingStartedAs: "Getting Started as a",
  needMoreHelp: "Need more help?",
  contactHelp: "Need help with Coompass? Contact our team at",
  faqTitle: "Frequently Asked Questions",
  searchFaqs: "Search FAQs...",
  noFaqs: "No FAQs found matching your search.",
  stillQuestions: "Still have questions?",
  contactSupport: "Contact our support team",
  featuresTitle: "Features Guide",
  howToAccess: "How to Access",
  accessDashboard: "Navigate to the Dashboard section from the main sidebar menu.",
  accessSection: "Navigate to the {title} section from the main sidebar menu.",
  keyCapabilities: "Key Capabilities",
  capabilities: ["View and analyze data", "Manage relationships and activities", "Generate reports and insights", "Track progress over time"],
  relatedFeatures: "Related Features",
  troubleshootingTitle: "Troubleshooting",
  immediateHelp: "Need immediate help?",
  urgentHelp: "If you're experiencing urgent issues, please contact our support team through our",
  helpForm: "help form",
  noTroubleshooting: "No troubleshooting guides found matching your search.",
  stepsToResolve: "Steps to resolve:",
  stillIssues: "Still having issues?",
  supportReady: "If you couldn't find a solution to your problem, our support team is ready to help.",
  contactSupportButton: "Contact Support",
  userGuidesTitle: "User Guides",
  stepByStep: "Step-by-Step Guides",
  videoTutorials: "Video Tutorials",
  videosSoon: "Video tutorials are coming soon! Check back later for visual guides on using Coompass features.",
  noGuides: "No guides found matching your search criteria.",
  noBookmarks: "No bookmarked guides yet",
  bookmarkedTitle: "My Bookmarked Guides",
  bookmarkRemoved: "Bookmark removed",
  bookmarkRemovedBody: "The guide has been removed from your bookmarks.",
  removeBookmark: "Remove bookmark",
  invalidPersona: "Error: Invalid persona type provided.",
  personaGettingStarted: {
    company: {
      intro:
        "Welcome to Coompass for Companies. The platform helps your business engage employees in volunteering and keep structured records of social impact activity.",
      steps: [
        { title: "Set up your company profile", description: "Add your company details, logo, and mission statement to establish your presence." },
        { title: "Invite employees", description: "Grow your impact by inviting team members to join your company's volunteering initiatives." },
        { title: "Track impact metrics", description: "Monitor participation and social impact activity through the analytics dashboard." },
      ],
    },
    organization: {
      intro:
        "Welcome to Coompass for Nonprofits. The platform connects your organization with companies and volunteers to coordinate programs and reporting.",
      steps: [
        { title: "Complete your organization profile", description: "Showcase your mission, impact areas, and needs to attract potential partners." },
        { title: "Create volunteer opportunities", description: "Post missions and projects that corporate volunteers can participate in." },
        { title: "Connect with companies", description: "Explore and establish partnerships with companies aligned with your mission." },
        { title: "Track volunteer engagement", description: "Monitor volunteer hours, impact metrics, and generate reports for stakeholders." },
      ],
    },
    volunteer: {
      intro:
        "Welcome to Coompass for Volunteers. Discover ways to contribute your skills and time to causes you care about.",
      steps: [
        { title: "Discover missions", description: "Browse and filter through available volunteering opportunities that match your interests." },
        { title: "Track your impact", description: "Monitor your volunteering hours, skills development, and overall contribution." },
        { title: "Connect with organizations", description: "Follow nonprofits and build relationships for ongoing volunteering opportunities." },
      ],
    },
  } as Record<string, { intro: string; steps: Step[] }>,
  faqsByPersona: {
    general: [
      {
        question: "What is Coompass?",
        answer:
          "Coompass is a social impact management platform. It helps companies, social organizations and volunteers coordinate programmes, participation and reporting.",
      },
      {
        question: "How do I create an account?",
        answer:
          "Account creation happens on the authenticated Coompass platform. From the public website, use Book a demo or Contact Us if you need help getting started.",
      },
      {
        question: "Is Coompass free to use?",
        answer: "Coompass offers free and paid plans depending on the audience. Visit the Pricing page for the current public plans.",
      },
      {
        question: "How does Coompass verify organizations?",
        answer:
          "Organizations can be verified through registration checks, documentation review and contact validation, so partners can work with greater confidence.",
      },
      {
        question: "How can I reset my password?",
        answer: "Password recovery is handled on the authenticated platform login flow. If you cannot access your account, contact hello@coompass.org.",
      },
    ],
    company: [
      {
        question: "How can my company participate in volunteering activities?",
        answer:
          "Your company can coordinate partnerships with social organizations, browse missions and invite employees to participate. You can also create volunteering programmes aligned with company priorities.",
      },
      {
        question: "How do I invite employees to join Coompass?",
        answer: "From the company dashboard, use the employee invitation flow to send invitations to team members.",
      },
      {
        question: "How does Coompass support sustainability and ESG reporting?",
        answer:
          "Coompass collects structured social impact information, such as participation, hours, partners and activity records. This information can support broader sustainability, CSR and ESG reporting, particularly the social dimension. Coompass is not an ESG compliance platform, a CSRD reporting solution or a certification provider.",
      },
      {
        question: "Can we customize volunteering opportunities for our employees?",
        answer:
          "Yes. You can work with partner organizations to create volunteering opportunities aligned with company values and employee interests, including private missions for employees.",
      },
      {
        question: "How do we measure the impact of our volunteering efforts?",
        answer:
          "The company dashboard tracks volunteer hours, participation and activity records that teams can use for internal reporting.",
      },
    ],
    organization: [
      {
        question: "How can my nonprofit find corporate partners?",
        answer:
          "Create a profile that presents your mission and needs, then use the platform to start partnership conversations and publish missions that can attract corporate volunteers.",
      },
      {
        question: "How do I create volunteer opportunities?",
        answer: "From the projects area, create a mission and specify skills, time commitment and other relevant details.",
      },
      {
        question: "How does Coompass help with volunteer management?",
        answer: "Coompass helps track volunteer hours, manage applications, assign tasks, recognise contributions and generate activity reports.",
      },
      {
        question: "Can we receive corporate donations through Coompass?",
        answer: "Companies can make donations through the platform, and organizations can create funding campaigns for specific projects or needs.",
      },
      {
        question: "How do we verify volunteer hours?",
        answer: "Administrators can confirm volunteer participation and hours. Volunteers can also upload evidence of participation.",
      },
    ],
    volunteer: [
      {
        question: "How do I find volunteering opportunities?",
        answer: "Browse missions and filter by cause, skills, location, time commitment and other factors that match your availability.",
      },
      {
        question: "How are my volunteer hours tracked?",
        answer: "Hours are tracked when organizations confirm participation. You can view totals and a breakdown by cause in the volunteer dashboard.",
      },
      {
        question: "Can I add volunteering experience from outside Coompass?",
        answer: "Yes. External volunteering can be added to your profile and remains self-reported until verified by the relevant organization.",
      },
      {
        question: "How do I get a certificate for my volunteering?",
        answer: "After completing a mission, you can request a certificate from the organization. Once approved, it is available in your volunteer profile.",
      },
      {
        question: "Can I volunteer remotely or only in person?",
        answer: "Coompass includes in-person and remote opportunities. You can filter missions by type.",
      },
    ],
  } as Record<string, Faq[]>,
  featuresByPersona: {
    company: [
      { id: "dashboard", title: "Dashboard", description: "Overview of your company's impact and volunteer activities." },
      { id: "employees", title: "Employee Management", description: "Track and manage your employees' volunteer hours and impact." },
      { id: "partnerships", title: "Partnerships", description: "Manage partnerships with social organizations and track impact." },
      { id: "reporting", title: "Reporting", description: "Generate structured activity reports that can support internal updates and broader sustainability reporting." },
    ],
    organization: [
      { id: "dashboard", title: "Dashboard", description: "Overview of your organization's volunteer management and partnerships." },
      { id: "volunteers", title: "Volunteer Management", description: "Track volunteers, hours, and skills." },
      { id: "partners", title: "Corporate Partners", description: "Manage corporate partnerships and resources." },
      { id: "projects", title: "Projects", description: "Create and manage volunteer projects and missions." },
    ],
    volunteer: [
      { id: "dashboard", title: "Dashboard", description: "Overview of your volunteer activities and impact." },
      { id: "missions", title: "Missions", description: "Browse and apply for volunteer opportunities." },
      { id: "profile", title: "Profile", description: "Manage your skills, interests, and volunteer history." },
      { id: "certificates", title: "Certificates", description: "View and download your volunteer certificates." },
    ],
  } as Record<string, Feature[]>,
  commonIssues: [
    {
      issue: "I can't log in to my account",
      solution:
        "Try resetting your password. Make sure you're using the correct email address and check your spam folder for reset instructions. If you still can't access your account, contact support.",
      steps: [
        "Click 'Forgot Password' on the login page",
        "Enter the email address associated with your account",
        "Check your email for reset instructions",
        "Create a new password",
      ],
    },
    {
      issue: "My profile changes are not saving",
      solution:
        "This might be due to browser caching issues or temporary connectivity problems. Try refreshing the page, clearing your browser cache, or using a different browser.",
      steps: [
        "Save your changes and refresh the page",
        "Try clearing your browser cache",
        "Check your internet connection",
        "Try using a different browser",
      ],
    },
    {
      issue: "I'm not receiving email notifications",
      solution: "Check your email spam or junk folder. You can also verify your notification settings in your account preferences.",
      steps: [
        "Check your spam/junk folder",
        "Add noreply@coompass.org to your contacts",
        "Check your notification settings in your account",
        "Make sure your email address is correct in your profile",
      ],
    },
  ] as Issue[],
  personaIssues: {
    company: [
      {
        issue: "I can't add employees to my company",
        solution:
          "Make sure you have administrative privileges and that you're entering valid email addresses. There might also be a limit based on your subscription plan.",
        steps: [
          "Verify you have admin permissions",
          "Check that email addresses are correctly formatted",
          "Ensure you haven't reached your plan's employee limit",
          "Try sending invitations one at a time",
        ],
      },
      {
        issue: "Our volunteer hours aren't being counted correctly",
        solution:
          "Hours need to be verified by partner organizations. Check if the hours are pending verification or if there's a data synchronization issue.",
        steps: [
          "Check if hours are pending verification",
          "Contact the partner organization",
          "Verify that missions were properly completed",
          "Contact support if the issue persists",
        ],
      },
    ],
    organization: [
      {
        issue: "Volunteers aren't applying to our missions",
        solution:
          "Your mission might need more visibility or clearer descriptions. Try updating the title, description, and requirements to make it more appealing.",
        steps: [
          "Add compelling photos to your mission",
          "Clearly define the impact volunteers will make",
          "Be specific about time commitment and skills needed",
          "Share the mission on your social media channels",
        ],
      },
      {
        issue: "We can't verify our organization status",
        solution:
          "Organization verification requires specific documentation. Make sure you've submitted all required documents and allow time for the verification process.",
        steps: [
          "Check that you've submitted all required documents",
          "Ensure documents are clear and legible",
          "Verify your organization's legal status is current",
          "Contact support for specific requirements",
        ],
      },
    ],
    volunteer: [
      {
        issue: "My volunteering hours aren't showing up",
        solution:
          "Hours need to be verified by the organization you volunteered with. Contact them if your hours are still pending after a week.",
        steps: [
          "Check if hours are pending verification",
          "Contact the organization directly",
          "Provide any requested evidence of participation",
          "Allow 7-10 days for processing",
        ],
      },
      {
        issue: "I applied for a mission but never heard back",
        solution:
          "Organizations may take time to review applications. You can check your application status or contact the organization directly.",
        steps: [
          "Check your application status in 'My Missions'",
          "Send a polite follow-up message",
          "Consider applying to other similar opportunities",
          "Make sure your profile is complete to improve future applications",
        ],
      },
    ],
  } as Record<string, Issue[]>,
};

const PT = {
  title: "Centro de ajuda",
  subtitle: "Encontre respostas e saiba como tirar o máximo partido da Coompass",
  viewAs: "Ver como",
  categories: "Categorias",
  gettingStarted: "Primeiros passos",
  guides: "Guias de utilização",
  faqs: "Perguntas frequentes",
  features: "Funcionalidades",
  troubleshooting: "Resolução de problemas",
  bookmarks: "Os meus marcadores",
  company: "Empresa",
  nonprofit: "Organização social",
  volunteer: "Voluntário",
  selectPersona: "Selecione um perfil para ver a informação de primeiros passos.",
  gettingStartedTitle: "Primeiros passos na Coompass",
  gettingStartedAs: "Primeiros passos como",
  needMoreHelp: "Precisa de mais ajuda?",
  contactHelp: "Precisa de ajuda com a Coompass? Contacte a nossa equipa em",
  faqTitle: "Perguntas frequentes",
  searchFaqs: "Pesquisar perguntas...",
  noFaqs: "Não foram encontradas perguntas correspondentes à pesquisa.",
  stillQuestions: "Ainda tem perguntas?",
  contactSupport: "Contacte a equipa de apoio",
  featuresTitle: "Guia de funcionalidades",
  howToAccess: "Como aceder",
  accessDashboard: "Aceda à secção Dashboard a partir do menu lateral principal.",
  accessSection: "Aceda à secção {title} a partir do menu lateral principal.",
  keyCapabilities: "Capacidades principais",
  capabilities: ["Consultar e analisar dados", "Gerir relações e atividades", "Gerar relatórios e informação", "Acompanhar o progresso ao longo do tempo"],
  relatedFeatures: "Funcionalidades relacionadas",
  troubleshootingTitle: "Resolução de problemas",
  immediateHelp: "Precisa de ajuda imediata?",
  urgentHelp: "Se estiver a enfrentar um problema urgente, contacte a equipa de apoio através do",
  helpForm: "formulário de ajuda",
  noTroubleshooting: "Não foram encontrados guias de resolução correspondentes à pesquisa.",
  stepsToResolve: "Passos para resolver:",
  stillIssues: "Continua com problemas?",
  supportReady: "Se não encontrou uma solução, a nossa equipa de apoio está disponível para ajudar.",
  contactSupportButton: "Contactar apoio",
  userGuidesTitle: "Guias de utilização",
  stepByStep: "Guias passo a passo",
  videoTutorials: "Tutoriais em vídeo",
  videosSoon: "Os tutoriais em vídeo estarão disponíveis em breve. Volte mais tarde para guias visuais sobre as funcionalidades da Coompass.",
  noGuides: "Não foram encontrados guias correspondentes aos critérios de pesquisa.",
  noBookmarks: "Ainda não existem guias marcados",
  bookmarkedTitle: "Os meus guias marcados",
  bookmarkRemoved: "Marcador removido",
  bookmarkRemovedBody: "O guia foi removido dos seus marcadores.",
  removeBookmark: "Remover marcador",
  invalidPersona: "Erro: foi indicado um tipo de perfil inválido.",
  personaGettingStarted: {
    company: {
      intro:
        "Bem-vindo à Coompass para empresas. A plataforma ajuda a envolver colaboradores no voluntariado e a manter registos estruturados da atividade de impacto social.",
      steps: [
        { title: "Configure o perfil da empresa", description: "Adicione os dados da empresa, o logótipo e a missão para estabelecer a sua presença." },
        { title: "Convide colaboradores", description: "Aumente o impacto convidando membros da equipa a participar nas iniciativas de voluntariado da empresa." },
        { title: "Acompanhe métricas de impacto", description: "Monitorize a participação e a atividade de impacto social através do dashboard de análise." },
      ],
    },
    organization: {
      intro:
        "Bem-vindo à Coompass para organizações sociais. A plataforma liga a sua organização a empresas e voluntários para coordenar programas e reporting.",
      steps: [
        { title: "Complete o perfil da organização", description: "Apresente a missão, as áreas de impacto e as necessidades para atrair potenciais parceiros." },
        { title: "Crie oportunidades de voluntariado", description: "Publique missões e projetos em que voluntários empresariais possam participar." },
        { title: "Ligue-se a empresas", description: "Explore e estabeleça parcerias com empresas alinhadas com a sua missão." },
        { title: "Acompanhe o envolvimento de voluntários", description: "Monitorize horas de voluntariado, métricas de impacto e gere relatórios para stakeholders." },
      ],
    },
    volunteer: {
      intro:
        "Bem-vindo à Coompass para voluntários. Descubra formas de contribuir com competências e tempo para causas que lhe interessam.",
      steps: [
        { title: "Descubra missões", description: "Consulte e filtre oportunidades de voluntariado que correspondam aos seus interesses." },
        { title: "Acompanhe o seu impacto", description: "Monitorize horas de voluntariado, desenvolvimento de competências e contributo global." },
        { title: "Ligue-se a organizações", description: "Siga organizações sociais e construa relações para oportunidades contínuas de voluntariado." },
      ],
    },
  } as Record<string, { intro: string; steps: Step[] }>,
  faqsByPersona: {
    general: [
      {
        question: "O que é a Coompass?",
        answer:
          "A Coompass é uma plataforma de gestão de impacto social. Ajuda empresas, organizações sociais e voluntários a coordenar programas, participação e reporting.",
      },
      {
        question: "Como crio uma conta?",
        answer:
          "A criação de conta acontece na plataforma autenticada da Coompass. A partir do website público, use Marcar demonstração ou Contacte-nos se precisar de ajuda para começar.",
      },
      {
        question: "A Coompass é gratuita?",
        answer: "A Coompass oferece planos gratuitos e pagos consoante o público. Consulte a página de Preços para os planos públicos atuais.",
      },
      {
        question: "Como verifica a Coompass as organizações?",
        answer:
          "As organizações podem ser verificadas através de controlos de registo, revisão de documentação e validação de contactos, para que os parceiros trabalhem com maior confiança.",
      },
      {
        question: "Como recupero a palavra-passe?",
        answer: "A recuperação da palavra-passe é feita no fluxo de início de sessão da plataforma autenticada. Se não conseguir aceder à conta, contacte hello@coompass.org.",
      },
    ],
    company: [
      {
        question: "Como pode a minha empresa participar em atividades de voluntariado?",
        answer:
          "A empresa pode coordenar parcerias com organizações sociais, consultar missões e convidar colaboradores a participar. Também pode criar programas de voluntariado alinhados com as prioridades da empresa.",
      },
      {
        question: "Como convido colaboradores para a Coompass?",
        answer: "A partir do dashboard da empresa, use o fluxo de convite de colaboradores para enviar convites aos membros da equipa.",
      },
      {
        question: "Como apoia a Coompass o reporting de sustentabilidade e ESG?",
        answer:
          "A Coompass recolhe informação estruturada de impacto social, como participação, horas, parceiros e registos de atividade. Esta informação pode apoiar o reporting mais amplo de sustentabilidade, CSR e ESG, em particular na dimensão social. A Coompass não é uma plataforma de conformidade ESG, uma solução de reporting CSRD nem um prestador de certificação.",
      },
      {
        question: "Podemos personalizar oportunidades de voluntariado para os colaboradores?",
        answer:
          "Sim. Pode trabalhar com organizações parceiras para criar oportunidades de voluntariado alinhadas com os valores da empresa e os interesses dos colaboradores, incluindo missões privadas para a equipa.",
      },
      {
        question: "Como medimos o impacto dos nossos esforços de voluntariado?",
        answer:
          "O dashboard da empresa acompanha horas de voluntariado, participação e registos de atividade que as equipas podem usar no reporting interno.",
      },
    ],
    organization: [
      {
        question: "Como pode a minha organização social encontrar parceiros empresariais?",
        answer:
          "Crie um perfil que apresente a missão e as necessidades, depois use a plataforma para iniciar conversas de parceria e publicar missões que possam atrair voluntários empresariais.",
      },
      {
        question: "Como crio oportunidades de voluntariado?",
        answer: "Na área de projetos, crie uma missão e indique competências, disponibilidade e outros detalhes relevantes.",
      },
      {
        question: "Como ajuda a Coompass na gestão de voluntariado?",
        answer: "A Coompass ajuda a acompanhar horas de voluntariado, gerir candidaturas, atribuir tarefas, reconhecer contributos e gerar relatórios de atividade.",
      },
      {
        question: "Podemos receber donativos empresariais através da Coompass?",
        answer: "As empresas podem fazer donativos através da plataforma, e as organizações podem criar campanhas de financiamento para projetos ou necessidades específicas.",
      },
      {
        question: "Como verificamos as horas de voluntariado?",
        answer: "Os administradores podem confirmar a participação e as horas dos voluntários. Os voluntários também podem carregar evidência da participação.",
      },
    ],
    volunteer: [
      {
        question: "Como encontro oportunidades de voluntariado?",
        answer: "Consulte missões e filtre por causa, competências, localização, disponibilidade e outros fatores.",
      },
      {
        question: "Como são acompanhadas as minhas horas de voluntariado?",
        answer: "As horas são acompanhadas quando as organizações confirmam a participação. Pode ver os totais e a distribuição por causa no dashboard de voluntário.",
      },
      {
        question: "Posso adicionar experiência de voluntariado fora da Coompass?",
        answer: "Sim. O voluntariado externo pode ser adicionado ao perfil e permanece autodeclarado até ser verificado pela organização relevante.",
      },
      {
        question: "Como obtenho um certificado do meu voluntariado?",
        answer: "Depois de concluir uma missão, pode pedir um certificado à organização. Após aprovação, fica disponível no perfil de voluntário.",
      },
      {
        question: "Posso fazer voluntariado remoto ou apenas presencial?",
        answer: "A Coompass inclui oportunidades presenciais e remotas. Pode filtrar missões por tipo.",
      },
    ],
  } as Record<string, Faq[]>,
  featuresByPersona: {
    company: [
      { id: "dashboard", title: "Dashboard", description: "Visão geral do impacto da empresa e das atividades de voluntariado." },
      { id: "employees", title: "Gestão de colaboradores", description: "Acompanhe e gira as horas de voluntariado e o impacto dos colaboradores." },
      { id: "partnerships", title: "Parcerias", description: "Gira parcerias com organizações sociais e acompanhe o impacto." },
      { id: "reporting", title: "Reporting", description: "Gere relatórios estruturados de atividade que podem apoiar atualizações internas e o reporting de sustentabilidade mais amplo." },
    ],
    organization: [
      { id: "dashboard", title: "Dashboard", description: "Visão geral da gestão de voluntariado e das parcerias da organização." },
      { id: "volunteers", title: "Gestão de voluntariado", description: "Acompanhe voluntários, horas e competências." },
      { id: "partners", title: "Parceiros empresariais", description: "Gira parcerias e recursos empresariais." },
      { id: "projects", title: "Projetos", description: "Crie e gira projetos e missões de voluntariado." },
    ],
    volunteer: [
      { id: "dashboard", title: "Dashboard", description: "Visão geral das suas atividades de voluntariado e do impacto." },
      { id: "missions", title: "Missões", description: "Consulte e candidate-se a oportunidades de voluntariado." },
      { id: "profile", title: "Perfil", description: "Gira competências, interesses e histórico de voluntariado." },
      { id: "certificates", title: "Certificados", description: "Consulte e descarregue os seus certificados de voluntariado." },
    ],
  } as Record<string, Feature[]>,
  commonIssues: [
    {
      issue: "Não consigo iniciar sessão na minha conta",
      solution:
        "Tente recuperar a palavra-passe. Confirme que está a usar o endereço de email correto e verifique a pasta de spam. Se continuar sem acesso, contacte o apoio.",
      steps: [
        "Clique em 'Esqueci-me da palavra-passe' na página de início de sessão",
        "Introduza o endereço de email associado à conta",
        "Verifique o email com as instruções de recuperação",
        "Crie uma nova palavra-passe",
      ],
    },
    {
      issue: "As alterações ao perfil não estão a ser guardadas",
      solution:
        "Isto pode dever-se a cache do browser ou a problemas temporários de ligação. Tente atualizar a página, limpar a cache ou usar outro browser.",
      steps: [
        "Guarde as alterações e atualize a página",
        "Tente limpar a cache do browser",
        "Verifique a ligação à internet",
        "Tente usar outro browser",
      ],
    },
    {
      issue: "Não estou a receber notificações por email",
      solution: "Verifique a pasta de spam. Também pode confirmar as definições de notificação nas preferências da conta.",
      steps: [
        "Verifique a pasta de spam",
        "Adicione noreply@coompass.org aos contactos",
        "Verifique as definições de notificação da conta",
        "Confirme que o endereço de email do perfil está correto",
      ],
    },
  ] as Issue[],
  personaIssues: {
    company: [
      {
        issue: "Não consigo adicionar colaboradores à empresa",
        solution:
          "Confirme que tem privilégios de administração e que está a introduzir endereços de email válidos. Pode também existir um limite associado ao plano.",
        steps: [
          "Verifique se tem permissões de administração",
          "Confirme que os endereços de email estão bem formatados",
          "Confirme que não atingiu o limite de colaboradores do plano",
          "Tente enviar os convites um a um",
        ],
      },
      {
        issue: "As horas de voluntariado não estão a ser contabilizadas corretamente",
        solution:
          "As horas precisam de ser verificadas pelas organizações parceiras. Confirme se estão pendentes de verificação ou se existe um problema de sincronização.",
        steps: [
          "Verifique se as horas estão pendentes de verificação",
          "Contacte a organização parceira",
          "Confirme que as missões foram concluídas corretamente",
          "Contacte o apoio se o problema persistir",
        ],
      },
    ],
    organization: [
      {
        issue: "Os voluntários não se estão a candidatar às nossas missões",
        solution:
          "A missão pode precisar de mais visibilidade ou de descrições mais claras. Atualize o título, a descrição e os requisitos.",
        steps: [
          "Adicione fotografias apelativas à missão",
          "Defina com clareza o impacto que os voluntários vão criar",
          "Seja específico quanto à disponibilidade e às competências necessárias",
          "Partilhe a missão nos canais de redes sociais",
        ],
      },
      {
        issue: "Não conseguimos verificar o estado da organização",
        solution:
          "A verificação da organização exige documentação específica. Confirme que submeteu todos os documentos necessários e aguarde o processo de verificação.",
        steps: [
          "Confirme que submeteu todos os documentos necessários",
          "Confirme que os documentos estão claros e legíveis",
          "Verifique se o estado legal da organização está atualizado",
          "Contacte o apoio para requisitos específicos",
        ],
      },
    ],
    volunteer: [
      {
        issue: "As minhas horas de voluntariado não aparecem",
        solution:
          "As horas precisam de ser verificadas pela organização com quem fez voluntariado. Contacte-a se as horas continuarem pendentes após uma semana.",
        steps: [
          "Verifique se as horas estão pendentes de verificação",
          "Contacte diretamente a organização",
          "Forneça a evidência de participação que for pedida",
          "Aguarde 7 a 10 dias para o processamento",
        ],
      },
      {
        issue: "Candidatei-me a uma missão e não recebi resposta",
        solution:
          "As organizações podem demorar a analisar candidaturas. Pode consultar o estado da candidatura ou contactar diretamente a organização.",
        steps: [
          "Consulte o estado da candidatura em 'As minhas missões'",
          "Envie uma mensagem de seguimento educada",
          "Considere candidatar-se a outras oportunidades semelhantes",
          "Confirme que o perfil está completo para melhorar futuras candidaturas",
        ],
      },
    ],
  } as Record<string, Issue[]>,
};

export function getHelpCopy(locale: SiteLocale) {
  return pickLocale(locale, EN, PT);
}

export function helpPersonaKey(persona: PersonaType | null): string {
  if (persona === "organization") return "organization";
  if (persona === "volunteer") return "volunteer";
  return "company";
}
