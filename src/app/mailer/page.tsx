import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { business, phoneHref } from "@/data/business";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata("/mailer", "10% Off Your Move", "Call Freedom Movers for a free estimate and claim the limited-time 10% off mailer offer."),
  robots: { index: false },
};

export default function MailerPage() {
  return (
    <section aria-labelledby="mailer-title" className="bg-[#17251c] text-white">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
        <div className="relative isolate overflow-hidden rounded-3xl border border-white/15 px-6 py-9 sm:p-16">
          {/* Prebuilt variants keep responsive loading available on static hosting. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/mailer-moving-960.webp" srcSet="/images/mailer-moving-480.webp 480w, /images/mailer-moving-960.webp 960w, /images/mailer-moving-1440.webp 1440w" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 94vw, 960px" width="960" height="540" fetchPriority="high" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#17251c] via-[#17251c]/90 to-[#17251c]/65" />
          <p className="mb-4 text-xs font-bold tracking-widest text-[#d8f58a] uppercase">Limited-time mailer offer</p>
          <h1 id="mailer-title" className="text-4xl leading-none font-bold tracking-tight sm:text-5xl">
            <span className="mb-2 block text-6xl text-[#d8f58a] sm:text-8xl">10% off</span>
            your move
          </h1>
          <p className="mt-5 max-w-sm leading-relaxed text-white/85">Call for a free estimate and mention this mailer to claim your discount.</p>
          <a href={phoneHref} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#d8f58a] px-4 font-bold text-[#17251c] hover:bg-[#e7ffab]">
            <Phone size={17} aria-hidden="true" /> Call {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
