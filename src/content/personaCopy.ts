import type { SiteLocale } from "@/i18n/locale";
import { pickLocale } from "@/i18n/locale";

const COMPANIES_EN = {
  heroTitle: "Social impact management for company teams.",
  heroDescription:
    "Coompass helps companies engage employees, run volunteering, collaborate with nonprofit partners and keep structured records for reporting.",
  featureTitle: "Less complexity. More action.",
  features: [
    {
      title: "Program automation",
      description: "Reduce administrative overhead with structured workflows, reminders and standardized records.",
      iconAlt: "Program automation icon",
    },
    {
      title: "Employee experience",
      description: "Give teams an easy way to discover opportunities and register participation in one place.",
      iconAlt: "Employee experience icon",
    },
    {
      title: "Impact visibility",
      description: "Track volunteer activity and engagement trends with practical dashboards for decision-making.",
      iconAlt: "Impact visibility icon",
    },
  ],
  platformSectionTitle: "The Infrastructure for Corporate Impact",
  platformSectionSubtitle:
    "One connected flow for volunteering, partnerships, and reporting, so teams spend less time on admin and more time on outcomes.",
  platformHubLogoAlt: "Coompass compass logo",
  platformFeatures: [
    {
      title: "Employee Engagement Hub",
      description:
        "Boost team morale and retention by enabling employees to participate in causes aligned with their values, skills, and interests.",
      tag: "Employee participation",
      previewImageAlt: "Employee engagement icon",
    },
    {
      title: "Social impact indicators",
      description: "Track participation and social impact activity, then share structured updates with internal stakeholders.",
      tag: "Activity reporting",
      previewImageAlt: "Social impact indicators icon",
    },
    {
      title: "Mission Builder",
      description:
        "Create custom volunteering missions aligned with your company values and the UN Sustainable Development Goals.",
      tag: "Customizable templates",
      previewImageAlt: "Mission builder icon",
    },
    {
      title: "Partnership Ecosystem",
      description:
        "Coordinate with nonprofit partners and service providers on initiatives that align with your company's priorities.",
      tag: "Partner collaboration",
      previewImageAlt: "Partnership network icon",
    },
    {
      title: "Recognition & Rewards",
      description:
        "Celebrate employee contributions with badges, certificates, and leaderboards that showcase individual and team impact across your organization.",
      tag: "Gamified engagement",
      previewImageAlt: "Recognition and rewards icon",
    },
    {
      title: "Impact Verification",
      description: "Measure and report social impact with transparent data, verified activities, and easy-to-share reports.",
      tag: "Activity records",
      previewImageAlt: "Impact verification icon",
    },
    {
      title: "Program Management",
      description:
        "Organize company-wide volunteering days and team-building activities with our intuitive scheduling and project management tools.",
      tag: "Integrated calendar",
      previewImageAlt: "Program management icon",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Gain actionable insights from comprehensive reports and visualizations showing the impact of your CSR initiatives across regions, teams, and causes.",
      tag: "Custom reporting",
      previewImageAlt: "Analytics dashboard icon",
    },
  ],
  relatedTitle: "Related commercial solutions",
  relatedBody: "Company teams often start with a specific operating need.",
  relatedLinks: [
    { href: "/solutions/corporate-volunteering", label: "Corporate volunteering software" },
    { href: "/solutions/nonprofit-partnerships", label: "Nonprofit partnership software" },
    { href: "/solutions/social-impact-reporting", label: "Social impact measurement and reporting" },
  ],
  ctaTitle: "See Coompass in action for your company",
  ctaDescription: "Book a demo focused on volunteering, employee engagement, partner collaboration and reporting needs.",
  howTitle: "How It Works",
  howBody:
    "Our platform helps organizations structure, activate, and measure their social impact programs from strategy to reporting.",
  howSteps: [
    "Set up your company profile and programme goals",
    "Connect with nonprofit partners and service providers",
    "Create missions aligned with your company values",
    "Enable employees to participate based on their skills and interests",
    "Track impact through transparent activity records and verified participation",
    "Generate structured reports for internal teams and stakeholders",
  ],
  howAlt:
    "Volunteers packing donation boxes with impact metrics for volunteer hours, employees, and beneficiaries",
  customTitle: "Need a custom solution?",
  customBody:
    "For organizations with specific requirements, we can design a tailored solution aligned with your goals, workflows, and impact strategy.",
  csrVisualEyebrow: "CSR structure",
  csrVisualTitle: "Program framework",
  csrSteps: [
    { step: "01", title: "Program design", detail: "Goals, scope, and local priorities" },
    { step: "02", title: "Implementation", detail: "Partners, delivery, and coordination" },
    { step: "03", title: "Reporting", detail: "Benchmarks, disclosure, and review" },
  ],
  csrTitle: "Explore CSR Program Design and Benchmarks",
  csrBody:
    "Explore how structured CSR programs are designed and implemented in your local area. Review practical guidelines and industry benchmarks through trusted global resources such as Investopedia's Corporate Social Responsibility Overview and IBM's Thought Leadership on CSR.",
  csrInvestopedia: "Read Investopedia Overview",
  csrIbm: "Read IBM CSR Insights",
};

