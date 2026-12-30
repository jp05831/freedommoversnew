import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

import { validateMovePlan } from "@/lib/florida-quote";
import { planningPrice } from "@/lib/move-pricing";

const kinds = new Set(["quote", "callback", "contact", "booking"]);
const limits: Record<string, number> = {
  name: 120, email: 254, phone: 40, from: 240, to: 240,
  date: 40, type: 80, source: 80, message: 2000,
};

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Please use the Freedom Moving form." }, { status: 403 });
  }
  let data: Record<string, unknown>;
  try {
    const payload = await request.text();
    if (payload.length > 8192) return Response.json({ error: "Request is too long." }, { status: 413 });
    data = JSON.parse(payload);
    if (!data || Array.isArray(data) || typeof data !== "object") throw new Error("Invalid submission");
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const kind = typeof data.kind === "string" ? data.kind : "";
  const fields = Object.fromEntries(Object.entries(limits).map(([key, max]) => [
    key, typeof data[key] === "string" ? data[key].trim().slice(0, max) : "",
  ]));
  const movePlan = data.movePlan === undefined ? undefined : validateMovePlan(data.movePlan);
  if (data.movePlan !== undefined && (!movePlan || (kind !== "quote" && kind !== "callback"))) {
    return Response.json({ error: "Check both Florida addresses, your preferred date and the move details." }, { status: 400 });
  }
  if (movePlan) {
    fields.from = `${movePlan.fromStreet}, ${movePlan.fromCity}, FL ${movePlan.fromZip}`;
    fields.to = `${movePlan.toStreet}, ${movePlan.toCity}, FL ${movePlan.toZip}`;
    fields.date = movePlan.date;
    fields.type = movePlan.type;
  }
  const phoneValid = /^\+?[\d().\s-]{7,40}$/.test(fields.phone) && fields.phone.replace(/\D/g, "").length >= 10;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email);
  if (!kinds.has(kind) || !fields.name || (kind === "contact" ? !emailValid : !phoneValid) ||
    (fields.email && !emailValid) || ((kind === "quote" || kind === "booking") && (!fields.from || !fields.to))) {
    return Response.json({ error: "Check the required contact and move details." }, { status: 400 });
  }

  const id = randomUUID();
  const directory = process.env.FREEDOM_INQUIRIES_DIR
    ? resolve(process.env.FREEDOM_INQUIRIES_DIR)
    : join(/* turbopackIgnore: true */ process.cwd(), ".local", "inquiries");
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(join(directory, `${id}.json`), JSON.stringify({ id, kind, ...fields, ...(movePlan && { movePlan }), receivedAt: new Date().toISOString() }), { flag: "wx", mode: 0o600 });
    const planningPriceCents = kind === "quote" && movePlan ? planningPrice(movePlan) : undefined;
    return Response.json({ id, planningPriceCents }, { status: 201 });
  } catch (error) {
    console.error("Unable to save a Freedom Moving inquiry", error instanceof Error ? error.message : "");
    return Response.json({ error: "We couldn’t save your request. Try again or call us." }, { status: 503 });
  }
}
