export type Illustration = "calendar" | "florida" | "truck" | "stopwatch" | "small" | "office" | "glove" | "packing" | "tote" | "bundle" | "piano" | "art";

type ServicePlan = {
  included: string[];
  first: string;
  next: string;
  florida: string;
  question: string;
  answer: string;
};

export interface Service extends ServicePlan {
  slug: string;
  name: string;
  shortDescription: string;
  illustration: Illustration;
  category: "Moving" | "Services" | "Storage";
  draft?: true;
}

export const services: Service[] = [
  {
    slug: "after-hours-moving", name: "24/7 All Year Round Moves", illustration: "calendar", category: "Moving", draft: true,
    shortDescription: "Plan around a shift, a lease handoff, or a building that limits daytime move hours.",
    included: ["Requested dates and time windows", "Building access and truck staging review", "An alternate date or window"],
    first: "Share the exact date, earliest access time and latest handover time at each address.",
    next: "Ask building management about after-hours access, noise rules and freight elevator staffing.",
    florida: "For overnight moves in South Florida, confirm that gated entry and loading areas will remain accessible for the whole move.",
    question: "Can I book an overnight or holiday move?", answer: "Overnight, holiday and year-round availability are awaiting confirmation. Call during posted business hours about your preferred date.",
  },
  {
    slug: "residential-moving", name: "Local Residential Moves", illustration: "florida", category: "Moving",
    shortDescription: "Move from one Florida home to the next with a plan for furniture, boxes and building access.",
    included: ["Household inventory and route planning", "Furniture padding, loading and transport", "Unloading by room at your destination"],
    first: "Share what needs to move, what you’ll pack yourself and the largest item in each room.",
    next: "Walk through access at both homes, then label boxes by room so unloading can follow your floor plan.",
    florida: "For a Miramar or Pembroke Pines move, check guest gate approvals and where the truck can stop before moving day.",
    question: "Should I empty dresser drawers?", answer: "Empty drawers containing fragile, valuable or heavy items. Ask about light items when you send your inventory because the answer depends on the furniture and the carry path.",
  },
  {
    slug: "long-distance-moving", name: "Long Distance Moves Within Florida", illustration: "truck", category: "Moving",
    shortDescription: "Plan an intrastate relocation with pickup, travel and delivery coordinated around both Florida addresses.",
    included: ["Pickup and destination planning", "Inventory and access review", "Loading, Florida transport and unloading"],
    first: "Send both Florida addresses, ideal dates and a room-by-room inventory. Flag any gap between closing and key handoff.",
    next: "Review the proposed route and delivery window with the team before scheduling.",
    florida: "For moves between Florida cities, plan around the actual truck route, tolls and access times. A building elevator window can matter as much as road distance.",
    question: "Can I book a move if I’m still waiting for keys?", answer: "Share your expected access times and explain what may change. Confirm pickup and delivery timing before signing off on the move plan.",
  },
  {
    slug: "last-minute-moving", name: "Last Minute Moves", illustration: "stopwatch", category: "Moving",
    shortDescription: "Send the essential details fast so we can check options for a short-notice Florida move.",
    included: ["Availability check for your requested window", "A prioritized inventory and access review", "Timing and packing discussion"],
    first: "Send both addresses, your handover deadline and a short list of everything that won’t fit in a personal vehicle.",
    next: "Tell us which belongings are already packed. Keep a backup time window if your building allows one.",
    florida: "Call condo or HOA management immediately to check whether moving reservations or paperwork can be arranged on your timeline.",
    question: "Does a quote request reserve a crew today?", answer: "A request starts an availability check. Wait for the team to confirm the schedule before making handover or elevator commitments.",
  },
  {
    slug: "small-moves", name: "Small Moves", illustration: "small", category: "Moving", draft: true,
    shortDescription: "Scope a studio, a partial move or a few pieces of furniture with a short inventory.",
    included: ["Item dimensions and photos", "Pickup and drop-off access review", "Discussion of job minimums and timing"],
    first: "Measure the largest piece and share it alongside your box count and photos.",
    next: "Check the carry distance and any building reservations for both stops.",
    florida: "Even one sofa may require a reserved loading bay at a South Florida condo. Confirm rules before selecting a time.",
    question: "Is there a minimum for a single-item move?", answer: "The minimum scope and pricing for standalone small moves need confirmation.",
  },
  {
    slug: "office-moving", name: "Office & Commercial Moves", illustration: "office", category: "Moving",
    shortDescription: "Coordinate furniture, workstations and labeled cartons around your business handover.",
    included: ["Floor plan and department inventory", "Loading and transport of agreed items", "Unloading to designated rooms or zones"],
    first: "Assign a point of contact at each office and label assets by department, room and destination.",
    next: "Review dock reservations, truck clearance and equipment boundaries. Arrange IT shutdown and reconnection with your own team.",
    florida: "Ask both commercial property managers about visitor access, loading windows and any vendor paperwork before committing to a move date.",
    question: "Can departments move in phases?", answer: "Share your phase order, work deadlines and building windows when you request a quote. The team can review what fits your move.",
  },
  {
    slug: "white-glove-moving", name: "White Glove Moves", illustration: "glove", category: "Services", draft: true,
    shortDescription: "Plan room-by-room placement and handling instructions for a detail-sensitive move.",
    included: ["Placement notes and access measurements", "Item-by-item handling discussion", "Review of unpacking and debris requests"],
    first: "Send the room plan, surface materials and photos of unusually fragile pieces.",
    next: "Confirm the handling and placement checklist in writing before agreeing to specialty services.",
    florida: "For designer furniture in a coastal condo, verify freight elevator clearance and whether the loading area is covered.",
    question: "Is unpacking and debris removal included?", answer: "The service scope and any add-ons have yet to be approved. Ask about your specific needs rather than assuming they are included.",
  },
  {
    slug: "packing-services", name: "Full Packing Services", illustration: "packing", category: "Services",
    shortDescription: "Get help boxing up whole rooms, with an inventory and packing plan tailored to what you’re moving.",
    included: ["Room-by-room packing scope", "Packing of agreed household belongings", "Carton labels by destination room"],
    first: "Choose the rooms to pack and identify fragile items, valuables or anything you’ll transport yourself.",
    next: "Set aside a first-night bag and agree on the labeling system before cartons are sealed.",
    florida: "Keep packed cartons away from damp garages and open loading areas. Let items dry before boxing them, especially after a rainy day.",
    question: "Can I pack my own kitchen and get help with the rest?", answer: "Yes. List the rooms or categories you want included so your quote reflects the scope.",
  },
  {
    slug: "plastic-bin-rentals", name: "Plastic Moving Bin Rentals", illustration: "tote", category: "Services", draft: true,
    shortDescription: "Plan how many stackable totes you need and when you would return them.",
    included: ["Tote count and size planning", "Requested delivery and return windows", "Access and empty-bin stacking discussion"],
    first: "Estimate the number of cartons you’ll replace and note any large items that require a different container.",
    next: "Leave enough time to empty the totes after moving and identify where they can be collected.",
    florida: "Rigid totes can help on damp walkways. Keep lids closed and dry the contents before sealing containers.",
    question: "Are bin delivery and pickup available?", answer: "Reusable-bin inventory, delivery zones and pickup terms have yet to be confirmed.",
  },
  {
    slug: "packing-supply-delivery", name: "Box Bundles & Supply Delivery", illustration: "bundle", category: "Services", draft: true,
    shortDescription: "Choose cartons and packing materials by room, item weight and fragility.",
    included: ["Carton sizes by item type", "Paper, tape and labeling checklist", "Requested delivery access and timing"],
    first: "Count heavy books, glassware and hanging clothes separately from bulky linens.",
    next: "Use smaller cartons for dense items and check who can take delivery or sign at your building.",
    florida: "Set aside a dry staging area so cardboard and paper stay off damp floors and outdoor walkways.",
    question: "Can I order boxes without booking a move?", answer: "Bundle contents, standalone orders and delivery eligibility are awaiting confirmation.",
  },
  {
    slug: "piano-moving", name: "Piano Moves", illustration: "piano", category: "Services", draft: true,
    shortDescription: "Prepare a specialty move plan around your piano’s dimensions, stairs and access.",
    included: ["Instrument model and measurements", "Stairs, turns and entry review", "Equipment and crew requirements to confirm"],
    first: "Share the piano type, approximate dimensions and photos of the route at both addresses.",
    next: "Flag stairs, tight turns and soft flooring so a qualified crew can review the route and equipment.",
    florida: "Plan protection from rain during transitions between the building and truck. Ask a piano technician about tuning after the move.",
    question: "Can you move a grand piano down steps?", answer: "Grand piano and stair capability must be confirmed for the specific instrument and access before booking.",
  },
  {
    slug: "valuable-item-packing", name: "Valuable Item Packing", illustration: "art", category: "Services", draft: true,
    shortDescription: "Document fragile artwork, heirlooms and unusual shapes before choosing protective packing.",
    included: ["Condition and materials notes", "Measurements and handling preferences", "Packaging and written terms to review"],
    first: "Photograph each piece, record dimensions and identify glass, delicate finishes or loose components.",
    next: "Ask who will pack each item and review the written handling and valuation terms before it leaves your home.",
    florida: "Avoid prolonged staging in humid garages or direct sun, particularly for framed art, paper and wood.",
    question: "Is custom crating available for valuable pieces?", answer: "Custom crating, material compatibility and specialty handling limits require confirmation.",
  },
  {
    slug: "apartment-moving", name: "Apartment & Condo Moves", illustration: "office", category: "Moving",
    shortDescription: "Plan apartment moves around elevator reservations, stairs and shared loading areas.",
    included: ["Elevator, stair and hallway planning", "Furniture protection and transport", "Delivery to designated rooms"],
    first: "Get the moving rules and elevator reservation details from both buildings.",
    next: "Measure the largest furniture and share awkward turns, parking limits and carry distances with the crew.",
    florida: "High-rise condos may have a service entrance separate from the lobby. Check the freight elevator opening and truck height clearance.",
    question: "Who reserves the freight elevator?", answer: "Contact building management for its reservation process. Send the confirmed times to Freedom Moving so both addresses can be planned together.",
  },
  {
    slug: "local-moving", name: "Local Moving", illustration: "florida", category: "Moving",
    shortDescription: "Plan a local move in Miramar, Broward County and the South Florida communities we serve.",
    included: ["Local pickup and delivery coordination", "Furniture and carton handling", "Access and route review"],
    first: "Share your origin, destination, inventory and both access situations.",
    next: "Set a loading order and label boxes for the destination before pickup.",
    florida: "Plan for covered staging during afternoon showers and keep the walk from the home to the truck clear.",
    question: "Can I get a quote without a complete inventory?", answer: "Start with the largest pieces and an approximate carton count. Update the inventory before finalizing the quote.",
  },
  {
    slug: "furniture-movers", name: "Furniture Moving", illustration: "small", category: "Services",
    shortDescription: "Plan furniture transport around measurements, stairs, doorway clearance and placement.",
    included: ["Furniture inventory and dimensions", "Padding and wrapping for agreed pieces", "Loading and placement at delivery"],
    first: "Measure the furniture, doors and landings. Identify any fixtures or railings that restrict access.",
    next: "Send photos of glass, stone or unusual hardware so handling needs can be confirmed.",
    florida: "Protect wood and upholstery from rain between the door and truck, and let damp surfaces dry before wrapping.",
    question: "What if a piece won’t fit through the door?", answer: "Send measurements beforehand. Discuss what can be safely disassembled and whether an alternate route is available.",
  },
  {
    slug: "senior-moving", name: "Senior Moving", illustration: "glove", category: "Moving",
    shortDescription: "Organize a Florida senior move around essentials, family coordination and community access.",
    included: ["Inventory and room placement notes", "Access coordination around move-in rules", "Transport and placement for agreed belongings"],
    first: "Set aside medicines, documents, mobility aids and a first-night bag for personal transport.",
    next: "Assign a family point of contact and send a simple room map so essential furniture is placed first.",
    florida: "Ask the community which entry the crew should use and whether move-in hours differ from visitor hours.",
    question: "Can a family member coordinate the move remotely?", answer: "Share the day-of contact and designate someone authorized to handle building access and decisions at each address.",
  },
  {
    slug: "house-moving", name: "House Moves", illustration: "florida", category: "Moving",
    shortDescription: "Plan a full household move with room labels, driveway access and the right loading order.",
    included: ["Room-by-room household inventory", "Furniture protection and transport", "Unloading by room"],
    first: "Include garage, patio and shed items in your inventory, and decide what you will leave behind.",
    next: "Agree where the truck can stage and which bedrooms or living areas you want set up first.",
    florida: "Secure or empty outdoor furniture before loading and clear wet walkways after rain.",
    question: "Do garage and patio items count in the inventory?", answer: "Yes. List them separately, including heavy pieces with awkward dimensions, so the crew can plan space and access.",
  },
  {
    slug: "event-moving", name: "Events & Special Moves", illustration: "calendar", category: "Moving", draft: true,
    shortDescription: "Plan venue deliveries around receiving windows, service docks and event teardown.",
    included: ["Venue receiving instructions", "Labeled event inventory", "Load-in and strike schedule review"],
    first: "Find out when vendors can arrive, where the truck can dock and who signs for the delivery.",
    next: "Separate event-day items from return items and build time into the schedule for check-in.",
    florida: "For an outdoor event, designate covered staging and discuss what happens if the venue changes plans because of rain.",
    question: "Can load-out be scheduled after the event?", answer: "Event and after-hours logistics require approval for the requested schedule.",
  },
  {
    slug: "hourly-moving", name: "Hourly Moves", illustration: "stopwatch", category: "Moving", draft: true,
    shortDescription: "Define a crew task list in priority order so you can compare labor quotes.",
    included: ["Prioritized task list", "Access and crew-size review", "Billing and minimum-time questions"],
    first: "Separate labor-only tasks from any work that needs a truck or packing supplies.",
    next: "Ask when billable time begins and ends and what happens if the work takes longer.",
    florida: "Account for gated access and truck-to-door walking distance when discussing time windows.",
    question: "What is the hourly rate or minimum?", answer: "Hourly rates, minimums and rate structure are awaiting confirmation.",
  },
  {
    slug: "same-building-moving", name: "Same Building Moves", illustration: "office", category: "Moving", draft: true,
    shortDescription: "Plan a unit-to-unit move around elevator access and occupied common areas.",
    included: ["Origin and destination unit access", "Elevator and hallway route", "Room placement and timing plan"],
    first: "Check whether moving between units requires the same elevator booking as a regular move.",
    next: "Confirm who can open both units and how the crew should handle shared or narrow corridors.",
    florida: "Condo associations may require written authorization even when no truck enters the property.",
    question: "Do I need to reserve an elevator for an in-building move?", answer: "Ask property management. A dedicated same-building service and minimum have yet to be confirmed.",
  },
  {
    slug: "student-moving", name: "Student Moves", illustration: "small", category: "Moving", draft: true,
    shortDescription: "Prepare a dorm or student rental move around check-in times and tight access.",
    included: ["Dorm or apartment item list", "Arrival slot and parking review", "Pickup and drop-off coordination"],
    first: "Check what the room already includes before packing duplicate furniture.",
    next: "Confirm the unloading lot and who can receive belongings during residence hall check-in.",
    florida: "Keep essentials in a separate bag in case afternoon rain delays outdoor unloading on a campus.",
    question: "Can the crew deliver to a dorm room?", answer: "Campus vendor rules and Freedom Moving’s standalone student move options need confirmation.",
  },
  {
    slug: "contactless-moving", name: "Contactless Moving", illustration: "glove", category: "Moving", draft: true,
    shortDescription: "Prepare a move plan for when you can’t be present at one or both addresses.",
    included: ["Designated decision-maker and access contact", "Written inventory and room map", "Approval and handoff procedures to confirm"],
    first: "Assign a person authorized to let the crew in and sign off on changes.",
    next: "Agree how unexpected access problems or changes to inventory will be communicated.",
    florida: "Check that gated communities and condo desks will accept a designated contact instead of the owner.",
    question: "Do I need to attend pickup or delivery?", answer: "Remote sign-off and access procedures require approval before booking.",
  },
  {
    slug: "storage", name: "Storage Services", illustration: "tote", category: "Storage", draft: true,
    shortDescription: "Plan a possible storage stop between Florida homes and decide what should remain accessible.",
    included: ["Short- versus long-term storage planning", "Residential or commercial inventory", "Drop-off and pickup access questions"],
    first: "Estimate the space you need and which items must remain accessible during the storage period.",
    next: "Independently confirm facility terms, access hours and any restrictions before arranging transport.",
    florida: "Ask about temperature and humidity controls before storing artwork, instruments, documents or wood furniture.",
    question: "Does Freedom Moving operate a storage facility?", answer: "No facility, storage partnership or pricing has been confirmed for this preview.",
  },
  {
    slug: "storage-unit-moving", name: "Moving Into or Out of Storage", illustration: "tote", category: "Storage", draft: true,
    shortDescription: "Prepare a storage-unit pickup or delivery around gate codes, aisles and unit dimensions.",
    included: ["Facility and unit access review", "Pickup or drop-off inventory", "Loading order and unit layout discussion"],
    first: "Ask the facility about vehicle clearance, drive-up access and whether a hallway has a freight elevator.",
    next: "Group boxes by how often you need them, and keep inventory records and keys with you.",
    florida: "Avoid loading damp cartons into storage. Review facility rules for moisture-sensitive items before choosing a unit.",
    question: "Can you help if I already rented a unit?", answer: "Standalone transport into or out of customer-arranged units requires confirmation.",
  },
  {
    slug: "miami-storage", name: "Miami Storage Planning", illustration: "tote", category: "Storage", draft: true,
    shortDescription: "Plan the transfer between a Miami property and a storage facility you choose.",
    included: ["Facility address and unit access", "Condo loading window coordination", "Inventory and sequence for the storage transfer"],
    first: "Confirm your storage access and condo reservation are open at compatible times.",
    next: "Plan for truck turnaround at the unit and identify what needs to come out first later.",
    florida: "In Miami high-rises, a short dock slot can dictate the move sequence. Leave room for weather and gate delays.",
    question: "Where is your Miami storage warehouse?", answer: "A Miami warehouse or storage partnership has not been confirmed.",
  },
  {
    slug: "certificate-of-insurance", name: "Moving Certificate of Insurance", illustration: "art", category: "Services", draft: true,
    shortDescription: "Collect the building’s certificate requirements early so you can check what documentation is possible.",
    included: ["Building template and submission deadline", "Certificate holder details", "Review of required coverage and endorsements"],
    first: "Request the property’s sample certificate and the contact who reviews vendor paperwork.",
    next: "Send the full requirements for review before reserving your move window.",
    florida: "Ask both condominium associations or office managers for written requirements. Templates can differ between properties.",
    question: "Can you issue my building’s COI?", answer: "A COI process, levels of coverage and timing require business confirmation.",
  },
  {
    slug: "wooden-crate-packing", name: "Wooden Crate Packing", illustration: "bundle", category: "Services", draft: true,
    shortDescription: "Identify what measurements and handling constraints a custom crate would need to accommodate.",
    included: ["Exact dimensions and condition notes", "Packaging constraints", "Crate sourcing and handling review"],
    first: "Photograph the item and measure protruding features as well as the widest and tallest points.",
    next: "Compare the finished crate dimensions with elevator and truck clearance before arranging packing.",
    florida: "Ask how the packed item will be protected from rain and humidity during driveway or dock staging.",
    question: "Are crates built by Freedom Moving?", answer: "Crate fabrication, sourcing, and material specifications are awaiting confirmation.",
  },
  {
    slug: "fitness-equipment-moving", name: "Fitness Equipment Moving", illustration: "small", category: "Services", draft: true,
    shortDescription: "Scope a treadmill, weight machine or home gym move before lifting or disassembly.",
    included: ["Model and equipment weight", "Disassembly instructions", "Doorway and floor protection review"],
    first: "Find the model, manufacturer instructions and the heaviest component’s approximate weight.",
    next: "Measure the entire route, including stairs and landing turns, before confirming crew and equipment.",
    florida: "Plan covered staging for electronic consoles and keep power cables and fasteners sorted by machine.",
    question: "Will you disassemble a treadmill?", answer: "Equipment limits and who is responsible for disassembly and reconnection need confirmation.",
  },
  {
    slug: "furniture-assembly", name: "Furniture Assembly & Disassembly", illustration: "packing", category: "Services",
    shortDescription: "Plan which existing furniture may need to come apart to fit through doors or onto the truck.",
    included: ["Review of existing furniture to take apart", "Part and hardware organization", "Reassembly of agreed items at delivery"],
    first: "Send photos of frames, fasteners and any manufacturer instructions you still have.",
    next: "Identify which pieces need immediate reassembly and confirm that the destination room will be clear.",
    florida: "Check condominium rules about tools or assembly noise during restricted hours.",
    question: "Does this include new flat-pack furniture?", answer: "The quote should specify which existing items will be taken apart and reassembled. Ask about new furniture separately.",
  },
  {
    slug: "loading-and-unloading", name: "Loading and Unloading", illustration: "truck", category: "Services", draft: true,
    shortDescription: "List the labor needed for a rented truck, container or household delivery.",
    included: ["Vehicle size and tie-down details", "Loading inventory and carry route", "Labor-only scope and timing review"],
    first: "Share vehicle or container dimensions, start time and whether the job is pickup loading or delivery unloading.",
    next: "Confirm the ramp, safe staging point and who supplies straps or blankets.",
    florida: "Ask the property whether a moving container can stay overnight and whether it needs a parking authorization.",
    question: "Can I book labor without a truck?", answer: "Standalone labor, crew minimums and equipment scope are awaiting confirmation.",
  },
];

export const featuredServices = services.slice(0, 12);
export const showServiceDrafts = () => process.env.FREEDOM_REVIEW_DRAFTS === "1";
export const visibleServices = () => services.filter(service => !service.draft || showServiceDrafts());
export function getService(slug: string) {
  return visibleServices().find(service => service.slug === slug);
}