const COMPANIES_PT = {
  heroTitle: "Gestão de impacto social para equipas empresariais.",
  heroDescription:
    "A Coompass ajuda as empresas a envolver colaboradores, gerir voluntariado, colaborar com organizações sociais parceiras e manter registos estruturados para reporting.",
  featureTitle: "Menos complexidade. Mais ação.",
  features: [
    {
      title: "Automação de programas",
      description: "Reduza a carga administrativa com fluxos estruturados, lembretes e registos padronizados.",
      iconAlt: "Ícone de automação de programas",
    },
    {
      title: "Experiência dos colaboradores",
      description: "Dê às equipas uma forma simples de descobrir oportunidades e registar participação num só sítio.",
      iconAlt: "Ícone de experiência dos colaboradores",
    },
    {
      title: "Visibilidade de impacto",
      description: "Acompanhe a atividade de voluntariado e as tendências de envolvimento com dashboards práticos para decisão.",
      iconAlt: "Ícone de visibilidade de impacto",
    },
  ],
  platformSectionTitle: "A infraestrutura para o impacto empresarial",
  platformSectionSubtitle:
    "Um fluxo ligado para voluntariado, parcerias e reporting, para que as equipas passem menos tempo em tarefas administrativas e mais tempo nos resultados.",
  platformHubLogoAlt: "Logótipo da bússola Coompass",
  platformFeatures: [
    {
      title: "Hub de envolvimento dos colaboradores",
      description:
        "Reforce a motivação e a retenção ao permitir que os colaboradores participem em causas alinhadas com os seus valores, competências e interesses.",
      tag: "Participação dos colaboradores",
      previewImageAlt: "Ícone de envolvimento dos colaboradores",
    },
    {
      title: "Indicadores de impacto social",
      description:
        "Acompanhe a participação e a atividade de impacto social e partilhe atualizações estruturadas com stakeholders internos.",
      tag: "Reporting de atividade",
      previewImageAlt: "Ícone de indicadores de impacto social",
    },
    {
      title: "Construtor de missões",
      description:
        "Crie missões de voluntariado à medida, alinhadas com os valores da empresa e com os Objetivos de Desenvolvimento Sustentável da ONU.",
      tag: "Modelos personalizáveis",
      previewImageAlt: "Ícone do construtor de missões",
    },
    {
      title: "Ecossistema de parcerias",
      description:
        "Coordene com organizações sociais parceiras e prestadores de serviços em iniciativas alinhadas com as prioridades da empresa.",
      tag: "Colaboração com parceiros",
      previewImageAlt: "Ícone de rede de parcerias",
    },
    {
      title: "Reconhecimento e recompensas",
      description:
        "Celebre o contributo dos colaboradores com distintivos, certificados e tabelas de classificação que mostram o impacto individual e de equipa.",
      tag: "Envolvimento gamificado",
      previewImageAlt: "Ícone de reconhecimento e recompensas",
    },
    {
      title: "Verificação de impacto",
      description: "Meça e reporte impacto social com dados transparentes, atividades verificadas e relatórios fáceis de partilhar.",
      tag: "Registos de atividade",
      previewImageAlt: "Ícone de verificação de impacto",
    },
    {
      title: "Gestão de programas",
      description:
        "Organize dias de voluntariado da empresa e atividades de team building com ferramentas de calendarização e gestão de projetos.",
      tag: "Calendário integrado",
      previewImageAlt: "Ícone de gestão de programas",
    },
    {
      title: "Dashboard de análise",
      description:
        "Obtenha informação acionável a partir de relatórios e visualizações sobre o impacto das iniciativas de responsabilidade social por regiões, equipas e causas.",
      tag: "Reporting à medida",
      previewImageAlt: "Ícone do dashboard de análise",
    },
  ],
  relatedTitle: "Soluções comerciais relacionadas",
  relatedBody: "As equipas empresariais começam muitas vezes por uma necessidade operacional específica.",
  relatedLinks: [
    { href: "/solutions/corporate-volunteering", label: "Software de voluntariado empresarial" },
    { href: "/solutions/nonprofit-partnerships", label: "Software de gestão de parcerias sociais" },
    { href: "/solutions/social-impact-reporting", label: "Medição e reporting de impacto social" },
  ],
  ctaTitle: "Veja a Coompass em ação na sua empresa",
  ctaDescription:
    "Marque uma demonstração centrada em voluntariado, envolvimento dos colaboradores, colaboração com parceiros e necessidades de reporting.",
  howTitle: "Como funciona",
  howBody:
    "A plataforma ajuda as organizações a estruturar, ativar e medir os seus programas de impacto social, da estratégia ao reporting.",
  howSteps: [
    "Configure o perfil da empresa e os objetivos do programa",
    "Ligue-se a organizações sociais parceiras e prestadores de serviços",
    "Crie missões alinhadas com os valores da empresa",
    "Permita que os colaboradores participem com base nas suas competências e interesses",
    "Acompanhe o impacto através de registos transparentes de atividade e participação verificada",
    "Gere relatórios estruturados para equipas internas e stakeholders",
  ],
  howAlt: "Voluntários a embalar caixas de donativos com métricas de horas, colaboradores e beneficiários",
  customTitle: "Precisa de uma solução à medida?",
  customBody:
    "Para organizações com requisitos específicos, podemos desenhar uma solução adaptada aos seus objetivos, fluxos de trabalho e estratégia de impacto.",
  csrVisualEyebrow: "Estrutura de CSR",
  csrVisualTitle: "Enquadramento do programa",
  csrSteps: [
    { step: "01", title: "Desenho do programa", detail: "Objetivos, âmbito e prioridades locais" },
    { step: "02", title: "Implementação", detail: "Parceiros, execução e coordenação" },
    { step: "03", title: "Reporting", detail: "Referências, divulgação e revisão" },
  ],
  csrTitle: "Explore o desenho e as referências de programas de CSR",
  csrBody:
    "Explore como os programas estruturados de responsabilidade social são desenhados e implementados. Consulte orientações práticas e referências de mercado através de recursos globais de confiança, como a visão geral de Responsabilidade Social Empresarial da Investopedia e a análise da IBM sobre CSR.",
  csrInvestopedia: "Ler a visão geral da Investopedia",
  csrIbm: "Ler a análise da IBM sobre CSR",
};

