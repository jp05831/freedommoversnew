export interface LocationFAQ { question: string; answer: string }
export interface Location { slug: string; name: string; adjective: string; description: string; highlights: string[]; aboutCommunity: string; zipCodes: string[]; zipCodesBlurb: string; faqs?: LocationFAQ[] }
export interface Neighborhood { name: string; anchor: string; description: string }
export interface CityNeighborhoodSection { heading: string; intro: string; neighborhoods: Neighborhood[] }

const commonFaqs = (city: string): LocationFAQ[] => [
  { question: `How much do movers cost in ${city}?`, answer: "Pricing depends on the size, distance, access, and services required. Contact us for a free estimate tailored to your move." },
  { question: `How early should I book movers in ${city}?`, answer: "We recommend booking at least one to two weeks ahead, and earlier during summer, weekends, and month-end." },
];

export const cityNeighborhoods: Record<string, CityNeighborhoodSection> = {
  miramar: { heading: "Areas We Serve in Miramar, FL", intro: "Professional residential and commercial moving throughout Miramar.", neighborhoods: [
    { name: "Silver Shores", anchor: "silver-shores", description: "Residential communities in west Miramar with single-family homes and townhomes." },
    { name: "Monarch Lakes", anchor: "monarch-lakes", description: "A gated community near I-75 with convenient regional access." },
    { name: "Vizcaya", anchor: "vizcaya", description: "A family-oriented Miramar community with varied home styles." },
  ]},
  "pembroke-pines": { heading: "Areas We Serve in Pembroke Pines, FL", intro: "Local moving help across Pembroke Pines and nearby communities.", neighborhoods: [
    { name: "Chapel Trail", anchor: "chapel-trail", description: "West Pembroke Pines neighborhoods near parks and schools." },
    { name: "Pembroke Falls", anchor: "pembroke-falls", description: "A large gated community with coordinated move-in requirements." },
    { name: "Century Village", anchor: "century-village", description: "Condo moves handled with careful building and elevator coordination." },
  ]},
  hollywood: { heading: "Areas We Serve in Hollywood, FL", intro: "Moving services from Hollywood Beach to the western neighborhoods.", neighborhoods: [
    { name: "Hollywood Hills", anchor: "hollywood-hills", description: "Established residential streets close to central Hollywood." },
    { name: "Emerald Hills", anchor: "emerald-hills", description: "Homes, condos, and businesses near major Broward corridors." },
    { name: "Hollywood Beach", anchor: "hollywood-beach", description: "Condo and coastal moves requiring building-access planning." },
  ]},
};

const base: Array<[string,string,string,string[]]> = [
  ["miramar","Miramar","Trusted",["33023","33025","33027","33029"]],
  ["pembroke-pines","Pembroke Pines","Reliable",["33024","33026","33027","33028","33029"]],
  ["hollywood","Hollywood","Professional",["33019","33020","33021","33024"]],
  ["fort-lauderdale","Fort Lauderdale","Experienced",["33301","33304","33308","33311"]],
  ["davie","Davie","Dependable",["33314","33317","33324","33325","33328"]],
  ["plantation","Plantation","Careful",["33313","33317","33322","33324"]],
  ["sunrise","Sunrise","Local",["33313","33322","33323","33326"]],
  ["weston","Weston","Premier",["33326","33327","33331","33332"]],
];

const localMovingAdvice: Record<string, string> = {
  miramar: "For homes in Silver Shores or Monarch Lakes, ask the association whether the truck needs guest access or a designated staging spot. If you’re moving into an apartment, confirm the loading entrance and how far it is from the unit.",
  "pembroke-pines": "If your move involves a condo in Century Village, ask which elevator can be reserved and whether there are hours for loading. In gated communities such as Pembroke Falls, confirm how the driver should check in.",
  hollywood: "For a beach-area condo move, ask about the height of the loading entrance and where a truck can wait. In Hollywood Hills or Emerald Hills, let the crew know about short driveways, overhanging trees or narrow approaches.",
  "fort-lauderdale": "For a Downtown Fort Lauderdale high-rise near Las Olas or Flagler Village, ask whether the freight elevator and dock need separate bookings. Check the dock height and the truck entrance before confirming a time.",
  davie: "On properties with gated or long driveways, confirm the route from the street to your front door. Tell us about unpaved driveways, narrow gates or large outdoor items so we can plan the right loading setup.",
  plantation: "Share whether your Plantation move uses a front entrance, garage or loading room. For multi-building properties, provide the building number and the easiest access point from the street.",
  sunrise: "If you’re moving into a condo near west Sunrise or Sawgrass, ask about the loading entrance and elevator access before your date. Give your crew the gate or building entry instructions ahead of time.",
  weston: "Ask your community about truck check-in and any move-hour restrictions, especially if you’re moving between two gated neighborhoods. Plan how to keep short walks clear from the truck to the entrance.",
};

