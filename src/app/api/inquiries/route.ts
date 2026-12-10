import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
const failure = (message: string, status: number) => NextResponse.json({ error: message }, { status, headers: { "Cache-Control": "no-store" } });
const clean = (value: unknown, limit: number) => typeof value === "string" ? value.trim().slice(0, limit) : "";

// Public intake only. CRM access and lead-provider authentication are separate boundaries.
export async function POST(request: Request) {
  if (!process.env.DATABASE_URL || !process.env.CRM_INTAKE_ORGANIZATION_ID) return failure("Online inquiries are temporarily unavailable. Please call us instead.", 503);
  const origin = request.headers.get("origin");
  const allowed = (process.env.CRM_INTAKE_ALLOWED_ORIGINS || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").split(",").map(x => x.trim());
  if (!origin || !allowed.includes(origin)) return failure("This request origin is not allowed.", 403);
  if (Number(request.headers.get("content-length") || 0) > 16000) return failure("Request is too large.", 413);
  let body: Record<string, unknown>;
  try { const raw = await request.text(); if (raw.length > 16000) return failure("Request is too large.", 413); body = JSON.parse(raw); if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error(); }
  catch { return failure("Invalid request.", 400); }
  if (clean(body.website, 250)) return failure("Invalid request.", 400);
  const submissionKey = clean(body.submissionKey, 80);
  const name = clean(body.name, 120), phone = clean(body.phone, 40), email = clean(body.email, 254);
  const originAddress = clean(body.origin, 250), destinationAddress = clean(body.destination, 250);
  const date = clean(body.moveDate, 10), source = clean(body.source, 80) || "Website";
  const notes = clean(body.notes, 3000), size = clean(body.moveSize, 120);
  if (!/^[a-zA-Z0-9-]{16,80}$/.test(submissionKey) || !/^[0-9]{7,15}$/.test(phone.replace(/\D/g, "")) || !originAddress || !destinationAddress || (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T12:00:00Z`))))) return failure("Please check your contact and move details.", 400);
  try {
    const existing = await prisma.lead.findUnique({ where: { submissionKey }, select: { id: true } });
    if (existing) return NextResponse.json({ received: true });
    await prisma.customer.create({ data: { organizationId: process.env.CRM_INTAKE_ORGANIZATION_ID, name: name || "Website inquiry", phone, email: email || null, addresses: [originAddress], source, notes: notes || null, leads: { create: { submissionKey, originAddress, destinationAddress, moveDate: date ? new Date(`${date}T12:00:00Z`) : null, source, notes: [size && `Move size: ${size}`, notes].filter(Boolean).join("\n") || null } } } });
    return NextResponse.json({ received: true }, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return NextResponse.json({ received: true });
    console.error("Inquiry intake failed", error instanceof Error ? error.message : "unknown error");
    return failure("We could not receive your request. Please call us instead.", 503);
  }
}
