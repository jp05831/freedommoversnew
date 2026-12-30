export type Guide = { slug: string; title: string; description: string; sections: { title: string; content: string[] }[] };

export const guides: Guide[] = [
  { slug: "how-to-pack", title: "How to Pack for a Florida Move", description: "Pack room by room and protect furniture, artwork and boxes from rain and humidity on a Florida move.", sections: [
    { title: "Pack by weight, starting with what you rarely use", content: ["Use small cartons for books and dishes and reserve larger ones for light bedding. Fill gaps so items won’t shift, tape the bottom seam, then mark each carton with its destination room and contents.", "Label two sides of the box so the crew can read it while boxes are stacked. Set aside keys, documents, medicine and essentials for your first night."] },
    { title: "Keep furniture and cartons dry", content: ["Use a dry room to stage boxes and bring them to the loading area as needed. On a rainy day, keep towels handy and replace soggy cardboard before moving it.", "Dry furniture before wrapping it. Use moving blankets to protect surfaces and ask about material compatibility before applying plastic wrap directly to finished wood, leather or artwork."] },
    { title: "Prioritize fragile and awkward items", content: ["Wrap fragile items individually and keep glassware away from dense items in the box. Measure oversized art, mirrors and furniture before choosing a container, and photograph pieces that need extra care."] },
  ] },
  { slug: "flat-fee-moving", title: "What Is a Flat-Fee Move?", description: "Learn what a flat-fee moving quote may include and what to check before comparing it with hourly pricing in Florida.", sections: [
    { title: "What a flat fee covers", content: ["A flat-fee quote lists a set price for the work and conditions described in the written estimate. Check its inventory, addresses, stairs, packing, delivery window and services before comparing the total.", "An hourly quote charges for time under the mover’s terms. Ask when the clock starts and ends and whether travel time, supplies or minimums are separate."] },
    { title: "Which changes might affect a quote", content: ["A change to elevator access, carton count, delivery date or truck parking can change the job. Ask what happens if an elevator goes down or a closing moves to another day, then get any revised terms in writing."] },
    { title: "Compare equivalent Florida moves", content: ["Send the same inventory and access details to each mover. Ask for a breakdown of packing, materials, stairs, long carries and tolls so you can compare the same scope."] },
  ] },
  { slug: "average-moving-costs", title: "Florida Moving Cost Guide", description: "Understand what changes local and long-distance moving costs in Florida and how to collect comparable quotes.", sections: [
    { title: "Local moving costs", content: ["Crew time, inventory and how far it is from the truck to the door usually matter more than the distance for a nearby move. An elevator booking or a long carry can change the work even if the addresses are close."] },
    { title: "Long-distance moves within Florida", content: ["Between Florida cities, ask which travel, toll and delivery costs are included. Compare written estimates using the same inventory, pickup and delivery dates, and both addresses."] },
    { title: "Packing, assembly and storage", content: ["Ask which materials and rooms packing includes, whether furniture reassembly is within scope, and how a storage stop would affect transport. If using a third-party unit, get its fees directly from the facility."] },
    { title: "Keep costs predictable", content: ["Donate unneeded belongings before requesting estimates, reserve the elevator early and label boxes for their destination rooms. Check for minimums, access charges and rescheduling terms in writing."] },
  ] },
  { slug: "last-minute-moving-tips", title: "Last-Minute Moving Tips for Florida", description: "Use a short-notice checklist to prioritize movers, Florida condo paperwork, packing and moving-day access.", sections: [
    { title: "Start with the deadline and access", content: ["Write down the handover deadlines and list both addresses. If either building requires an elevator, association approval or permission to use a dock, call its manager first. Ask for an alternate slot as a backup."] },
    { title: "Send an inventory you can finish", content: ["Photograph each room and list major pieces before counting boxes. Tell the mover what will be packed, what needs help, and whether keys or pet arrangements are still pending."] },
    { title: "Pack what you need first", content: ["Take medicines, documents, chargers and keys in a separate bag. Stock up on labels and keep flattened cardboard and dry towels nearby if rain is likely. Confirm your crew and arrival window before committing to a building or lease handover."] },
  ] },
  { slug: "moving-checklist", title: "Florida Moving Day Checklist", description: "Plan your Florida move around condo elevators, HOA approvals, weather, access and the move-day handover.", sections: [
    { title: "Two weeks before", content: ["Request elevator reservations, loading instructions and paperwork from each building. Check HOA truck access, and share dates and inventory with the mover before finalizing the scope.", "Arrange utilities, key handovers and any overlap at your destination. Check which door is used for moves and send gate instructions to the day-of contact."] },
    { title: "The day before", content: ["Label rooms and boxes, clear walking paths and set aside an overnight bag. Confirm the truck parking spot and make sure someone can let the crew into each address.", "Check the forecast. Arrange dry staging and drinking water. If severe weather is expected, check in ahead of time about safe scheduling options."] },
    { title: "On moving day", content: ["Walk the pickup and delivery paths, then confirm items that stay behind. Check closets and cabinets before the truck leaves. When unloading is complete, review furniture placement and return any building keys or access cards."] },
  ] },
  { slug: "condo-moving", title: "Moving Into a Florida Condo", description: "Coordinate freight elevator reservations, truck staging, building paperwork and condo move windows in South Florida.", sections: [
    { title: "Reserve the service elevator and dock", content: ["Ask whether the elevator and loading area require separate bookings. Record case or reservation numbers and ask about vehicle height and length limits before choosing a truck route."] },
    { title: "Get both sets of building rules in writing", content: ["Request vendor check-in instructions, hallway protection rules, deposits and any certificate requirements. Send the actual building rules to the mover early, especially when two properties have narrow operating windows."] },
    { title: "Measure the path all the way to the unit", content: ["Check doors, stair turns and elevator depth with the largest furniture item in mind. Ask whether the building has a covered staging spot so cartons stay dry when it rains."] },
  ] },
  { slug: "moving-in-florida-weather", title: "Moving in Florida Heat and Rain", description: "Protect boxes and furniture during a Florida move with a dry staging area, weather planning and safer timing.", sections: [
    { title: "Plan for a change in the weather", content: ["Check the forecast at both addresses. Ask about covered unloading, keep cardboard off wet ground and leave timing flexibility for passing storms. Discuss alternate timing if conditions become unsafe."] },
    { title: "Reduce heat exposure", content: ["If your building permits it, use an earlier window. Keep drinking water accessible, arrange a shaded break space, and move temperature-sensitive belongings separately under appropriate conditions."] },
    { title: "Protect furniture from humidity", content: ["Dry furniture before wrapping, use padding suitable for the surface and unwrap moisture-sensitive pieces promptly after arrival. Keep boxes away from open garage doors and wet threshold mats."] },
  ] },
];

guides.push({
  slug: "storage-planning",
  title: "Florida Storage Planning",
  description: "Plan short-term or long-term storage for a Florida move and prepare items before loading them into a rented unit.",
  sections: [
    { title: "Choose a unit with the right access", content: ["Ask a storage provider about vehicle clearance, moves after office hours and any reservations for indoor loading. Measure the unit door and confirm where a truck can stage."] },
    { title: "Compare short- and long-term needs", content: ["For a brief gap between moves, keep essentials accessible near the front. For longer storage, ask about moisture and temperature controls, especially if you’re storing art, paperwork or wood furniture."] },
    { title: "Plan your own storage arrangement", content: ["Check the provider’s payment, access and insurance terms before reserving a unit. Keep gate credentials and facility rules handy for pickup and delivery planning."] },
  ],
});

export const resourceLinks = [
  { label: "Moving Cost Calculator", href: "/moving-cost-calculator" },
  { label: "Moving FAQ", href: "/faq" },
  ...guides.map(guide => ({ label: guide.title, href: `/resources/${guide.slug}` })),
  { label: "Moving Blog", href: "/blog" },
];
