export interface Service {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  shortDescription: string;
  icon: string;
  heroImage?: string;
  features: string[];
  faqs: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "commercial-moving",
    name: "Commercial Moving",
    shortName: "Commercial",
    description: "Plan an office or small business move in Miramar and Broward County around building access, workstation inventory and your reopening schedule.",
    shortDescription: "Office and business relocations planned around your building and work schedule.",
    icon: "📦",
    features: ["Office furniture and boxed inventory", "Room and workstation labeling", "Loading and delivery coordination"],
    faqs: [
      { question: "What should I have ready for an office moving estimate?", answer: "List the workstations, large items and building access at both addresses. Share the dates your staff needs to be operational and any restrictions on loading." },
      { question: "Who should prepare computers and network equipment?", answer: "Ask your IT contact to back up, disconnect and label equipment. Confirm with your mover what is included and which items require separate handling." },
    ],
  },
  {
    slug: "residential-moving",
    name: "Residential Moving",
    shortName: "Residential",
    heroImage: "/images/residential-hero.jpg",
    description:
      "Professional residential moving services that take care of everything from start to finish. We handle packing, transport, and setup so you can focus on settling into your new home.",
    shortDescription:
      "Complete home moving services with packing, loading, and careful transport of all your belongings.",
    icon: "🏠",
    features: [
      "Full-service packing and unpacking",
      "Furniture disassembly and reassembly",
      "Floor and wall protection",
      "Careful handling of fragile items",
      "Discuss extra stops when requesting an estimate",
      "Date and crew availability confirmed when quoting",
    ],
    faqs: [
      {
        question: "How far in advance should I book my residential move?",
        answer:
          "We recommend booking at least 2-4 weeks in advance, especially during peak season (May-September). However, we can often accommodate last-minute moves depending on availability.",
      },
      {
        question: "Do you provide packing materials?",
        answer:
          "Yes! We bring all necessary packing materials including boxes, tape, bubble wrap, and furniture pads. Our team uses professional-grade supplies to keep your belongings protected.",
      },
      {
        question: "Are my belongings insured during the move?",
        answer:
          "Ask for the written valuation and claims terms before booking, especially for high-value items. Check what your own policy covers separately.",
      },
    ],
  },
  {
    slug: "apartment-moving",
    name: "Apartment Moving",
    shortName: "Apartment",
    heroImage: "/images/apartment-hero.jpg",
    description:
      "Apartment moves come with unique challenges like elevators, tight hallways, stairs, and building regulations. Our experienced crews handle every detail efficiently, ensuring your belongings are protected and your move stays smooth from start to finish.",
    shortDescription:
      "Expert apartment movers who handle stairs, elevators, and tight spaces with ease.",
    icon: "🏢",
    features: [
      "Experience with all apartment layouts",
      "Elevator and stairway expertise",
      "Building regulation compliance",
      "Furniture protection for tight spaces",
      "Quick turnaround times",
      "Flexible scheduling around building rules",
    ],
    faqs: [
      {
        question: "Can you handle moves with no elevator access?",
        answer:
          "Absolutely. Our crews regularly handle walk-up apartments and are experienced with carrying furniture up and down multiple flights of stairs safely.",
      },
      {
        question: "Do you coordinate with building management?",
        answer:
          "Yes, we can work with your building management to reserve elevators, loading docks, and ensure we comply with any move-in/move-out policies.",
      },
    ],
  },
  {
    slug: "local-moving",
    name: "Local Moving",
    shortName: "Local",
    heroImage: "/images/local-hero.jpg",
    description:
      "Moving across Broward County or anywhere in South Florida? Our local moving services are designed for efficiency and care, with planning for gated communities, condos, elevators, and Florida weather.",
    shortDescription:
      "Fast, reliable local moves throughout Broward County and South Florida.",
    icon: "📍",
    features: [
      "Based in Miramar, Florida",
      "Efficient routing to save time",
      "Crew and equipment planned for your inventory",
      "Competitive local rates",
      "Full packing services available",
      "Planning around property access",
    ],
    faqs: [
      {
        question: "What counts as a local move?",
        answer:
          "Generally, any move within a 50-mile radius is considered local. This covers Broward County and much of the surrounding South Florida area.",
      },
      {
        question: "How long does a typical local move take?",
        answer:
          "Timing depends on the inventory, crew size, distance, stairs and parking at both stops. Share these details when you ask for an estimated move duration.",
      },
    ],
  },
  {
    slug: "furniture-movers",
    name: "Furniture Moving",
    shortName: "Furniture",
    heroImage: "/images/furniture-hero.jpg",
    description:
      "From grand pianos to antique armoires, our specialty furniture movers handle your most valued pieces with expert care. We use professional-grade wrapping, padding, and transport techniques to ensure everything arrives in perfect condition.",
    shortDescription:
      "Specialty handling for pianos, antiques, pool tables, and heavy or fragile furniture.",
    icon: "🛋️",
    features: [
      "Piano and organ moving",
      "Pool table disassembly and setup",
      "Antique and heirloom protection",
      "Custom crating for fragile items",
      "Professional wrapping and padding",
      "Experienced heavy-item crews",
    ],
    faqs: [
      {
        question: "Can you move a grand piano?",
        answer:
          "Tell us the piano type, dimensions and stair access before requesting a quote. We can confirm whether your item and route can be accommodated.",
      },
      {
        question: "How do you protect antique furniture?",
        answer:
          "We use custom wrapping techniques with moving blankets, bubble wrap, and corner protectors. For extremely valuable or fragile pieces, we can build custom crates for maximum protection.",
      },
    ],
  },
  {
    slug: "long-distance-moving",
    name: "Long Distance Moving",
    shortName: "Long Distance",
    heroImage: "/images/longdistance-hero.jpg",
    description:
      "Planning a longer move from South Florida? Send your pickup and delivery locations, inventory and date so Freedom Movers can confirm route availability and explain the next steps.",
    shortDescription:
      "Ask about route availability, written estimates and delivery windows for a longer move.",
    icon: "🚚",
    features: [
      "Route and availability review",
      "Inventory and access planning",
      "Discussion of pickup and delivery windows",
    ],
    faqs: [
      {
        question: "How do you quote long distance moves?",
        answer:
          "Long distance moves are typically quoted based on the weight of your belongings and the distance traveled. We provide detailed estimates after understanding your specific needs.",
      },
      {
        question: "How long does a long distance move take?",
        answer:
          "Ask for the pickup and delivery windows in writing once the route and availability are confirmed. Travel distance, load size and access at each address affect scheduling.",
      },
    ],
  },
  {
    slug: "senior-moving",
    name: "Senior Moving",
    shortName: "Senior",
    heroImage: "/images/senior-hero.jpg",
    description:
      "Downsizing or transitioning to a new living arrangement is a big life change. Our senior moving specialists provide patient, compassionate service to make the transition as smooth and stress-free as possible for you and your family.",
    shortDescription:
      "Compassionate, patient moving services designed for seniors and their families.",
    icon: "❤️",
    features: [
      "Patient and compassionate service",
      "Downsizing assistance",
      "Careful handling of lifetime collections",
      "Coordination with senior communities",
      "Unpacking and setup at new location",
      "Flexible scheduling and pacing",
    ],
    faqs: [
      {
        question: "Can you help with downsizing decisions?",
        answer:
          "While we don't provide downsizing consulting, we can work with your family or a senior move manager to coordinate the logistics. We're happy to accommodate special requests and take extra time when needed.",
      },
      {
        question: "Do you work with senior living facilities?",
        answer:
          "Yes, we coordinate with senior living and retirement communities throughout Broward County and South Florida. We understand their move-in procedures and work within their schedules.",
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
