import type { SiteLocale } from "@/i18n/locale";
import { pickLocale } from "@/i18n/locale";

export type PricingSegmentId = "companies" | "nonprofits" | "volunteers";
export type CapabilityAvailability = "included" | "custom" | "not_included" | "not_applicable" | "unconfirmed";
export type PricingCtaKind = "demo" | "custom" | "start" | "subscribe";

export type LocalizedText = Record<SiteLocale, string>;

export type PricingPlan = {
  id: string;
  name: LocalizedText;
  audience: LocalizedText;
  value: LocalizedText;
  price: LocalizedText;
  billing: LocalizedText;
  highlights: LocalizedText[];
  cta: PricingCtaKind;
  ctaLabel: LocalizedText;
};

export type PricingCapability = {
  id: string;
  label: LocalizedText;
  availability: Record<string, CapabilityAvailability>;
};

export type PricingCapabilityGroup = {
  id: string;
  title: LocalizedText;
  capabilities: PricingCapability[];
};

export type PricingFaqItem = {
  question: LocalizedText;
  answer: LocalizedText;
};

export const PRICING_BOOKING_URL = "https://cal.com/coompass/30min";

const t = (en: string, pt: string): LocalizedText => ({ en, "pt-PT": pt });

export const PRICING_PAGE_COPY = {
  title: t(
    "Choose the right plan for your social impact goals.",
    "Escolha o plano certo para os objetivos de impacto social da sua organização.",
  ),
  body: t(
    "Coompass helps companies coordinate volunteering, engage employees, collaborate with partners and keep structured impact records. Company rollouts start with a conversation. Nonprofit and individual plans remain available for the wider ecosystem.",
    "A Coompass ajuda as empresas a coordenar voluntariado, envolver colaboradores, colaborar com parceiros e manter registos estruturados de impacto. As implementações empresariais começam com uma conversa. Os planos para organizações sociais e particulares continuam disponíveis para o ecossistema.",
  ),
  companies: t("Companies", "Empresas"),
  nonprofits: t("Nonprofits", "Organizações sociais"),
  individuals: t("Individuals", "Particulares"),
  audienceLabel: t("Pricing audience", "Público dos preços"),
  moneyBack: t("14-day money-back guarantee.", "Garantia de reembolso de 14 dias."),
  compareTitle: t("Compare plans and capabilities", "Compare planos e capacidades"),
  capabilityLabel: t("Capability", "Capacidade"),
  compareBody: t(
    "The comparison follows the selected audience. Included means the capability is part of the published plan description or verified public product documentation. Custom agreement means it is discussed for that organisation. Unconfirmed items are not presented as entitlements.",
    "A comparação segue o público selecionado. Incluído significa que a capacidade faz parte da descrição publicada do plano ou da documentação pública verificada do produto. Acordo à medida significa que é definida para essa organização. Os itens por confirmar não são apresentados como direitos incluídos.",
  ),
  evidenceTitle: t("Real programmes. Real results.", "Programas reais. Resultados reais."),
  evidenceBody: t(
    "These figures come from published Coompass customer stories. They describe programme activity reported through the platform and are not presented as results delivered by Coompass alone.",
    "Estes números vêm dos casos de sucesso publicados da Coompass. Descrevem a atividade dos programas reportada através da plataforma e não são apresentados como resultados entregues apenas pela Coompass.",
  ),
  faqTitle: t("Questions before you choose a plan", "Perguntas antes de escolher um plano"),
  ctaTitle: t("Social impact, made actionable.", "Impacto social, com capacidade de execução."),
  ctaBody: t(
    "Talk with our team about your programme requirements, partners and reporting needs.",
    "Fale com a nossa equipa sobre os requisitos do seu programa, os parceiros e as necessidades de reporting.",
  ),
  availability: {
    included: t("Included", "Incluído"),
    custom: t("Custom agreement", "Acordo à medida"),
    not_included: t("Not included", "Não incluído"),
    not_applicable: t("Not applicable", "Não aplicável"),
    unconfirmed: t("Confirm with our team", "Confirmar com a nossa equipa"),
  } satisfies Record<CapabilityAvailability, LocalizedText>,
};

