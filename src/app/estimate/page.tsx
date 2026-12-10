import EstimateCall from "@/components/EstimateCall";
import EstimateRequestForm from "@/components/EstimateRequestForm";
import { onlineIntakeEnabled } from "@/lib/intake";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/estimate", "Free Moving Estimate in South Florida", "Plan your move with Freedom Movers. Share your moving date, locations and access details for a free estimate.");

export default function EstimatePage() {
  if (onlineIntakeEnabled) return <EstimateRequestForm />;
  return <section className="mx-auto max-w-3xl px-5 py-12">
    <h1 className="mb-6 text-4xl font-bold">Plan your move with Freedom Movers</h1>
    <EstimateCall />
  </section>;
}
