import { MapPin, Star } from "lucide-react";
import QuoteStart from "@/components/QuoteStart";

export default function HomeHero() {
  return (
    <section className="reference-hero" aria-labelledby="moving-hero-title">
      <div className="reference-hero-inner">
        <div className="reference-hero-content">
          <p className="home-label"><MapPin size={17} aria-hidden="true" /> Family-owned · Miramar, FL</p>
          <h1 id="moving-hero-title">
            Fort Lauderdale Movers
            <em>You Can <span>Count On</span></em>
          </h1>
          <p className="reference-hero-description">From packing to furniture setup, we handle home and office moves across Florida.</p>
        </div>
        <QuoteStart />
        <ul className="home-highlights">
          <li>
            <span><strong>County’s Best</strong>4 years in a row</span>
          </li>
          <li>
            <a href="#customer-testimonials">
              <span>
                <span className="home-stars" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map(n => <Star key={n} fill="currentColor" strokeWidth={0} />)}
                </span>
                5-star Yelp reviews
              </span>
            </a>
          </li>
          <li>
            <span><strong>Florida moves</strong>Local &amp; statewide</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