export const PRICING_PLANS: Record<PricingSegmentId, PricingPlan[]> = {
  companies: [
    {
      id: "company-basic",
      name: t("Basic", "Básico"),
      audience: t("For companies starting a structured impact programme", "Para empresas que iniciam um programa de impacto estruturado"),
      value: t(
        "Engage employees, coordinate nonprofit partners and keep company impact records in one place.",
        "Envolva colaboradores, coordene organizações sociais parceiras e mantenha os registos de impacto da empresa num só sítio.",
      ),
      price: t("Starting at 250€", "A partir de 250€"),
      billing: t("/month", "/mês"),
      highlights: [
        t("Employee volunteering missions and participation records", "Missões de voluntariado dos colaboradores e registos de participação"),
        t("Employee engagement stats", "Estatísticas de envolvimento dos colaboradores"),
        t("Company impact reports", "Relatórios de impacto da empresa"),
        t("Activity log", "Registo de atividade"),
        t("Nonprofit partnerships", "Parcerias com organizações sociais"),
        t("Access to nonprofit community", "Acesso à comunidade de organizações sociais"),
      ],
      cta: "demo",
      ctaLabel: t("Book a demo", "Marcar demonstração"),
    },
    {
      id: "company-custom",
      name: t("Custom Solution", "Solução à medida"),
      audience: t("For larger organisations with specific programme requirements", "Para organizações de maior dimensão com requisitos específicos de programa"),
      value: t(
        "A tailored rollout for organisations that need adaptations beyond the standard company plan.",
        "Uma implementação adaptada para organizações que precisam de ajustes para além do plano empresarial padrão.",
      ),
      price: t("Custom", "À medida"),
      billing: t("", ""),
      highlights: [
        t("Everything in Basic", "Tudo o que está no plano Básico"),
        t("Custom integrations, where agreed", "Integrações à medida, quando acordadas"),
        t("Advanced reporting, where agreed", "Reporting avançado, quando acordado"),
        t("Dedicated onboarding and support, where agreed", "Integração e apoio dedicados, quando acordados"),
      ],
      cta: "custom",
      ctaLabel: t("Book a demo", "Marcar demonstração"),
    },
  ],
  nonprofits: [
    {
      id: "nonprofit-basic",
      name: t("Basic", "Básico"),
      audience: t("For social organisations starting to share opportunities", "Para organizações sociais que começam a partilhar oportunidades"),
      value: t(
        "Start sharing opportunities and engaging volunteers.",
        "Comece a partilhar oportunidades e a envolver voluntários.",
      ),
      price: t("0€", "0€"),
      billing: t("Free", "Gratuito"),
      highlights: [
        t("Post volunteer opportunities", "Publicar oportunidades de voluntariado"),
        t("Engage with volunteers", "Envolver voluntários"),
      ],
      cta: "start",
      ctaLabel: t("Get Started", "Começar"),
    },
    {
      id: "nonprofit-pro",
      name: t("Pro Plan", "Plano Pro"),
      audience: t("For organisations managing and showing programme impact", "Para organizações que gerem e apresentam o impacto do programa"),
      value: t(
        "Manage and showcase your organisation's impact.",
        "Gira e apresente o impacto da sua organização.",
      ),
      price: t("29,99€", "29,99€"),
      billing: t("/month", "/mês"),
      highlights: [
        t("Impact tracking", "Acompanhamento de impacto"),
        t("Volunteer management", "Gestão de voluntariado"),
        t("Impact reports", "Relatórios de impacto"),
      ],
      cta: "subscribe",
      ctaLabel: t("Subscribe", "Subscrever"),
    },
  ],
  volunteers: [
    {
      id: "individual-basic",
      name: t("Basic", "Básico"),
      audience: t("For people who want to take part in social impact", "Para pessoas que querem participar no impacto social"),
      value: t(
        "Access volunteer opportunities and get involved.",
        "Aceda a oportunidades de voluntariado e participe.",
      ),
      price: t("0€", "0€"),
      billing: t("Free", "Gratuito"),
      highlights: [
        t("Browse volunteer opportunities", "Consultar oportunidades de voluntariado"),
        t("Apply to missions", "Candidatar-se a missões"),
      ],
      cta: "start",
      ctaLabel: t("Get Started", "Começar"),
    },
    {
      id: "individual-member",
      name: t("Coompass Member", "Membro Coompass"),
      audience: t("For people who want a fuller personal impact record", "Para pessoas que querem um registo pessoal de impacto mais completo"),
      value: t(
        "Keep a clearer record of your engagement and activity.",
        "Mantenha um registo mais claro do seu envolvimento e da sua atividade.",
      ),
      price: t("5,99€", "5,99€"),
      billing: t("/month", "/mês"),
      highlights: [
        t("Engagement tracking", "Acompanhamento do envolvimento"),
        t("Activity history", "Histórico de atividade"),
      ],
      cta: "subscribe",
      ctaLabel: t("Subscribe", "Subscrever"),
    },
  ],
};

