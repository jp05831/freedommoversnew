import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/data/business";

// The GitHub Pages export has no POST handler. Only the visitor can send the draft.
export const staticSite = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

type RequestDetails = {
  kind: string;
  name?: string;
  phone?: string;
  email?: string;
  from?: string;
  to?: string;
  date?: string;
  type?: string;
  source?: string;
  message?: string;
};

export function draftInquiry(fields: RequestDetails) {
  const { kind, ...details } = fields;
  const request = kind === "booking" ? "Moving request" : kind === "callback" ? "Please call me" : kind === "contact" ? "Moving inquiry" : "Free moving quote";
  const lines = Object.entries(details).filter(([, value]) => value?.trim())
    .map(([key, value]) => `${key[0].toUpperCase()}${key.slice(1)}: ${value.trim()}`);
  return [request, ...lines].join("\n");
}

export function InquiryDelivery({ draft }: { draft: string }) {
  return (
    <div className="inquiry-delivery" role="status">
      {draft && (
        <a className="reference-button" href={`sms:${business.telephone}?body=${encodeURIComponent(draft)}`}>
          <MessageCircle size={19} aria-hidden="true" /> Open text message
        </a>
      )}
      <p>{draft ? "Your draft is ready. Tap Send in your messages app to finish." : "Finish by text or call us directly."}</p>
      <a href={`tel:${business.telephone}`}><Phone size={15} aria-hidden="true" /> Call {business.phone}</a>
    </div>
  );
}