const NONPROFITS_EN = {
  heroTitle: "Coordinate your programs and impact from one single place.",
  heroDescription:
    "Coompass helps nonprofits organize field activity, partner collaboration and volunteer operations with traceable and reliable data.",
  featureTitle: "The Solution for Nonprofit Program Management.",
  featureSubtitle:
    "Built for nonprofits, our tools and management resources help organizations streamline their work, embrace digital transformation, and increase their impact with flexible, scalable solutions that adapt to their needs.",
  features: [
    {
      title: "Volunteer coordination",
      iconAlt: "Volunteer coordination icon",
      description: "Track assignments, hours and progress with a clear, shared workflow for your team.",
    },
    {
      title: "Program management",
      iconAlt: "Program management icon",
      description: "Organize activities, beneficiaries and milestones with better consistency across initiatives.",
    },
    {
      title: "Reporting clarity",
      iconAlt: "Reporting clarity icon",
      description: "Provide reliable program updates backed by activity and participation evidence.",
    },
  ],
  resultsSectionTitle: "Get Powerful Results.",
  resultsImageAlt: "Coompass nonprofit results overview",
  processSectionTitle: "How It Works",
  processSectionDescription: "See how a nonprofit can use Coompass to coordinate volunteers, partners and reporting.",
  processSteps: [
    { number: 1, title: "Sign up and create your organization's public profile." },
    { number: 2, title: "Post new projects or missions with your current needs." },
    { number: 3, title: "Respond to companies or volunteers who apply to help." },
    { number: 4, title: "Track volunteer involvement and manage partners." },
    { number: 5, title: "Download reports anytime to share your impact." },
    { number: 6, title: "Share activity updates with partners and supporters." },
  ],
  relatedTitle: "Related commercial solutions",
  relatedLinks: [
    { href: "/solutions/volunteer-management", label: "Volunteer management software" },
    { href: "/solutions/social-impact-management", label: "Social impact management software" },
  ],
  ctaTitle: "See how Coompass supports your nonprofit",
  ctaDescription: "Book a walkthrough of the nonprofit workflow and reporting model aligned to your mission delivery.",
};

