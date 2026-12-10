import Link from "next/link";
import { InteractiveChecklist, MovingCalculators } from "@/components/MovingTools";
import { Breadcrumbs, QuoteLinks } from "@/components/SeoContent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/moving-tools", "Moving Box Calculator, Truck Space & Checklist", "Estimate boxes and truck space, plan moving tasks by week and learn what to prepare before requesting a moving quote.");

export default function MovingToolsPage() {
  return <>
    <Breadcrumbs items={[{ label: "Moving guides", href: "/blog" }, { label: "Moving tools", href: "/moving-tools" }]} />
    <div className="mx-auto max-w-3xl space-y-8 px-5 py-10 text-gray-800">
      <h1 className="text-4xl font-bold">Moving calculators and checklist</h1>
      <section>
        <h2 className="mb-2 text-2xl font-bold">How many boxes and how much truck space do I need?</h2>
        <p>Choose your home size and the amount you plan to move. These planning estimates use approximate inventory by home size and allow extra volume for loading. Measure bulky items separately and check truck dimensions and payload with the provider.</p>
        <MovingCalculators />
        <p>Use small boxes for heavy items like books, medium boxes for household items and large boxes for lighter items such as linens.</p>
      </section>
      <section id="checklist" className="scroll-mt-24">
        <h2 className="mb-4 text-2xl font-bold">Your moving checklist</h2>
        <InteractiveChecklist />
      </section>
      <section>
        <h2 className="mb-2 text-2xl font-bold">Get an estimate for your move</h2>
        <p className="mb-4">Share your inventory, date, mileage, stairs, elevator access, packing and specialty items for a tailored estimate. Read <Link className="underline" href="/blog/moving-costs-miramar">what affects moving prices</Link> before comparing quotes.</p>
        <QuoteLinks />
      </section>
    </div>
  </>;
}
