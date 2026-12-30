import type { Metadata } from "next";
import { Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "10% Off Your Move",
  description: "Call Freedom Moving for a free estimate and claim the limited-time 10% off mailer offer.",
  robots: { index: false },
};

export default function MailerPage() {
  return (
    <section aria-labelledby="mailer-title" className="brand-offer text-white">
      <div className="mx-auto max-w-3xl text-center px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
        <div className="rounded-3xl border border-white/15 px-6 py-9 sm:p-16">
          <p className="mb-4 text-xs font-bold tracking-widest text-(--sunshine) uppercase">Limited-time mailer offer</p>
          <h1 id="mailer-title" className="text-4xl leading-none font-bold tracking-tight sm:text-5xl">
            <span className="mb-2 block text-6xl text-(--sunshine) sm:text-8xl">10% off</span>
            your move
          </h1>
          <p className="mt-5 max-w-sm mx-auto leading-relaxed text-white">Call for a free estimate and mention this mailer to claim your discount.</p>
          <a href="tel:+12674149751" className="mt-7 reference-button">
            <Phone size={17} aria-hidden="true" /> Call (267) 414-9751
          </a>
        </div>
      </div>
    </section>
  );
}
