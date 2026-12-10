import { business, phoneHref } from "@/data/business";

export default function EstimateCall() {
  return <div className="rounded-2xl bg-white p-7 text-[#242424] shadow-sm">
    <h2 className="text-2xl font-bold">Get a free moving estimate</h2>
    <p className="my-4 text-gray-700">Have your moving date, pickup and delivery ZIP codes, and any stairs or large items ready when you call.</p>
    <a className="inline-block rounded-lg bg-[#465b2c] px-5 py-3 font-bold text-white" href={phoneHref}>Call {business.phone}</a>
  </div>;
}
