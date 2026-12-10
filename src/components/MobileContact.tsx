import Link from "next/link";
import { phoneHref } from "@/data/business";

export default function MobileContact() {
  return <nav aria-label="Contact shortcuts" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-gray-200 bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-center text-sm font-bold shadow-lg md:hidden">
    <a className="rounded-lg px-2 py-3 text-[#354722]" href={phoneHref}>Call now</a>
    <Link className="rounded-lg bg-[#465b2c] px-2 py-3 text-white" href="/estimate">Get a free quote</Link>
  </nav>;
}
