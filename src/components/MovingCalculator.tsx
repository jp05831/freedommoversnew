"use client";

import { draftInquiry, InquiryDelivery, staticSite } from "@/components/InquiryDelivery";

import { trackLead } from "@/lib/analytics";

import { useRef, useState, type FormEvent } from "react";
import { accessOptions, addOns, homeSizes, inventoryTypes, isFloridaZip, moveTypes, packingOptions } from "@/lib/florida-quote";

const steps = ["Route", "Access", "Inventory", "Contact"];

export default function MovingCalculator() {
  const [draft, setDraft] = useState("");
  const [step, setStep] = useState(0);
  const values = useRef<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<{ id: string; planningPriceCents?: number }>();
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

  function save(form: HTMLFormElement) {
    Object.assign(values.current, Object.fromEntries(new FormData(form)));
    if (step === 2) addOns.forEach(item => { values.current[item] = form.querySelector<HTMLInputElement>(`[name="${item}"]`)?.checked ? "yes" : ""; });
  }

  function changeStep(next: number) {
    setError("");
    setDraft("");
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    save(event.currentTarget);
    const fields = values.current;
    if (!step && (![fields.fromZip, fields.toZip].every(isFloridaZip))) {
      setError("Enter a Florida ZIP code for both addresses.");
      return;
    }
    if (step < steps.length - 1) {
      changeStep(step + 1);
      return;
    }
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (staticSite) {
      const inventory = inventoryTypes.filter(item => Number(fields[item]) > 0).map(item => fields[item] + " " + item);
      setDraft(draftInquiry({
        kind: submitter?.value || "quote", name: fields.name, phone: fields.phone, email: fields.email,
        from: [fields.fromStreet, fields.fromCity, fields.fromZip, fields.fromAccess].join(", "),
        to: [fields.toStreet, fields.toCity, fields.toZip, fields.toAccess].join(", "),
        date: fields.date, type: fields.type,
        message: [fields.size, fields.bedrooms + " bedrooms", "Packing: " + fields.packing,
          ...inventory, ...addOns.filter(item => fields[item] === "yes"), fields.notes].filter(Boolean).join(", "),
      }));
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: submitter?.value === "callback" ? "callback" : "quote", name: fields.name, email: fields.email, phone: fields.phone,
          movePlan: { ...fields, additional: addOns.filter(item => fields[item] === "yes").join(", "), inventory: Object.fromEntries(inventoryTypes.map(item => [item, Number(fields[item] || 0)])) },
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn’t save your request.");
      if (result.id) trackLead("generate_lead", submitter?.value === "callback" ? "callback" : "quote");
      setSuccess(result);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "We couldn’t save your request. Please try again.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  const input = (name: string, label: string, options: React.ComponentProps<"input"> = {}) =>
    <label>{label}<input name={name} defaultValue={values.current[name]} required {...options} /></label>;
  const select = (name: string, label: string, options: readonly string[]) =>
    <label>{label}<select name={name} required defaultValue={values.current[name] ?? ""}><option value="">Choose one</option>{options.map(option => <option key={option}>{option}</option>)}</select></label>;

  return <div className="fl-calculator" id="move-planner">
    {success ? <div role="status"><h2>Your request was saved</h2><p>Reference {success.id}</p>{success.planningPriceCents !== undefined &&
      <p>Planning estimate {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(success.planningPriceCents / 100)}. Your written quote will confirm scope and price.</p>}</div> :
      <>
        <ol className="fl-progress" aria-label="Quote request progress">{steps.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined} data-complete={index < step}><span>{index + 1}</span>{label}</li>)}</ol>
        <h2 ref={heading} tabIndex={-1}>{["Where and when are you moving?", "Tell us about both properties", "What are you taking with you?", "How can we reach you?"][step]}</h2>
        <form onChange={() => setDraft("")} onSubmit={handleSubmit} key={step}>
          {step === 0 && <>
            <div className="fl-fields">{input("date", "Estimated moving date", { type: "date", min: today })}{select("type", "Type of move", moveTypes)}</div>
            {(["from", "to"] as const).map(end => <fieldset className="fl-fields" key={end}><legend>{end === "from" ? "Pickup address" : "Destination address"} · Florida</legend>
              {input(end + "Street", "Street address", { maxLength: 120 })}{input(end + "City", "City", { maxLength: 60 })}
              {input(end + "Zip", "Florida ZIP code", { inputMode: "numeric", maxLength: 10, pattern: "[0-9]{5}(-[0-9]{4})?" })}</fieldset>)}
          </>}
          {step === 1 && <div className="fl-fields">{select("size", "Property size or type", homeSizes)}{input("bedrooms", "Number of bedrooms", { type: "number", min: 0, max: 15, step: 1 })}{select("fromAccess", "Pickup stairs or elevator access", accessOptions)}{select("toAccess", "Delivery stairs or elevator access", accessOptions)}</div>}
          {step === 2 && <>
            <fieldset className="fl-fields"><legend>Furniture and cartons</legend>{inventoryTypes.map(item => <label key={item}>{item}<input type="number" name={item} min="0" max="200" defaultValue={values.current[item] ?? "0"} /></label>)}</fieldset>
            {select("packing", "Packing requirements", packingOptions)}
            <fieldset className="fl-options"><legend>Additional help to discuss</legend>{addOns.map(item => <label key={item}><input type="checkbox" name={item} value="yes" defaultChecked={values.current[item] === "yes"} />{item}</label>)}</fieldset>
            <label>Other items or access notes <textarea name="notes" rows={3} maxLength={500} defaultValue={values.current.notes} /></label>
          </>}
          {step === 3 && <div className="fl-fields">{input("name", "Name", { autoComplete: "name", maxLength: 120 })}{input("email", "Email", { type: "email", autoComplete: "email", maxLength: 254 })}{input("phone", "Phone", { type: "tel", autoComplete: "tel", maxLength: 40 })}</div>}
          {error && <p className="fl-form-error" role="alert">{error}</p>}
          <div className="fl-form-actions">
            {step > 0 && <button className="reference-button reference-button-outline" disabled={busy} type="button" onClick={event => { if (event.currentTarget.form) save(event.currentTarget.form); changeStep(step - 1); }}>Back</button>}
            {step < 3 ? <button className="reference-button" type="submit">Continue</button> : <>
              <button className="reference-button" type="submit" value="quote" disabled={busy}>{busy ? "Saving…" : "Request a Quote"}</button>
              <button className="reference-button reference-button-outline" type="submit" value="callback" disabled={busy}>Request a Callback</button>
            </>}
          </div>
          {staticSite && step === 3 && <InquiryDelivery draft={draft} />}
        </form>
      </>}
  </div>;
}
