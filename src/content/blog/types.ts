export const BLOG_CATEGORIES = [
  {
    id: "corporate-volunteering",
    label: "Corporate Volunteering & Employee Engagement",
  },
  {
    id: "social-impact-esg",
    label: "Social Impact & ESG",
  },
  {
    id: "nonprofits-partnerships",
    label: "Nonprofits & Partnerships",
  },
  {
    id: "technology-impact",
    label: "Technology & Impact Management",
  },
  {
    id: "coompass-news",
    label: "Coompass News",
  },
] as const;

export type BlogCategoryId = (typeof BLOG_CATEGORIES)[number]["id"];

export type BlogPost = {
  title: string;
  description: string;
  excerpt: string;
  slug: string;
  author: string;
  authorProfile?: string;
  publishedAt: string;
  modifiedAt: string;
  category: BlogCategoryId;
  tags: string[];
  coverImage?: string;
  coverImageAlt?: string;
  body: string;
  mediumUrl?: string;
  mediumId?: string;
  historical: boolean;
  publicationStatus: "draft" | "published";
  language: string;
  commercialCta: boolean;
  series?: string;
  translationOf?: string;
  translationId?: string;
  ogImage?: string;
  coverImageCaption?: string;
  categoryLabel?: string;
};

export const HISTORICAL_NOTICE =
  "From the Coompass archives: This article reflects an earlier stage of our company's development. Our product and commercial positioning have evolved since its original publication.";

export function getCategoryLabel(category: string): string {
  return BLOG_CATEGORIES.find((entry) => entry.id === category)?.label ?? category;
}
