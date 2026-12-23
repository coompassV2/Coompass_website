import type { SiteLocale } from "@/i18n/locale";
import type { CustomerStory, CustomerStoryKpi } from "@/content/customerStories";
import { localizePath } from "@/seo/localeRoutes";

type StoryCopy = Partial<
  Pick<
    CustomerStory,
    | "customerName"
    | "displayName"
    | "logoAlt"
    | "industry"
    | "headline"
    | "overview"
    | "overviewParagraphs"
    | "platformRole"
    | "capabilities"
    | "results"
    | "seoTitle"
    | "seoDescription"
  >
> & {
  kpis?: Record<string, Partial<Pick<CustomerStoryKpi, "label" | "value" | "definition" | "measurementPeriod" | "dataSource">>>;
};

const PT_STORIES: Record<string, StoryCopy> = {
  brisa: {
    customerName: "Grupo BRISA",
    displayName: "Grupo BRISA / Impact+",
    logoAlt: "Logótipo do Grupo BRISA",
    industry: "Voluntariado empresarial e impacto social",
    headline: "Ligar todo um grupo empresarial através do impacto social.",
    overview:
      "O Impact+ é a infraestrutura digital do Grupo Brisa para o impacto social. Em todo o grupo, liga colaboradores, organizações sociais parceiras e as causas relevantes para as comunidades servidas pela Brisa.",
    overviewParagraphs: [
      "O Impact+ é a infraestrutura digital do Grupo Brisa para o impacto social. Em todo o grupo, liga colaboradores, organizações sociais parceiras e as causas relevantes para as comunidades servidas pela Brisa.",
      "Os colaboradores aderem a missões de voluntariado, as organizações parceiras executam atividades no terreno e as equipas internas podem criar os seus próprios programas de impacto.",
      "A atividade é acompanhada e consolidada em relatórios automatizados, com visibilidade sobre beneficiários, causas, participação e parcerias num programa partilhado em todo o grupo.",
    ],
    platformRole:
      "O Impact+ é a infraestrutura digital do Grupo Brisa para o impacto social. A atividade é acompanhada e consolidada em relatórios automatizados, com visibilidade sobre beneficiários, causas, participação e parcerias num programa partilhado em todo o grupo.",
    capabilities: [
      "Missões de voluntariado de colaboradores",
      "Colaboração com organizações sociais parceiras",
      "Programas internos de impacto",
      "Reporting automatizado em todo o grupo",
    ],
    results:
      "Números confirmados do programa: 4 837 beneficiários alcançados, 50+ organizações sociais parceiras e 17 causas sociais apoiadas. As contagens de beneficiários são reportadas por organizações sociais através da plataforma, de forma acumulada desde o lançamento do projeto, e não são apresentadas como indivíduos deduplicados nem como resultados entregues apenas pela Coompass.",
    seoTitle: "Grupo BRISA Impact+ | Caso de sucesso Coompass",
    seoDescription: "Ligar todo um grupo empresarial através do impacto social.",
    kpis: {
      "beneficiaries-reached": {
        label: "Beneficiários alcançados",
        value: "4 837",
        definition:
          "Beneficiários reportados por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Este número não é apresentado como uma contagem de indivíduos deduplicados.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
      "partner-nonprofits": {
        label: "Organizações sociais parceiras",
        value: "50+",
        definition: "Organizações sociais parceiras ligadas ao Impact+. Acumulado desde o lançamento do projeto.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
      "social-causes-supported": {
        label: "Causas sociais apoiadas",
        value: "17",
        definition: "Causas sociais apoiadas através da atividade do programa Impact+. Acumulado desde o lançamento do projeto.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
    },
  },
  "cruz-vermelha-sonae-sierra": {
    customerName: "Cruz Vermelha Portuguesa / Sonae Sierra",
    displayName: "Cruz Vermelha Portuguesa / Sonae Sierra - Geração Futuro",
    logoAlt: "Logótipo da Cruz Vermelha Portuguesa",
    industry: "Colaboração entre organizações",
    headline: "Ligar voluntários e comunidades para apoiar a próxima geração.",
    overview:
      "O Geração Futuro é um programa de impacto social da Cruz Vermelha Portuguesa e dos centros comerciais geridos pela Sonae Sierra.",
    overviewParagraphs: [
      "O Geração Futuro é um programa de impacto social da Cruz Vermelha Portuguesa e dos centros comerciais geridos pela Sonae Sierra.",
      "Apoia crianças dos 5 aos 12 anos em situação de vulnerabilidade, através de atividades sobre saúde mental, inclusão e diversidade, bullying e cyberbullying, bem-estar, suporte básico de vida e primeiros socorros.",
      "As atividades decorrem em centros comerciais, escolas e comunidades locais, com jovens voluntários formados e coordenados pela Juventude da Cruz Vermelha Portuguesa.",
      "A plataforma digital apoia a operação do programa. Os voluntários podem encontrar missões, candidatar-se, acompanhar a participação e registar as suas horas de voluntariado.",
      "As delegações gerem voluntários, publicam missões e acompanham atividades. Os administradores do programa supervisionam utilizadores, missões, projetos e resultados através de dashboards e reporting estruturado.",
    ],
    platformRole:
      "A plataforma digital apoia a operação do programa. Os voluntários podem encontrar missões, candidatar-se, acompanhar a participação e registar as suas horas de voluntariado. As delegações gerem voluntários, publicam missões e acompanham atividades. Os administradores do programa supervisionam utilizadores, missões, projetos e resultados através de dashboards e reporting estruturado.",
    capabilities: [
      "Descoberta de missões e candidaturas de voluntários",
      "Registos de participação e horas",
      "Gestão de missões pelas delegações",
      "Dashboards e reporting estruturado",
    ],
    results:
      "Números confirmados do programa: 1 000+ crianças alcançadas, 13 centros comerciais e 80+ laboratórios realizados. As contagens de beneficiários são reportadas por organizações sociais através da plataforma, de forma acumulada desde o lançamento do projeto, e não são apresentadas como indivíduos deduplicados nem como resultados entregues apenas pela Coompass.",
    seoTitle: "Geração Futuro | Cruz Vermelha Portuguesa e Sonae Sierra | Coompass",
    seoDescription: "Ligar voluntários e comunidades para apoiar a próxima geração.",
    kpis: {
      "children-reached": {
        label: "Crianças alcançadas",
        value: "1 000+",
        definition:
          "Crianças alcançadas, conforme reportado por organizações sociais através da plataforma. Acumulado desde o lançamento do projeto. Este número não é apresentado como uma contagem de indivíduos deduplicados.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
      "shopping-centres": {
        label: "Centros comerciais",
        value: "13",
        definition:
          "Centros comerciais geridos pela Sonae Sierra onde decorre a atividade do programa. Acumulado desde o lançamento do projeto.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
      labs: {
        label: "Laboratórios realizados",
        value: "80+",
        definition: "Laboratórios realizados através do programa. Acumulado desde o lançamento do projeto.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
      "children-targeted": {
        label: "Crianças-alvo ao longo de dois anos",
        value: "6 900",
        definition: "Objetivo futuro do programa. Trata-se de uma meta, não de um resultado alcançado.",
        measurementPeriod: "Objetivo de programa a dois anos",
      },
    },
  },
  grace: {
    customerName: "GRACE",
    displayName: "GRACE / Plataforma +Impacto",
    logoAlt: "Logótipo GRACE",
    industry: "Ecossistema colaborativo de impacto",
    headline: "Transformar intenções empresariais em parcerias com significado.",
    overview:
      "A Plataforma +Impacto é a porta digital da GRACE entre empresas e organizações da sociedade civil.",
    overviewParagraphs: [
      "A Plataforma +Impacto é a porta digital da GRACE entre empresas e organizações da sociedade civil.",
      "As empresas membro exploram um catálogo curado de parceiros, identificam organizações alinhadas com os seus objetivos de impacto social e submetem pedidos de colaboração.",
      "A equipa GRACE avalia potenciais correspondências com base na geografia, na causa social e no tipo de ação, combinando matching estruturado com revisão humana.",
      "As empresas recebem propostas com organizações selecionadas, contactos e oportunidades de colaboração relevantes para os seus pedidos.",
      "Da ideia inicial à parceria confirmada, pedidos, matching, propostas e parcerias resultantes são geridos num processo estruturado.",
    ],
    platformRole:
      "A Plataforma +Impacto é a porta digital da GRACE entre empresas e organizações da sociedade civil. As empresas membro exploram um catálogo curado de parceiros, submetem pedidos de colaboração e recebem propostas. A equipa GRACE avalia potenciais correspondências com base na geografia, na causa social e no tipo de ação, combinando matching estruturado com revisão humana.",
    capabilities: [
      "Catálogo curado de parceiros",
      "Pedidos de colaboração",
      "Matching estruturado com revisão humana",
      "Acompanhamento de propostas e parcerias",
    ],
    results:
      "Números confirmados da rede: 379 empresas membro com acesso à plataforma e 202 organizações sociais parceiras. Todas as empresas membro da GRACE têm acesso à plataforma através do hub GRACE. Estes números não são apresentados como utilizadores ativos, clientes pagantes ou utilizadores registados da plataforma. As 202 organizações sociais são parceiros sociais da GRACE disponíveis para potencial colaboração com as empresas membro.",
    seoTitle: "GRACE Plataforma +Impacto | Caso de sucesso Coompass",
    seoDescription: "Transformar intenções empresariais em parcerias com significado.",
    kpis: {
      "member-companies-with-platform-access": {
        label: "Empresas membro com acesso à plataforma",
        value: "379",
        definition:
          "Empresas membro da GRACE com acesso à plataforma através do hub GRACE. Acumulado desde o lançamento do projeto. Este número não é apresentado como utilizadores ativos, clientes pagantes ou utilizadores registados da plataforma.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
      "nonprofit-partners": {
        label: "Organizações sociais parceiras",
        value: "202",
        definition:
          "Parceiros sociais da GRACE disponíveis para potencial colaboração com empresas membro. Acumulado desde o lançamento do projeto. Trata-se da dimensão da rede, não de uma contagem de parcerias concluídas.",
        measurementPeriod: "Acumulado desde o lançamento do projeto",
        dataSource: "Métricas de cliente confirmadas pelo fundador",
      },
    },
  },
  iseg: {
    customerName: "ISEG",
    displayName: "ISEG / Civic Scholar Programme",
    logoAlt: "Logótipo ISEG",
    industry: "Ensino superior",
    overview:
      "O ISEG descreve publicamente a Coompass como a plataforma tecnológica que apoia o Civic Scholar Programme para envolvimento cívico e reconhecimento.",
    overviewParagraphs: [
      "O ISEG descreve publicamente a Coompass como a plataforma tecnológica que apoia o Civic Scholar Programme para envolvimento cívico e reconhecimento.",
    ],
    capabilities: [
      "Acompanhamento da participação de estudantes",
      "Colaboração com parceiros",
      "Horas de voluntariado",
      "Reporting de impacto",
    ],
    seoTitle: "ISEG Civic Scholar Programme | Caso de sucesso Coompass",
    seoDescription: "Como o ISEG utiliza a Coompass para coordenar o envolvimento social no ensino superior.",
    kpis: {
      "registered-community-members": {
        label: "Membros da comunidade registados",
        definition: "Estudantes ou membros da comunidade registados no programa.",
      },
      "active-participants": {
        label: "Participantes ativos",
        definition: "Membros registados com participação registada no período de medição.",
      },
      "volunteering-hours": {
        label: "Horas de voluntariado",
        definition: "Horas de voluntariado registadas no período de medição.",
      },
      "partner-organizations": {
        label: "Organizações parceiras",
        definition: "Organizações ligadas às atividades do programa.",
      },
      "volunteering-opportunities": {
        label: "Oportunidades de voluntariado",
        definition: "Oportunidades disponibilizadas aos participantes.",
      },
      "completed-activities": {
        label: "Atividades concluídas",
        definition: "Atividades marcadas como concluídas no período de medição.",
      },
    },
  },
};

export function localizeCustomerStory(story: CustomerStory, locale: SiteLocale): CustomerStory {
  const path = localizePath(story.path, locale);
  if (locale !== "pt-PT") {
    return { ...story, path };
  }

  const copy = PT_STORIES[story.slug];
  if (!copy) {
    return { ...story, path };
  }

  return {
    ...story,
    path,
    customerName: copy.customerName ?? story.customerName,
    displayName: copy.displayName ?? story.displayName,
    logoAlt: copy.logoAlt ?? story.logoAlt,
    industry: copy.industry ?? story.industry,
    headline: copy.headline ?? story.headline,
    overview: copy.overview ?? story.overview,
    overviewParagraphs: copy.overviewParagraphs ?? story.overviewParagraphs,
    platformRole: copy.platformRole ?? story.platformRole,
    capabilities: copy.capabilities ?? story.capabilities,
    results: copy.results ?? story.results,
    seoTitle: copy.seoTitle ?? story.seoTitle,
    seoDescription: copy.seoDescription ?? story.seoDescription,
    kpis: story.kpis.map((kpi) => ({
      ...kpi,
      ...(copy.kpis?.[kpi.id] ?? {}),
    })),
  };
}
