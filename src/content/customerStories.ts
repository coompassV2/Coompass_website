import { canReviewUnpublishedContent } from "@/content/publication";

export type PublicationStatus = "draft" | "approved";
export type RelationshipType = "customer" | "project-partner" | "institutional";
export type VerificationStatus = "pending" | "verified";

export type CustomerStoryKpi = {
  id: string;
  label: string;
  value: string | null;
  definition: string;
  measurementPeriod: string | null;
  dataSource: string | null;
  verificationStatus: VerificationStatus;
  featured: boolean;
};

export type CustomerStoryImage = {
  src: string;
  alt: string;
};

export type CustomerStoryTestimonial = {
  quote: string;
  attribution: string;
  role: string | null;
};

export type CustomerStory = {
  slug: string;
  path: string;
  publicationStatus: PublicationStatus;
  publicationAuthorized: boolean;
  customerName: string;
  projectName: string | null;
  logoSrc: string;
  logoAlt: string;
  relationshipType: RelationshipType;
  industry: string;
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  capabilities: string[];
  results: string | null;
  kpis: CustomerStoryKpi[];
  testimonial: CustomerStoryTestimonial | null;
  images: CustomerStoryImage[];
  seoTitle: string;
  seoDescription: string;
};

function pendingKpi(
  id: string,
  label: string,
  definition: string,
  featured = false,
): CustomerStoryKpi {
  return {
    id,
    label,
    value: null,
    definition,
    measurementPeriod: null,
    dataSource: null,
    verificationStatus: "pending",
    featured,
  };
}

export const customerStories: CustomerStory[] = [
  {
    slug: "brisa",
    path: "/customer-stories/brisa",
    publicationStatus: "draft",
    publicationAuthorized: false,
    customerName: "Grupo BRISA",
    projectName: "Impact+",
    logoSrc: "/logos/trusted/brisa.png",
    logoAlt: "Grupo BRISA logo",
    relationshipType: "customer",
    industry: "Mobility and infrastructure",
    overview: null,
    challenge: null,
    solution: null,
    capabilities: [
      "Employee engagement",
      "Volunteering management",
      "Partner collaboration",
      "Impact reporting",
    ],
    results: null,
    kpis: [
      pendingKpi("registered-employee-volunteers", "Registered employee volunteers", "Employees registered as volunteers in the programme.", true),
      pendingKpi("active-volunteers", "Active volunteers", "Registered volunteers with recorded participation in the measurement period.", true),
      pendingKpi("nonprofit-partners", "Nonprofit partners", "Social organizations connected to programme activities."),
      pendingKpi("volunteering-opportunities", "Volunteering opportunities", "Opportunities made available to employees."),
      pendingKpi("completed-activities", "Completed activities", "Activities marked as completed in the measurement period."),
      pendingKpi("volunteering-hours", "Volunteering hours", "Recorded volunteering hours in the measurement period.", true),
      pendingKpi("employee-participation-rate", "Employee participation rate", "Share of eligible employees who participated."),
      pendingKpi("repeat-participation-rate", "Repeat participation rate", "Share of participants who took part in more than one activity.", true),
    ],
    testimonial: null,
    images: [],
    seoTitle: "Grupo BRISA Impact+ | Coompass Customer Story",
    seoDescription: "How Grupo BRISA uses Coompass for corporate volunteering and employee engagement.",
  },
  {
    slug: "cruz-vermelha-sonae-sierra",
    path: "/customer-stories/cruz-vermelha-sonae-sierra",
    publicationStatus: "draft",
    publicationAuthorized: false,
    customerName: "Cruz Vermelha Portuguesa / SONAE Sierra",
    projectName: null,
    logoSrc: "/logos/trusted/cruz-vermelha-portuguesa.png",
    logoAlt: "Cruz Vermelha Portuguesa logo",
    relationshipType: "project-partner",
    industry: "Humanitarian action and retail destinations",
    overview: null,
    challenge: null,
    solution: null,
    capabilities: [
      "Volunteering management",
      "Partner collaboration",
      "Volunteer participation records",
      "Impact reporting",
    ],
    results: null,
    kpis: [
      pendingKpi("registered-volunteers", "Registered volunteers", "Volunteers registered for the collaboration.", true),
      pendingKpi("active-volunteers", "Active volunteers", "Registered volunteers with recorded participation in the measurement period.", true),
      pendingKpi("participating-organizations", "Participating organizations", "Organizations involved in the collaboration."),
      pendingKpi("volunteering-opportunities", "Volunteering opportunities", "Opportunities made available to volunteers."),
      pendingKpi("completed-activities", "Completed activities", "Activities marked as completed in the measurement period."),
      pendingKpi("volunteering-hours", "Volunteering hours", "Recorded volunteering hours in the measurement period.", true),
      pendingKpi("volunteer-activation-rate", "Volunteer activation rate", "Share of registered volunteers who participated.", true),
    ],
    testimonial: null,
    images: [],
    seoTitle: "Cruz Vermelha Portuguesa and SONAE Sierra | Coompass Customer Story",
    seoDescription: "How companies, social organizations and volunteers collaborate through Coompass.",
  },
  {
    slug: "iseg",
    path: "/customer-stories/iseg",
    publicationStatus: "draft",
    publicationAuthorized: false,
    customerName: "ISEG",
    projectName: "Civic Scholar Programme",
    logoSrc: "/logos/trusted/iseg.png",
    logoAlt: "ISEG logo",
    relationshipType: "institutional",
    industry: "Higher education",
    overview:
      "ISEG publicly describes Coompass as the technology platform supporting its Civic Scholar Programme for civic engagement and recognition.",
    challenge: null,
    solution: null,
    capabilities: [
      "Student participation tracking",
      "Partner collaboration",
      "Volunteering hours",
      "Impact reporting",
    ],
    results: null,
    kpis: [
      pendingKpi("registered-community-members", "Registered community members", "Students or community members registered in the programme.", true),
      pendingKpi("active-participants", "Active participants", "Registered members with recorded participation in the measurement period.", true),
      pendingKpi("partner-organizations", "Partner organizations", "Organizations connected to programme activities."),
      pendingKpi("volunteering-opportunities", "Volunteering opportunities", "Opportunities made available to participants."),
      pendingKpi("completed-activities", "Completed activities", "Activities marked as completed in the measurement period."),
      pendingKpi("volunteering-hours", "Volunteering hours", "Recorded volunteering hours in the measurement period.", true),
    ],
    testimonial: null,
    images: [],
    seoTitle: "ISEG Civic Scholar Programme | Coompass Customer Story",
    seoDescription: "How ISEG uses Coompass to coordinate social engagement in higher education.",
  },
];

export function isStoryPublic(story: CustomerStory): boolean {
  return story.publicationStatus === "approved" && story.publicationAuthorized;
}

export function getVisibleCustomerStories(): CustomerStory[] {
  if (canReviewUnpublishedContent()) {
    return customerStories;
  }

  return customerStories.filter(isStoryPublic);
}

export function getCustomerStoryBySlug(slug: string): CustomerStory | undefined {
  return getVisibleCustomerStories().find((story) => story.slug === slug);
}

export function getPublishedCustomerStories(): CustomerStory[] {
  return customerStories.filter(isStoryPublic);
}

export function getFeaturedKpis(story: CustomerStory): CustomerStoryKpi[] {
  return story.kpis.filter((kpi) => kpi.featured).slice(0, 4);
}