export const locations: Location[] = base.map(([slug,name,adjective,zipCodes]) => ({
  slug, name, adjective,
  description: `Freedom Moving provides careful, dependable residential and commercial moving services throughout ${name} and Broward County.`,
  highlights: ["Family-owned and operated", "Residential and commercial moves", "Packing help available", "Careful, professional crews"],
  aboutCommunity: localMovingAdvice[slug],
  zipCodes,
  zipCodesBlurb: `We serve ${name} and nearby Broward County communities, including ${zipCodes.join(", ")}.`,
  faqs: commonFaqs(name),
}));

export function getAllNeighborhoods(): Array<Neighborhood & { citySlug: string; cityName: string }> { return locations.flatMap(loc => (cityNeighborhoods[loc.slug]?.neighborhoods||[]).map(n=>({...n,citySlug:loc.slug,cityName:loc.name}))); }
export function getLocation(slug: string) { return locations.find(l=>l.slug===slug); }
export function getLocationSlugs() { return locations.map(l=>l.slug); }

const expansion: Array<[string, string, string, string]> = [
  ["florida","Florida","For a move between Florida cities, compare access and delivery windows at both addresses before setting a travel day.","Keep keys and overnight essentials with you if pickup and handover happen on different days."],
  ["south-florida","South Florida","Plan around coastal rain, long carries and gated access in the same inventory you send for a quote.","Check whether the truck can stage under cover and where guests or vendors need to check in."],
  ["miami","Miami","For condos in Brickell or downtown, get the freight elevator dimensions and dock height directly from the property manager.","Check whether the loading area has a separate entrance and whether the truck can wait nearby if the dock is occupied."],
  ["cooper-city","Cooper City","For moves in gated communities such as Embassy Lakes, ask how the crew should register at the guest entrance.","Confirm whether the truck can park in the driveway and whether the association limits street staging or move hours."],
  ["coral-springs","Coral Springs","Check driveway length and shade trees before deciding where the truck can stage on a residential street.","If your move includes a screened patio, measure its entrance and list outdoor furniture separately."],
  ["pompano-beach","Pompano Beach","A beachfront condo and an inland house can have very different loading paths. Ask about dock access or clear driveway space.","If a move crosses the Intracoastal, leave room in the schedule for travel and your reserved building window."],
  ["boca-raton","Boca Raton","Ask gated communities and condo managers about advance vendor approval before choosing a moving date.","For coastal buildings, confirm the service entrance and whether staging is protected from rain."],
  ["aventura","Aventura","Check whether your tower reserves the freight elevator and the truck bay together or separately.","Measure the largest item against both the elevator opening and the turns in the corridor leading to the unit."],
  ["hialeah","Hialeah","Tell the team if parking is shared or the truck needs to stage away from a duplex, apartment or storefront.","Include garage and patio items and arrange a clear carry path on both sides of the move."],
  ["miami-gardens","Miami Gardens","Check that the furniture list includes carport, shed and patio items, not just indoor rooms.","Ask where the truck can load without blocking another household’s driveway or the sidewalk."],
  ["doral","Doral","For an office or condo move, confirm visitor screening, the freight elevator and loading dock availability.","Share any gate instructions and allow extra time between reserved dock slots at separate properties."],
  ["broward-county","Broward County","Moving from a gated community in Miramar or Pembroke Pines to a condo near the coast? Ask your association how the crew should check in, then reserve the freight elevator at your new building.","Leave time between your pickup and delivery windows for the drive east and for unloading at the dock."],
  ["miami-dade-county","Miami-Dade County","Dense condo corridors and warehouse docks call for different access plans. Ask for written loading instructions at both properties.","For simultaneous dock and elevator bookings, leave a buffer for gate check-in or a delayed arrival."],
  ["palm-beach-county","Palm Beach County","Confirm truck approval and moving windows in gated communities or buildings near the coast.","If a move involves two scheduled entrances, share the visitor policy and property manager contacts before the move day."],
];

locations.push(...expansion.map(([slug, name, access, advice]) => ({
  slug, name, adjective: "Local",
  description: `Plan a ${name} move with Freedom Moving. ${access}`,
  aboutCommunity: access,
  highlights: [advice],
  zipCodes: [],
  zipCodesBlurb: "",
  faqs: [
    { question: `What access details matter for a ${name} move?`, answer: "Tell us about stairs, narrow turns, gate check-in procedures, and any limits on truck size. If your building has a loading dock, include the hours you’ve reserved." },
    { question: "Can I get a quote for a move between Florida cities?", answer: "Share both Florida addresses, your preferred timing and an item inventory so we can review the route and estimate the work." },
  ],
})));