const NONPROFITS_PT = {
  heroTitle: "Coordene os seus programas e o impacto a partir de um só sítio.",
  heroDescription:
    "A Coompass ajuda as organizações sociais a organizar a atividade no terreno, a colaboração com parceiros e as operações de voluntariado com dados rastreáveis e fiáveis.",
  featureTitle: "A solução para a gestão de programas de organizações sociais.",
  featureSubtitle:
    "Pensadas para organizações sociais, as ferramentas e os recursos de gestão ajudam a simplificar o trabalho, a avançar na transformação digital e a aumentar o impacto com soluções flexíveis e escaláveis.",
  features: [
    {
      title: "Coordenação de voluntários",
      iconAlt: "Ícone de coordenação de voluntários",
      description: "Acompanhe atribuições, horas e progresso com um fluxo claro e partilhado pela equipa.",
    },
    {
      title: "Gestão de programas",
      iconAlt: "Ícone de gestão de programas",
      description: "Organize atividades, beneficiários e marcos com maior consistência entre iniciativas.",
    },
    {
      title: "Clareza no reporting",
      iconAlt: "Ícone de clareza no reporting",
      description: "Apresente atualizações fiáveis do programa, suportadas por evidência de atividade e participação.",
    },
  ],
  resultsSectionTitle: "Resultados com visibilidade.",
  resultsImageAlt: "Visão geral de resultados de organizações sociais na Coompass",
  processSectionTitle: "Como funciona",
  processSectionDescription:
    "Veja como uma organização social pode usar a Coompass para coordenar voluntários, parceiros e reporting.",
  processSteps: [
    { number: 1, title: "Registe-se e crie o perfil público da organização." },
    { number: 2, title: "Publique novos projetos ou missões com as necessidades atuais." },
    { number: 3, title: "Responda a empresas ou voluntários que se candidatem a ajudar." },
    { number: 4, title: "Acompanhe o envolvimento de voluntários e gira parceiros." },
    { number: 5, title: "Descarregue relatórios a qualquer momento para partilhar o impacto." },
    { number: 6, title: "Partilhe atualizações de atividade com parceiros e apoiantes." },
  ],
  relatedTitle: "Soluções comerciais relacionadas",
  relatedLinks: [
    { href: "/solutions/volunteer-management", label: "Software de gestão de voluntariado" },
    { href: "/solutions/social-impact-management", label: "Software de gestão de impacto social" },
  ],
  ctaTitle: "Veja como a Coompass apoia a sua organização social",
  ctaDescription: "Marque uma demonstração do fluxo de trabalho e do modelo de reporting alinhados com a missão.",
};

const UNIVERSITIES_EN = {
  heroTitle: "Mobilize students, faculty and community\nimpact programs",
  heroDescription:
    "Coompass helps universities and schools coordinate volunteering, partnerships and social initiatives with better visibility and execution consistency.",
  featureTitle: "Built for education-led impact programs",
  features: [
    { title: "Program coordination", description: "Organize initiatives, timelines and ownership across campus teams and partners." },
    { title: "Participation tracking", description: "Monitor student and staff engagement with practical participation and hour records." },
    { title: "Outcome reporting", description: "Create clear impact summaries for stakeholders, accreditation and institutional goals." },
  ],
  afterFeaturesAsideTitle: "Tell us your interest. We match it.",
  afterFeaturesAsideBody:
    "Coompass matches students with civic engagement opportunities based on their interests, skills, and availability, helping them track hours, earn points, and build a verified record of community impact.",
  afterFeaturesAsideImageAlt: "Students reviewing civic engagement metrics on a laptop",
  ctaTitle: "See Coompass for your Institution",
  ctaDescription: "Book a walkthrough focused on your school or university social impact priorities.",
  bannerLive: "Live programme",
  bannerSchool: "ISEG Lisbon",
  bannerTitle: "Civic Scholar Programme",
  bannerBody:
    "ISEG publicly describes Coompass as the technology platform supporting this civic engagement and recognition programme for Master's students.",
  bannerDetails: "Programme details",
  bannerNewTab: " (opens in new tab)",
  researchTitle: "Research & Evidence",
  researchBody:
    "Explore academic and institutional research on how universities can strengthen civic engagement, student development and measurable community impact.",
  readArticle: "Read article",
  articleNewTab: " (opens in new tab)",
};

