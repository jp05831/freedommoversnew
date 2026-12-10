type Article = {
  slug: string;
  title: string;
  summary: string;
  published: string;
  updated: string;
  sections: { title: string; text: string }[];
  links: { label: string; href: string }[];
  comparison?: { factor: string; detail: string }[];
};

export const articles: Article[] = [
  {
    slug: "moving-costs-miramar",
    title: "How Much Do Movers Cost in Miramar, Florida?",
    summary: "A Miramar moving quote depends on inventory, crew time, access at both addresses, travel and packing. Compare written estimates using the same inventory and ask which events can change the total.",
    published: "2026-12-09",
    updated: "2026-12-09",
    sections: [
      { title: "What affects a two-bedroom apartment move?", text: "Two apartments with the same number of bedrooms can take different amounts of time. A packed second-floor walk-up with a nearby loading spot may be simpler than a ground-floor unit at the far end of a complex. List boxes, large furniture and any disassembly, then note how the crew reaches the truck at each address." },
      { title: "How many movers do I need, and how long will it take?", text: "Share your inventory, large items, flights of stairs and the loading path so the mover can size the crew. A larger crew may shorten loading time, but an elevator or loading reservation can limit how much work happens in parallel. Ask for the expected time window and what happens if work runs past it." },
      { title: "What should a professional moving estimate include?", text: "Ask for a written scope covering labor, transport, supplies, packing, furniture disassembly and reassembly as applicable. Ask about minimums, travel time, equipment, cancellation terms and who pays for building reservations. Compare the total for the same scope and keep a copy of any changes." },
    ],
    comparison: [
      { factor: "Inventory", detail: "List each large piece, estimated boxes and items in garages or storage cages." },
      { factor: "Access", detail: "Share flights of stairs, service-elevator reservations and walking distance to the truck." },
      { factor: "Travel", detail: "Confirm both addresses and any intermediate stops. Ask how travel is charged." },
      { factor: "Packing and setup", detail: "Specify which items need packing, disassembly or reassembly. Ask about materials." },
    ],
    links: [
      { label: "Local movers in Miramar", href: "/areas-served/miramar" },
      { label: "Apartment moving services", href: "/services/apartment-moving" },
      { label: "Moving tools and checklist", href: "/moving-tools" },
    ],
  },
  {
    slug: "choosing-a-florida-mover",
    title: "How to Choose a Moving Company in Florida",
    summary: "Start with the mover’s registration, then compare written estimates, who will perform the work and the claims process. For household moves within Florida, FDACS requires intrastate movers to register.",
    published: "2026-12-09",
    updated: "2026-12-09",
    sections: [
      { title: "How can I compare movers in Miramar?", text: "Ask for the legal business name and registration details, then check them with the appropriate agency. Get an estimate for the same list of items and access at both addresses. Ask whether the company will carry the shipment or arrange transport through another company." },
      { title: "Which agency covers my move?", text: "Start with FDACS for household moves entirely within Florida. If household goods cross state lines, consult FMCSA’s Protect Your Move resources and verify the carrier’s interstate authority. Check whether local requirements apply to your move." },
      { title: "What should I do before signing?", text: "Get the agreed inventory, pickup and delivery details, pricing terms, valuation and contact information in writing. Keep a copy. Ask for clarification if the price changes unexpectedly or you’re asked to sign a blank document." },
    ],
    links: [
      { label: "Florida Department of Agriculture and Consumer Services moving guidance", href: "https://www.fdacs.gov/Consumer-Resources/Consumer-Rights-and-Responsibilities/Moving-Within-Florida" },
      { label: "FMCSA tips for interstate moves", href: "https://www.fmcsa.dot.gov/protect-your-move/tips-for-success" },
      { label: "Compare the factors that affect moving estimates", href: "/blog/moving-costs-miramar" },
    ],
  },
  {
    slug: "moving-day-checklist",
    title: "Moving Day Checklist for South Florida",
    summary: "Confirm access, finish labeling and set aside your essentials before the truck arrives. Start several weeks ahead if your move depends on an elevator reservation, lease handover or closing date.",
    published: "2026-12-09",
    updated: "2026-12-09",
    sections: [
      { title: "When should I book movers?", text: "Request availability as soon as you have a likely date, particularly if you need a weekend or a narrow building window. Confirm how date changes work if a closing or lease start is still tentative." },
      { title: "What should I do the day before moving?", text: "Clear walking paths, finish packing and label boxes by destination room. Verify the truck entrance and elevator booking at both addresses. Keep medication, keys, documents and chargers with you." },
      { title: "What if it rains on moving day?", text: "Discuss with your mover how to keep the loading route safe and where boxes can wait under cover. Ask how the crew handles delays when conditions make outdoor work unsafe." },
    ],
    links: [
      { label: "Open the interactive moving checklist", href: "/moving-tools#checklist" },
      { label: "Read about apartment moving", href: "/services/apartment-moving" },
      { label: "Explore areas we serve", href: "/areas-served" },
    ],
  },
];
