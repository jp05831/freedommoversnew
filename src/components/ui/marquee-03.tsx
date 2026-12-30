"use client";

import { useSyncExternalStore } from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee-03-utils/marquee";
import { yelpReviews } from "@/data/yelp-reviews";

const reviews = yelpReviews.filter(review => review.rating === 5);
type Review = (typeof reviews)[number];

function ReviewCard({ name, location, date, body }: Review) {
  return (
    <Card className="w-full min-h-56 p-5 sm:p-6 text-left shadow-sm">
      <CardContent>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-blue-50 font-bold text-(--reference-blue)">{name.split(" ").map(part => part[0]).join("")}</span>
          <div>
            <strong className="block text-sm">{name}</strong>
            <time className="block text-xs text-slate-600" dateTime={date}>{new Date(date).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" })}</time>
          </div>
          <span className="ml-auto flex gap-0.5 text-(--reference-red)" role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
          </span>
        </div>
        <p className="mt-3 text-xs font-semibold text-(--reference-blue)">{location}</p>
        <blockquote className="mt-2 whitespace-pre-line text-[0.9375rem] leading-relaxed text-slate-600">{body}</blockquote>
      </CardContent>
    </Card>
  );
}

const card = (review: Review) => <ReviewCard key={review.name + review.date} {...review} />;

// The server renders each review once. Mount only the visible animation tracks.
const queries = ["(min-width: 640px)", "(min-width: 1024px)", "(prefers-reduced-motion: reduce)"];
function subscribe(update: () => void) {
  const media = queries.map(query => window.matchMedia(query));
  media.forEach(item => item.addEventListener("change", update));
  return () => media.forEach(item => item.removeEventListener("change", update));
}
function viewportColumns() {
  const [tablet, desktop, reduced] = queries.map(query => window.matchMedia(query).matches);
  return reduced ? 0 : desktop ? 3 : tablet ? 2 : 1;
}

export default function VerticalMarqueeDemo() {
  const viewport = useSyncExternalStore(subscribe, viewportColumns, () => 0);
  const columns = Math.min(viewport, Math.floor(reviews.length / 2));
  return (
    <div className="mx-auto my-8 max-w-6xl">
      {!columns ? (
        <div className="mx-auto grid gap-5 sm:grid-cols-2 lg:grid-cols-3 motion-safe:h-[480px] sm:motion-safe:h-[540px] overflow-auto">
          {reviews.map(card)}
        </div>
      ) : (
        <div className="grid grid-flow-col auto-cols-fr gap-4 [mask-image:linear-gradient(transparent,black_6%,black_94%,transparent)]">
          {Array.from({ length: columns }, (_, index) => (
            <Marquee key={index} vertical reverse={index === 1} pauseOnHover className="h-[480px] sm:h-[540px] [--duration:145s] sm:[--duration:75s] lg:[--duration:55s]">
              {reviews.filter((_, i) => i % columns === index).map(card)}
            </Marquee>
          ))}
        </div>
      )}
    </div>
  );
}