const UNIVERSITIES_PT = {
  heroTitle: "Mobilize estudantes, docentes e programas\nde impacto comunitário",
  heroDescription:
    "A Coompass ajuda universidades e escolas a coordenar voluntariado, parcerias e iniciativas sociais com melhor visibilidade e consistência de execução.",
  featureTitle: "Pensada para programas de impacto liderados pela educação",
  features: [
    {
      title: "Coordenação de programas",
      description: "Organize iniciativas, calendários e responsabilidades entre equipas do campus e parceiros.",
    },
    {
      title: "Acompanhamento da participação",
      description: "Acompanhe o envolvimento de estudantes e colaboradores com registos práticos de participação e horas.",
    },
    {
      title: "Reporting de resultados",
      description: "Crie sínteses claras de impacto para stakeholders, acreditação e objetivos institucionais.",
    },
  ],
  afterFeaturesAsideTitle: "Diga-nos o seu interesse. Nós fazemos a correspondência.",
  afterFeaturesAsideBody:
    "A Coompass associa estudantes a oportunidades de envolvimento cívico com base nos seus interesses, competências e disponibilidade, ajudando-os a acompanhar horas, obter pontos e construir um registo verificado de impacto comunitário.",
  afterFeaturesAsideImageAlt: "Estudantes a analisar métricas de envolvimento cívico num portátil",
  ctaTitle: "Veja a Coompass para a sua instituição",
  ctaDescription: "Marque uma demonstração centrada nas prioridades de impacto social da sua escola ou universidade.",
  bannerLive: "Programa em curso",
  bannerSchool: "ISEG Lisboa",
  bannerTitle: "Civic Scholar Programme",
  bannerBody:
    "O ISEG descreve publicamente a Coompass como a plataforma tecnológica que apoia este programa de envolvimento cívico e reconhecimento para estudantes de mestrado.",
  bannerDetails: "Detalhes do programa",
  bannerNewTab: " (abre num novo separador)",
  researchTitle: "Investigação e evidência",
  researchBody:
    "Explore investigação académica e institucional sobre a forma como as universidades podem reforçar o envolvimento cívico, o desenvolvimento dos estudantes e o impacto comunitário mensurável.",
  readArticle: "Ler artigo",
  articleNewTab: " (abre num novo separador)",
};

