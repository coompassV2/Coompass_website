export const ANALYTICS_EVENTS = [
  "page_view",
  "book_demo_click",
  "contact_click",
  "pricing_view",
  "pricing_segment_select",
  "customer_story_view",
  "blog_article_view",
  "watch_demo_click",
  "custom_solution_click",
  "demo_booking_complete",
  "contact_form_complete",
  "ask_ai_menu_open",
  "ask_ai_provider_click",
  "ask_ai_prompt_copy",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export type PageType =
  | "home"
  | "about"
  | "services"
  | "pricing"
  | "persona"
  | "customer_stories"
  | "customer_story"
  | "blog_index"
  | "blog_article"
  | "help"
  | "legal"
  | "thank_you"
  | "other";

export type AnalyticsParams = {
  page_path?: string;
  page_type?: PageType;
  cta_location?: string;
  cta_id?: string;
  destination?: string;
  persona?: string;
  article_slug?: string;
  customer_story_slug?: string;
  pricing_segment?: string;
  page_location?: string;
  page_title?: string;
  provider?: string;
  placement?: string;
  handoff_method?: string;
  prompt_id?: string;
  prompt_version?: string;
  locale?: string;
};

export type ConsentPreference = "granted" | "denied";

export type ConsentHistoryEntry = {
  analytics: ConsentPreference;
  updatedAt: string;
  policyVersion: string;
};

export type StoredConsent = {
  consentId: string;
  analytics: ConsentPreference;
  updatedAt: string;
  policyVersion: string;
  serverRecordedAt?: string;
  history: ConsentHistoryEntry[];
};
