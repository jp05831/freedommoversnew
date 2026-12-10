"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { business, phoneHref } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

const inputClass = "mt-2 w-full rounded-lg border border-gray-400 bg-white p-3 font-normal focus-visible:outline-2 focus-visible:outline-[#465b2c]";

export default function EstimateRequestForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const submissionKey = useRef("");
  const started = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      submissionKey.current ||= crypto.randomUUID();
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(form),
          source: "Website estimate",
          submissionKey: submissionKey.current,
        }),
      });
      if (!response.ok) throw new Error("Intake failed");
      setStatus("sent");
      trackEvent("generate_lead");
    } catch {
      setStatus("error");
    }
  }

  return <section className="mx-auto max-w-3xl px-5 py-12">
    <h1 className="text-3xl font-bold md:text-4xl">Get a free moving estimate</h1>
    <p className="my-4 text-gray-700">Tell us about your move or call <a className="underline" href={phoneHref}>{business.phone}</a>.</p>
    <p role="status" className="text-gray-800">{status === "sent" ? "We received your request and will contact you to discuss the move." : ""}</p>
    {status !== "sent" && <form onSubmit={submit} onFocus={() => {
      if (started.current) return;
      started.current = true;
      trackEvent("quote_start");
    }} className="rounded-2xl border border-gray-200 p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required />
        <Field label="Phone number" name="phone" type="tel" autoComplete="tel" required />
        <Field label="Email (optional)" name="email" type="email" autoComplete="email" />
        <Field label="Preferred move date (optional)" name="moveDate" type="date" />
        <Field label="Moving from" name="origin" required />
        <Field label="Moving to" name="destination" required />
        <label className="text-sm font-semibold sm:col-span-2">Size of move
          <select name="moveSize" className={inputClass}>
            <option>Studio / 1 bedroom</option><option>2 bedrooms</option><option>3 bedrooms</option><option>4+ bedrooms</option><option>Commercial / office</option>
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Access and packing details (optional)
          <textarea name="notes" maxLength={1500} rows={4} className={inputClass} placeholder="Stairs, elevators, specialty items or packing needs" />
        </label>
      </div>
      <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {status === "error" && <p role="alert" className="mt-4 text-red-800">Your request didn’t go through. Try again or call <a className="underline" href={phoneHref}>{business.phone}</a>.</p>}
      <button disabled={status === "sending"} className="mt-6 w-full rounded-lg bg-[#465b2c] p-4 font-bold text-white disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Request my estimate"}
      </button>
      <p className="mt-3 text-sm text-gray-700">We’ll use these details to respond to your request. <Link className="underline" href="/privacy-policy">Website privacy</Link></p>
    </form>}
  </section>;
}

function Field({ label, name, type = "text", required, autoComplete }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string }) {
  return <label className="text-sm font-semibold">{label}
    <input className={inputClass} type={type} name={name} required={required} autoComplete={autoComplete} minLength={type === "tel" ? 7 : undefined} maxLength={type === "tel" ? 40 : 250} />
  </label>;
}