const MUNICIPALITIES_EN = {
  eyebrow: "MUNICIPAL IMPACT PLATFORM",
  heroTitle: "Bridge the gap between public resources\nand community needs",
  heroDescription: "Coordinate local stakeholders, activate social programs, and track impact across the territory with real-time data.",
  ctaTitle: "Directly target local community needs",
  ctaDescription: "Book a walkthrough focused on your local priorities, operational needs and transparency goals.",
  territorialTitle: "Unlocking Public-Private Resources",
  territorialBody:
    "Coompass helps municipalities design strategic philanthropy programs, coordinate social impact across the territory, activate local stakeholders, and measure impact with real-time information.",
  features: [
    {
      title: "Strategic philanthropy",
      description:
        "Design and manage social investment programs aligned with municipal priorities, local needs, and measurable outcomes.",
    },
    {
      title: "Local coordination",
      description:
        "Connect nonprofits, schools, companies, young volunteers, donations, and resources across the territory in one shared platform.",
    },
    {
      title: "Impact intelligence",
      description:
        "Monitor initiatives, beneficiaries, stock, volunteering, and results with real-time information always available at your fingertips.",
    },
  ],
  tabsAria: "Territorial impact capabilities",
  tabs: [
    {
      id: "strategic-planning",
      label: "Strategic planning",
      title: "Strategic Social Responsibility Planning",
      description:
        "Turn scattered initiatives into a clear municipal impact strategy. Coompass helps municipalities map local priorities, define measurable goals, and align social responsibility actions with territorial needs.",
      imageAlt: "Municipal team reviewing social impact priorities",
    },
    {
      id: "coordination",
      label: "Coordination",
      title: "Stakeholder & Community Coordination",
      description:
        "Connect municipalities, nonprofits, schools, companies, residents, and volunteers in one shared platform. Coordinate projects, assign responsibilities, and activate the local ecosystem more efficiently.",
      imageAlt: "Municipal staff reviewing community impact dashboard on a laptop",
    },
    {
      id: "environment",
      label: "Environment",
      title: "Environmental & Circular Economy Activation",
      description:
        "Launch and manage practical initiatives such as environmental volunteering, donation redistribution, stock management, reuse programs, and community awareness campaigns across the territory.",
      imageAlt: "Community environmental and donation redistribution program",
    },
    {
      id: "impact-reporting",
      label: "Impact reporting",
      title: "Impact Measurement & Public Reporting",
      description:
        "Track initiatives, volunteers, beneficiaries, partners, donations, and resources in real time. Generate clear dashboards and reports to support decision-making, transparency, and public communication.",
      imageAlt: "Impact Report 2026 cover showing communities supported, local partners, and initiatives delivered",
    },
  ],
  csrEyebrow: "European CSR context",
  csrTitle: "From ambition to action",
  csrBody1:
    "CSR Europe's Business Manifesto 2024–2029 calls for a just industrial transition built on collaboration, meaningful disclosure, inclusive prosperity, and stronger links between business, society, and sustainability.",
  csrBody2:
    "Coompass helps municipalities respond to this shift by turning social responsibility, sustainability, and community programs into structured, measurable, and reportable action. Local governments can move beyond isolated initiatives and build a practical operating system for local impact.",
  csrLink: "Read CSR Europe's Manifesto",
  csrNote: "External reference only. Not a partnership or endorsement.",
};

const MUNICIPALITIES_PT = {
  eyebrow: "PLATAFORMA DE IMPACTO MUNICIPAL",
  heroTitle: "Aproxime os recursos públicos\ndas necessidades da comunidade",
  heroDescription:
    "Coordene stakeholders locais, ative programas sociais e acompanhe o impacto no território com dados em tempo real.",
  ctaTitle: "Responda diretamente às necessidades da comunidade local",
  ctaDescription: "Marque uma demonstração centrada nas prioridades locais, nas necessidades operacionais e nos objetivos de transparência.",
  territorialTitle: "Desbloquear recursos públicos e privados",
  territorialBody:
    "A Coompass ajuda os municípios a desenhar programas de investimento social, coordenar o impacto social no território, ativar stakeholders locais e medir o impacto com informação em tempo real.",
  features: [
    {
      title: "Investimento social estratégico",
      description:
        "Desenhe e gira programas de investimento social alinhados com as prioridades municipais, as necessidades locais e resultados mensuráveis.",
    },
    {
      title: "Coordenação local",
      description:
        "Ligue organizações sociais, escolas, empresas, jovens voluntários, donativos e recursos do território numa plataforma partilhada.",
    },
    {
      title: "Inteligência de impacto",
      description:
        "Acompanhe iniciativas, beneficiários, stocks, voluntariado e resultados com informação em tempo real.",
    },
  ],
  tabsAria: "Capacidades de impacto territorial",
  tabs: [
    {
      id: "strategic-planning",
      label: "Planeamento estratégico",
      title: "Planeamento estratégico de responsabilidade social",
      description:
        "Transforme iniciativas dispersas numa estratégia municipal de impacto clara. A Coompass ajuda os municípios a mapear prioridades locais, definir objetivos mensuráveis e alinhar ações de responsabilidade social com as necessidades do território.",
      imageAlt: "Equipa municipal a rever prioridades de impacto social",
    },
    {
      id: "coordination",
      label: "Coordenação",
      title: "Coordenação de stakeholders e da comunidade",
      description:
        "Ligue municípios, organizações sociais, escolas, empresas, residentes e voluntários numa plataforma partilhada. Coordene projetos, atribua responsabilidades e ative o ecossistema local com mais eficiência.",
      imageAlt: "Técnicos municipais a rever o dashboard de impacto comunitário num portátil",
    },
    {
      id: "environment",
      label: "Ambiente",
      title: "Ativação ambiental e de economia circular",
      description:
        "Lance e gira iniciativas práticas como voluntariado ambiental, redistribuição de donativos, gestão de stocks, programas de reutilização e campanhas de sensibilização no território.",
      imageAlt: "Programa comunitário ambiental e de redistribuição de donativos",
    },
    {
      id: "impact-reporting",
      label: "Reporting de impacto",
      title: "Medição de impacto e reporting público",
      description:
        "Acompanhe iniciativas, voluntários, beneficiários, parceiros, donativos e recursos em tempo real. Gere dashboards e relatórios claros para apoiar a decisão, a transparência e a comunicação pública.",
      imageAlt: "Capa do Relatório de Impacto 2026 com comunidades apoiadas, parceiros locais e iniciativas realizadas",
    },
  ],
  csrEyebrow: "Contexto europeu de CSR",
  csrTitle: "Da ambição à ação",
  csrBody1:
    "O Business Manifesto 2024–2029 da CSR Europe apela a uma transição industrial justa, assente na colaboração, na divulgação com significado, na prosperidade inclusiva e em ligações mais fortes entre empresas, sociedade e sustentabilidade.",
  csrBody2:
    "A Coompass ajuda os municípios a responder a esta mudança, transformando responsabilidade social, sustentabilidade e programas comunitários em ação estruturada, mensurável e reportável. As autarquias podem ir além de iniciativas isoladas e construir um sistema operacional prático para o impacto local.",
  csrLink: "Ler o Manifesto da CSR Europe",
  csrNote: "Referência externa. Não constitui parceria nem apoio público.",
};