export const PRICING_COMPARISON: Record<PricingSegmentId, PricingCapabilityGroup[]> = {
  companies: [
    {
      id: "programme",
      title: t("Programme management", "Gestão de programas"),
      capabilities: [
        {
          id: "missions",
          label: t("Initiative and mission management", "Gestão de iniciativas e missões"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "internal-programmes",
          label: t("Internal impact programmes", "Programas internos de impacto"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "multi-location",
          label: t("Multi-location or group-wide programmes", "Programas em várias localizações ou em todo o grupo"),
          availability: { "company-basic": "unconfirmed", "company-custom": "custom" },
        },
      ],
    },
    {
      id: "volunteering",
      title: t("Corporate volunteering and engagement", "Voluntariado empresarial e envolvimento"),
      capabilities: [
        {
          id: "employee-missions",
          label: t("Employee volunteering missions", "Missões de voluntariado dos colaboradores"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "engagement-stats",
          label: t("Employee engagement stats", "Estatísticas de envolvimento dos colaboradores"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "activity-log",
          label: t("Activity log", "Registo de atividade"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "hours",
          label: t("Participation and volunteering hours records", "Registos de participação e horas de voluntariado"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
      ],
    },
    {
      id: "partners",
      title: t("Nonprofit collaboration", "Colaboração com organizações sociais"),
      capabilities: [
        {
          id: "partnerships",
          label: t("Nonprofit partnerships", "Parcerias com organizações sociais"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "community",
          label: t("Access to nonprofit community", "Acesso à comunidade de organizações sociais"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "catalogue",
          label: t("Curated partner catalogue and matching workflows", "Catálogo de parceiros e fluxos de matching"),
          availability: { "company-basic": "unconfirmed", "company-custom": "custom" },
        },
      ],
    },
    {
      id: "reporting",
      title: t("Measurement and reporting", "Medição e reporting"),
      capabilities: [
        {
          id: "company-reports",
          label: t("Company impact reports", "Relatórios de impacto da empresa"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "indicators",
          label: t("Participation, causes and reported beneficiaries", "Participação, causas e beneficiários reportados"),
          availability: { "company-basic": "included", "company-custom": "included" },
        },
        {
          id: "advanced-reporting",
          label: t("Advanced reporting", "Reporting avançado"),
          availability: { "company-basic": "not_included", "company-custom": "custom" },
        },
        {
          id: "esg-compliance",
          label: t("ESG or regulatory compliance certification", "Certificação de conformidade ESG ou regulamentar"),
          availability: { "company-basic": "not_applicable", "company-custom": "not_applicable" },
        },
      ],
    },
    {
      id: "implementation",
      title: t("Integrations, implementation and support", "Integrações, implementação e apoio"),
      capabilities: [
        {
          id: "integrations",
          label: t("Custom integrations", "Integrações à medida"),
          availability: { "company-basic": "not_included", "company-custom": "custom" },
        },
        {
          id: "onboarding",
          label: t("Dedicated onboarding and support", "Integração e apoio dedicados"),
          availability: { "company-basic": "unconfirmed", "company-custom": "custom" },
        },
      ],
    },
  ],
  nonprofits: [
    {
      id: "opportunities",
      title: t("Opportunities and volunteers", "Oportunidades e voluntários"),
      capabilities: [
        {
          id: "post",
          label: t("Post volunteer opportunities", "Publicar oportunidades de voluntariado"),
          availability: { "nonprofit-basic": "included", "nonprofit-pro": "included" },
        },
        {
          id: "engage",
          label: t("Engage with volunteers", "Envolver voluntários"),
          availability: { "nonprofit-basic": "included", "nonprofit-pro": "included" },
        },
        {
          id: "volunteer-management",
          label: t("Volunteer management", "Gestão de voluntariado"),
          availability: { "nonprofit-basic": "unconfirmed", "nonprofit-pro": "included" },
        },
      ],
    },
    {
      id: "impact",
      title: t("Impact tracking and reporting", "Acompanhamento e reporting de impacto"),
      capabilities: [
        {
          id: "tracking",
          label: t("Impact tracking", "Acompanhamento de impacto"),
          availability: { "nonprofit-basic": "unconfirmed", "nonprofit-pro": "included" },
        },
        {
          id: "reports",
          label: t("Impact reports", "Relatórios de impacto"),
          availability: { "nonprofit-basic": "unconfirmed", "nonprofit-pro": "included" },
        },
        {
          id: "ai-tools",
          label: t("AI-powered impact tools", "Ferramentas de impacto com IA"),
          availability: { "nonprofit-basic": "unconfirmed", "nonprofit-pro": "unconfirmed" },
        },
      ],
    },
  ],
  volunteers: [
    {
      id: "participation",
      title: t("Finding and joining opportunities", "Encontrar e aderir a oportunidades"),
      capabilities: [
        {
          id: "browse",
          label: t("Browse volunteer opportunities", "Consultar oportunidades de voluntariado"),
          availability: { "individual-basic": "included", "individual-member": "included" },
        },
        {
          id: "apply",
          label: t("Apply to missions", "Candidatar-se a missões"),
          availability: { "individual-basic": "included", "individual-member": "included" },
        },
      ],
    },
    {
      id: "record",
      title: t("Personal activity record", "Registo pessoal de atividade"),
      capabilities: [
        {
          id: "engagement",
          label: t("Engagement tracking", "Acompanhamento do envolvimento"),
          availability: { "individual-basic": "unconfirmed", "individual-member": "included" },
        },
        {
          id: "history",
          label: t("Activity history", "Histórico de atividade"),
          availability: { "individual-basic": "unconfirmed", "individual-member": "included" },
        },
        {
          id: "certificate",
          label: t("Impact certificate", "Certificado de impacto"),
          availability: { "individual-basic": "unconfirmed", "individual-member": "unconfirmed" },
        },
        {
          id: "voting",
          label: t("Vote on causes", "Votar em causas"),
          availability: { "individual-basic": "unconfirmed", "individual-member": "unconfirmed" },
        },
        {
          id: "donations",
          label: t("Donations", "Donativos"),
          availability: { "individual-basic": "unconfirmed", "individual-member": "unconfirmed" },
        },
        {
          id: "international",
          label: t("Access to international volunteering", "Acesso a voluntariado internacional"),
          availability: { "individual-basic": "unconfirmed", "individual-member": "unconfirmed" },
        },
      ],
    },
  ],
};

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    question: t("How is company pricing determined?", "Como é determinado o preço para empresas?"),
    answer: t(
      "The published company plan starts at 250€ per month. The final scope depends on the organisation's programme requirements and is confirmed in a conversation with our team.",
      "O plano empresarial publicado começa em 250€ por mês. O âmbito final depende dos requisitos do programa da organização e é confirmado numa conversa com a nossa equipa.",
    ),
  },
  {
    question: t("What is included in each plan?", "O que está incluído em cada plano?"),
    answer: t(
      "Each plan card lists the published capabilities for that audience. The comparison table shows whether a capability is included, available through a custom agreement, not included, not applicable, or still to be confirmed.",
      "Cada cartão de plano lista as capacidades publicadas para esse público. A tabela de comparação indica se uma capacidade está incluída, disponível através de acordo à medida, não incluída, não aplicável ou ainda por confirmar.",
    ),
  },
  {
    question: t("How does a custom solution work?", "Como funciona uma solução à medida?"),
    answer: t(
      "Custom Solution is for organisations that need adaptations beyond the standard company plan, such as agreed integrations, reporting or onboarding. Book a demo to discuss the requirements. Custom work is not assumed to be part of the standard subscription.",
      "A Solução à medida destina-se a organizações que precisam de adaptações para além do plano empresarial padrão, como integrações, reporting ou integração acordados. Marque uma demonstração para discutir os requisitos. O trabalho à medida não se assume como parte da subscrição padrão.",
    ),
  },
  {
    question: t("How does implementation work?", "Como funciona a implementação?"),
    answer: t(
      "Company rollouts start with a conversation about programme structure, people, partners and reporting needs. Implementation details are confirmed with our team for each organisation.",
      "As implementações empresariais começam com uma conversa sobre a estrutura do programa, as pessoas, os parceiros e as necessidades de reporting. Os detalhes de implementação são confirmados com a nossa equipa para cada organização.",
    ),
  },
  {
    question: t(
      "Can Coompass support organisations with multiple locations?",
      "A Coompass pode apoiar organizações com várias localizações?",
    ),
    answer: t(
      "Published customer work includes group-wide programmes. Whether a multi-location setup belongs in the standard company plan or a custom agreement should be confirmed with our team.",
      "O trabalho publicado com clientes inclui programas em todo um grupo. Se uma configuração com várias localizações pertence ao plano empresarial padrão ou a um acordo à medida deve ser confirmado com a nossa equipa.",
    ),
  },
  {
    question: t("Are nonprofit and individual plans available?", "Os planos para organizações sociais e particulares estão disponíveis?"),
    answer: t(
      "Yes. Nonprofit plans are Basic, free, and Pro Plan at 29,99€ per month. Individual plans are Basic, free, and Coompass Member at 5,99€ per month. Companies remain the primary commercial audience.",
      "Sim. Os planos para organizações sociais são o Básico, gratuito, e o Plano Pro a 29,99€ por mês. Os planos para particulares são o Básico, gratuito, e o Membro Coompass a 5,99€ por mês. As empresas continuam a ser o público comercial principal.",
    ),
  },
  {
    question: t("What reporting capabilities are available?", "Que capacidades de reporting estão disponíveis?"),
    answer: t(
      "Companies can keep structured records of participation, causes, partnerships and reported beneficiaries, and use company impact reports. Coompass does not certify regulatory compliance. Advanced reporting is discussed as part of a custom agreement.",
      "As empresas podem manter registos estruturados de participação, causas, parcerias e beneficiários reportados, e usar relatórios de impacto da empresa. A Coompass não certifica conformidade regulamentar. O reporting avançado é discutido no âmbito de um acordo à medida.",
    ),
  },
  {
    question: t("Can Coompass integrate with existing systems?", "A Coompass pode integrar-se com sistemas existentes?"),
    answer: t(
      "Custom integrations are listed for Custom Solution and are agreed case by case. They are not presented as part of the standard company plan.",
      "As integrações à medida estão listadas na Solução à medida e são acordadas caso a caso. Não são apresentadas como parte do plano empresarial padrão.",
    ),
  },
  {
    question: t("What support is available?", "Que apoio está disponível?"),
    answer: t(
      "Dedicated onboarding and support are listed for Custom Solution and confirmed in the commercial conversation. For other questions, use Book a demo or contact hello@coompass.org.",
      "A integração e o apoio dedicados estão listados na Solução à medida e são confirmados na conversa comercial. Para outras questões, use Marcar demonstração ou contacte hello@coompass.org.",
    ),
  },
  {
    question: t("How can I request a demonstration?", "Como posso pedir uma demonstração?"),
    answer: t(
      "Use Book a demo to schedule a conversation at https://cal.com/coompass/30min. You can also write to hello@coompass.org.",
      "Use Marcar demonstração para agendar uma conversa em https://cal.com/coompass/30min. Também pode escrever para hello@coompass.org.",
    ),
  },
];

export function localizePricingText(locale: SiteLocale, value: LocalizedText): string {
  return pickLocale(locale, value.en, value["pt-PT"]);
}

export function getPricingPlans(locale: SiteLocale, segment: PricingSegmentId) {
  return PRICING_PLANS[segment].map((plan) => ({
    ...plan,
    name: localizePricingText(locale, plan.name),
    audience: localizePricingText(locale, plan.audience),
    value: localizePricingText(locale, plan.value),
    price: localizePricingText(locale, plan.price),
    billing: localizePricingText(locale, plan.billing),
    highlights: plan.highlights.map((item) => localizePricingText(locale, item)),
    ctaLabel: localizePricingText(locale, plan.ctaLabel),
  }));
}

export function getPricingComparison(locale: SiteLocale, segment: PricingSegmentId) {
  return PRICING_COMPARISON[segment].map((group) => ({
    id: group.id,
    title: localizePricingText(locale, group.title),
    capabilities: group.capabilities.map((capability) => ({
      id: capability.id,
      label: localizePricingText(locale, capability.label),
      availability: capability.availability,
    })),
  }));
}

export function getPricingFaqs(locale: SiteLocale) {
  return PRICING_FAQS.map((item) => ({
    question: localizePricingText(locale, item.question),
    answer: localizePricingText(locale, item.answer),
  }));
}

export function getPricingPageCopy(locale: SiteLocale) {
  return {
    title: localizePricingText(locale, PRICING_PAGE_COPY.title),
    body: localizePricingText(locale, PRICING_PAGE_COPY.body),
    companies: localizePricingText(locale, PRICING_PAGE_COPY.companies),
    nonprofits: localizePricingText(locale, PRICING_PAGE_COPY.nonprofits),
    individuals: localizePricingText(locale, PRICING_PAGE_COPY.individuals),
    audienceLabel: localizePricingText(locale, PRICING_PAGE_COPY.audienceLabel),
    moneyBack: localizePricingText(locale, PRICING_PAGE_COPY.moneyBack),
    compareTitle: localizePricingText(locale, PRICING_PAGE_COPY.compareTitle),
    capabilityLabel: localizePricingText(locale, PRICING_PAGE_COPY.capabilityLabel),
    compareBody: localizePricingText(locale, PRICING_PAGE_COPY.compareBody),
    evidenceTitle: localizePricingText(locale, PRICING_PAGE_COPY.evidenceTitle),
    evidenceBody: localizePricingText(locale, PRICING_PAGE_COPY.evidenceBody),
    faqTitle: localizePricingText(locale, PRICING_PAGE_COPY.faqTitle),
    ctaTitle: localizePricingText(locale, PRICING_PAGE_COPY.ctaTitle),
    ctaBody: localizePricingText(locale, PRICING_PAGE_COPY.ctaBody),
    availability: {
      included: localizePricingText(locale, PRICING_PAGE_COPY.availability.included),
      custom: localizePricingText(locale, PRICING_PAGE_COPY.availability.custom),
      not_included: localizePricingText(locale, PRICING_PAGE_COPY.availability.not_included),
      not_applicable: localizePricingText(locale, PRICING_PAGE_COPY.availability.not_applicable),
      unconfirmed: localizePricingText(locale, PRICING_PAGE_COPY.availability.unconfirmed),
    },
  };
}
