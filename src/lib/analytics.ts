export type AnalyticsEvent = "phone_click" | "quote_start" | "generate_lead" | "calculator_used";
export const analyticsId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA4_ID ?? "")
  ? process.env.NEXT_PUBLIC_GA4_ID
  : undefined;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: AnalyticsEvent, details: { tool?: "boxes_and_truck" } = {}) {
  if (analyticsId && typeof window !== "undefined") window.gtag?.("event", name, details);
}
