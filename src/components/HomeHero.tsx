import { ArrowRight, Phone } from "lucide-react";
import EstimateWizard from "@/components/EstimateWizard";
import EstimateCall from "@/components/EstimateCall";
import { onlineIntakeEnabled } from "@/lib/intake";
import { business, phoneHref } from "@/data/business";

export default function HomeHero() {
  return (
    <section className="moving-hero" aria-labelledby="moving-hero-title">
      <div className="moving-hero-layout">
        <div className="moving-hero-copy">
          <div className="moving-hero-badge">
            <span className="moving-hero-badge-dot" />
            FAMILY-OWNED. LOCALLY ROOTED.
          </div>
          <h1 id="moving-hero-title">
            Your Trusted Local Movers <em>in Miramar, FL</em>
          </h1>
          <p>
            <strong>A fresh start. A familiar team.</strong> {business.name} is your
            family-owned moving company in Miramar, serving Broward County and
            surrounding South Florida communities.
          </p>
          <p>
            From the first box to the last piece of furniture, we handle the
            details so you can settle into what comes next. Local knowledge,
            careful hands, and people you can count on.
          </p>
          <div className="moving-hero-buttons">
            <a className="moving-hero-call" href={phoneHref}>
              <Phone size={17} aria-hidden="true" /> Call {business.phone}
            </a>
            <a className="moving-hero-cta" href="#hero-estimate">
              Get my free quote <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div id="hero-estimate" className="moving-hero-estimate">
          {onlineIntakeEnabled ? <EstimateWizard hero /> : <EstimateCall />}
        </div>
      </div>
    </section>
  );
}