const INVESTORS_EN = {
  eyebrow: "IMPACT INTELLIGENCE PLATFORM",
  heroTitle: "Investor: Relations & Governance",
  heroDescription:
    "Give investors, boards, and strategic stakeholders a clear executive layer to evaluate social impact, program performance, governance quality, and long-term value creation.",
  ctaTitle: "Add an executive layer to your governance strategy",
  ctaDescription:
    "See how Coompass helps leadership teams connect social sustainability performance with investor expectations, stakeholder trust, and strategic decision-making.",
  governanceTitle: "Add an executive layer for performance visibility.",
  governanceCards: [
    {
      title: "Investor confidence",
      description:
        "Provide investors and strategic stakeholders with credible visibility over social impact performance, execution quality, and measurable outcomes.",
      tag: "Investors",
      imageAlt: "Executive board meeting reviewing impact and governance performance",
    },
    {
      title: "Governance visibility",
      description:
        "Give boards and leadership teams a structured view of risks, opportunities, program progress, and portfolio-level impact.",
      tag: "Governance",
      imageAlt: "Leadership team reviewing impact overview and ESG indicators in a boardroom",
    },
    {
      title: "Long-term value creation",
      description:
        "Translate social sustainability data into evidence that supports trust, accountability, reputation, and strategic decision-making.",
      tag: "Strategy",
      imageAlt: "Professionals reviewing a solar energy installation for long-term sustainability impact",
    },
  ],
  outcomesTitle: "What this layer enables",
  outcomes: [
    {
      title: "Clearer performance narratives",
      description: "Transform dispersed initiatives into a coherent story of progress, value creation, and accountability.",
    },
    {
      title: "Stronger stakeholder trust",
      description: "Provide investors, boards, partners, and institutional audiences with credible, structured information.",
    },
    {
      title: "Better strategic decisions",
      description:
        "Understand what is working, where to scale, and how social sustainability supports long-term organizational goals.",
    },
  ],
  coreFramework: "CORE FRAMEWORK",
  executiveLayer: "Executive Layer",
  executiveBody: "Connecting performance, governance, and stakeholder confidence.",
  esgVisualTitle: "ESG RATINGS",
  esgComparable: "Comparable data",
  esgPillars: ["Environmental", "Social", "Governance"],
  esgSignals: ["Risk", "Impact", "Transparency"],
  esgSignal: "Signal",
  esgTitle: "European Commission: ESG Rating Activities",
  esgBody:
    "ESG ratings are becoming an essential reference for investors, companies, and stakeholders. They help assess sustainability performance, exposure to ESG risks, and impact on people and the environment, supporting more reliable, comparable, and transparent sustainable finance decisions.",
  esgCta: "Learn more",
};

