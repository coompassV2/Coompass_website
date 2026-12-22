export function canReviewUnpublishedContent(): boolean {
  if (import.meta.env.DEV) {
    return true;
  }

  return import.meta.env.VITE_VERCEL_ENV !== "production";
}
