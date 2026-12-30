// Use only fixed event names and categories. Never pass user-entered fields.
export function trackLead(event: "quote_start" | "generate_lead", kind: string) {
  const analytics = window as Window & { gtag?: (action: string, name: string, data: object) => void };
  const leadType = ["quote", "booking", "callback", "contact"].includes(kind) ? kind : "inquiry";
  analytics.gtag?.("event", event, { lead_type: leadType });
}