const INVESTORS_PT = {
  eyebrow: "PLATAFORMA DE INTELIGÊNCIA DE IMPACTO",
  heroTitle: "Investidores: relações e governação",
  heroDescription:
    "Dê a investidores, conselhos de administração e stakeholders estratégicos uma camada executiva clara para avaliar impacto social, desempenho de programas, qualidade de governação e criação de valor a longo prazo.",
  ctaTitle: "Acrescente uma camada executiva à estratégia de governação",
  ctaDescription:
    "Veja como a Coompass ajuda as equipas de liderança a ligar o desempenho de sustentabilidade social às expectativas dos investidores, à confiança dos stakeholders e à decisão estratégica.",
  governanceTitle: "Acrescente uma camada executiva para visibilidade de desempenho.",
  governanceCards: [
    {
      title: "Confiança dos investidores",
      description:
        "Dê a investidores e stakeholders estratégicos uma visibilidade credível sobre o desempenho de impacto social, a qualidade de execução e os resultados mensuráveis.",
      tag: "Investidores",
      imageAlt: "Reunião de conselho a rever desempenho de impacto e governação",
    },
    {
      title: "Visibilidade de governação",
      description:
        "Dê aos conselhos e às equipas de liderança uma visão estruturada de riscos, oportunidades, progresso dos programas e impacto ao nível do portefólio.",
      tag: "Governação",
      imageAlt: "Equipa de liderança a rever visão de impacto e indicadores ESG numa sala de reuniões",
    },
    {
      title: "Criação de valor a longo prazo",
      description:
        "Transforme dados de sustentabilidade social em evidência que apoia confiança, responsabilização, reputação e decisão estratégica.",
      tag: "Estratégia",
      imageAlt: "Profissionais a analisar uma instalação de energia solar para impacto de sustentabilidade a longo prazo",
    },
  ],
  outcomesTitle: "O que esta camada permite",
  outcomes: [
    {
      title: "Narrativas de desempenho mais claras",
      description: "Transforme iniciativas dispersas numa história coerente de progresso, criação de valor e responsabilização.",
    },
    {
      title: "Maior confiança dos stakeholders",
      description: "Dê a investidores, conselhos, parceiros e públicos institucionais informação credível e estruturada.",
    },
    {
      title: "Melhores decisões estratégicas",
      description:
        "Compreenda o que está a funcionar, onde escalar e como a sustentabilidade social apoia os objetivos organizacionais a longo prazo.",
    },
  ],
  coreFramework: "ENQUADRAMENTO CENTRAL",
  executiveLayer: "Camada executiva",
  executiveBody: "A ligar desempenho, governação e confiança dos stakeholders.",
  esgVisualTitle: "RATINGS ESG",
  esgComparable: "Dados comparáveis",
  esgPillars: ["Ambiental", "Social", "Governação"],
  esgSignals: ["Risco", "Impacto", "Transparência"],
  esgSignal: "Sinal",
  esgTitle: "Comissão Europeia: atividades de rating ESG",
  esgBody:
    "Os ratings ESG estão a tornar-se uma referência essencial para investidores, empresas e stakeholders. Ajudam a avaliar o desempenho de sustentabilidade, a exposição a riscos ESG e o impacto nas pessoas e no ambiente, apoiando decisões de finanças sustentáveis mais fiáveis, comparáveis e transparentes.",
  esgCta: "Saber mais",
};

export function getCompaniesPersonaCopy(locale: SiteLocale) {
  return pickLocale(locale, COMPANIES_EN, COMPANIES_PT);
}

export function getNonprofitsPersonaCopy(locale: SiteLocale) {
  return pickLocale(locale, NONPROFITS_EN, NONPROFITS_PT);
}

export function getUniversitiesPersonaCopy(locale: SiteLocale) {
  return pickLocale(locale, UNIVERSITIES_EN, UNIVERSITIES_PT);
}

export function getMunicipalitiesPersonaCopy(locale: SiteLocale) {
  return pickLocale(locale, MUNICIPALITIES_EN, MUNICIPALITIES_PT);
}

export function getInvestorsPersonaCopy(locale: SiteLocale) {
  return pickLocale(locale, INVESTORS_EN, INVESTORS_PT);
}
