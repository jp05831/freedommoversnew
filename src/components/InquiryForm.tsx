"use client";

import { draftInquiry, InquiryDelivery, staticSite } from "@/components/InquiryDelivery";

import { trackLead } from "@/lib/analytics";

import { useState, type FormEvent } from "react";
import { business } from "@/data/business";

type InquiryKind = "quote" | "contact" | "callback";
export type QuoteDetails = { name: string; phone: string; from: string; to: string; date: string; type: string };
export const quoteDraftKey = "freedom-moving-quote";

export async function sendInquiry(fields: Record<string, unknown>) {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Unable to save your request.");
  if (result.id) trackLead("generate_lead", String(fields.kind));
  return result.id as string;
}

export default function InquiryForm({ kind, compact = false }: { kind: InquiryKind; compact?: boolean }) {
  const [draft, setDraft] = useState("");
  const [details] = useState<Partial<QuoteDetails>>(() => {
    if (kind !== "quote" || typeof window === "undefined") return {};
    try { return JSON.parse(sessionStorage.getItem(quoteDraftKey) || "{}"); }
    catch { return {}; }
  });
  const [state, setState] = useState<{ sending: boolean; id?: string; error?: string }>({ sending: false });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.sending) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    if (staticSite) {
      setDraft(draftInquiry({ ...fields, kind }));
      return;
    }
    setState({ sending: true });
    try {
      const id = await sendInquiry({ ...fields, kind });
      if (kind === "quote") sessionStorage.removeItem(quoteDraftKey);
      setState({ sending: false, id });
    } catch (error) {
      setState({ sending: false, error: error instanceof Error ? error.message : "Please try again or call us." });
    }
  }

  return state.id ? <div role="status"><p>Your request was saved.</p><p>Reference {state.id}</p></div> : (
    <form className="reference-request-form" onChange={() => setDraft("")} onSubmit={handleSubmit}>
      <label>Name<input name="name" defaultValue={details.name} autoComplete="name" maxLength={120} required /></label>
      <label>Phone<input name="phone" defaultValue={details.phone} type="tel" autoComplete="tel" maxLength={40} required={kind !== "contact"} /></label>
      {kind !== "callback" && <label>Email<input name="email" type="email" autoComplete="email" required={kind === "contact"} maxLength={254} /></label>}
      {kind === "quote" && <>
        <label>Moving from<input name="from" defaultValue={details.from} maxLength={240} required /></label>
        <label>Moving to<input name="to" defaultValue={details.to} maxLength={240} required /></label>
      </>}
      {!compact && kind !== "callback" && <>
        <label>Estimated move date<input name="date" type="date" defaultValue={details.date} /></label>
        <label>Move type<select name="type" defaultValue={details.type ?? ""}><option value="">Select a type</option><option>Residential</option><option>Apartment</option><option>Commercial</option><option>Long distance</option></select></label>
      </>}
      <label>Additional details<textarea rows={3} name="message" maxLength={2000} /></label>
      {state.error && <p role="alert">{state.error} <a href={`tel:${business.telephone}`}>{business.phone}</a></p>}
      {!draft && <button className="reference-button" type="submit" disabled={state.sending}>{state.sending ? "Sending…" : kind === "quote" ? "Request my quote" : kind === "callback" ? "Request a call" : "Send message"}</button>}
      {staticSite && <InquiryDelivery draft={draft} />}
    </form>
  );
}
