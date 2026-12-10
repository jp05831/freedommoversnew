import { business, phoneHref } from "@/data/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata("/privacy-policy", "Website Privacy", "How Freedom Movers handles quote request information and website measurement."), robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return <section className="mx-auto max-w-3xl space-y-5 px-5 py-12 text-gray-800">
    <h1 className="text-4xl font-bold">Website privacy</h1>
    <h2 className="text-2xl font-bold">Move inquiries</h2>
    <p>When you send an online quote request, we receive the contact and move details you provide so we can respond to your inquiry. The booking planner keeps details in memory as you move between its steps.</p>
    <h2 className="text-2xl font-bold">Website measurement</h2>
    <p>When analytics is enabled, Google Analytics measures page visits and actions such as tapping to call or using a calculator. We do not send quote form fields or phone numbers to Google Analytics.</p>
    <h2 className="text-2xl font-bold">Contact</h2>
    <p>For questions about your information, call {business.name} at <a className="underline" href={phoneHref}>{business.phone}</a>.</p>
  </section>;
}
