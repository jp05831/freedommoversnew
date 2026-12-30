"use client";

import { draftInquiry, InquiryDelivery, staticSite } from "@/components/InquiryDelivery";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, Phone } from "lucide-react";
import { business } from "@/data/business";
import { trackLead } from "@/lib/analytics";
import { sendInquiry } from "@/components/InquiryForm";
import styles from "./QuoteStart.module.css";

const sources = ["Google", "Social media", "Friend or family", "Moving truck", "Past customer", "Other"];

export default function QuoteStart() {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "error">("ready");

  async function requestQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    trackLead("quote_start", "quote");
    if (staticSite) {
      setDraft(draftInquiry({ ...fields, kind: "quote" }));
      return;
    }
    setStatus("sending");
    try {
      const id = await sendInquiry({ ...fields, kind: "quote" });
      setStatus(id ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={styles.panel} id="free-quote">
      {status === "sent" ? (
        <div className={styles.confirmation} role="status">
          <CircleCheck size={52} aria-hidden="true" />
          <h2>We’ve received your request!</h2>
          <p>Thanks for choosing Freedom Movers. We’ll call you to go over your move and give you a free estimate.</p>
        </div>
      ) : (
        <form onChange={() => setDraft("")} onSubmit={requestQuote} aria-labelledby="quote-title" aria-busy={status === "sending"}>
          <h2 id="quote-title">Get your quick quote</h2>
          <div className={styles.fields}>
            <label>Email <span>(Optional)</span>
              <input name="email" type="email" autoComplete="email" placeholder="Email address" maxLength={254} pattern="[^@\s]+@[^@\s]+\.[^@\s]+" />
            </label>
            <label>Phone <span>(Required)</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" required maxLength={40}
                pattern="(?=(?:\D*\d){10})\+?[\d\s\(\).\-]+" title="Enter a phone number with at least 10 digits." />
            </label>
            <label className={styles.name}>Name <span>(Required)</span>
              <input name="name" autoComplete="name" placeholder="Your full name" required maxLength={120} pattern=".*\S.*" />
            </label>
            <label>Moving from <span>(Required)</span>
              <input name="from" placeholder="City or ZIP" required maxLength={240} pattern=".*\S.*" />
            </label>
            <label>Moving to <span>(Required)</span>
              <input name="to" placeholder="City or ZIP" required maxLength={240} pattern=".*\S.*" />
            </label>
          </div>
          <fieldset className={styles.sources}>
            <legend>How did you hear about us? <span>(Optional)</span></legend>
            <div>
              {sources.map(source => (
                <label key={source}>
                  <input type="radio" name="source" value={source} />
                  {source}
                </label>
              ))}
            </div>
          </fieldset>
          {status === "error" && (
            <p className={styles.error} role="alert">
              We couldn’t save your request. Please try again or call <a href={`tel:${business.telephone}`}>{business.phone}</a>.
            </p>
          )}
          {!draft && <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : <>Get my free estimate <ArrowRight size={21} aria-hidden="true" /></>}
          </button>}
          {staticSite ? <InquiryDelivery draft={draft} /> : <p className={styles.note}><Phone size={15} aria-hidden="true" /> We’ll call to discuss your move and give you a free estimate.</p>}
        </form>
      )}
    </div>
  );
}
