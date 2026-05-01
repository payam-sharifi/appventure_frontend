/** Public marketing URLs — customer-facing booking sandbox and provider web app */
export const CUSTOMER_BOOKING_DEMO_URL =
  "https://demo-termin.appventuregmbh.com";

/** Calendar / dashboard app (login for provider area) */
export const PROVIDER_DASHBOARD_URL = "https://termin.appventuregmbh.com";

/**
 * Embed a promo video via `NEXT_PUBLIC_YOUTUBE_PROMO_ID` (YouTube watch URL id,
 * 11 characters). When unset, the landing shows screenshots only.
 */
export function youtubePromoEmbedSrc(): string | null {
  const id = process.env.NEXT_PUBLIC_YOUTUBE_PROMO_ID?.trim();
  if (!id || !/^[a-zA-Z0-9_-]{11}$/.test(id)) return null;
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
}
