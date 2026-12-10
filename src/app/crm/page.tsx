import { notFound } from "next/navigation";

export default async function CRMPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const { default: CRMApp } = await import("@/components/crm/CRMApp");
  return <CRMApp />;
}
