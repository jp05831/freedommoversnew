export const homeSizes = ["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "4+ bedrooms"] as const;
export const householdSizes = ["Light", "Typical", "Full"] as const;

const planningDefaults = [
  { boxes: 18, feet: 280 },
  { boxes: 28, feet: 410 },
  { boxes: 45, feet: 650 },
  { boxes: 65, feet: 950 },
  { boxes: 88, feet: 1260 },
];
const inventoryMultipliers = [0.75, 1, 1.3];

export function movingSupplies(home: number, inventory: number) {
  const base = planningDefaults[home];
  const multiplier = inventoryMultipliers[inventory];
  const boxes = Math.ceil(base.boxes * multiplier);
  const small = Math.ceil(boxes * 0.4);
  const medium = Math.floor(boxes * 0.4);
  const volume = Math.ceil(base.feet * multiplier / 50) * 50;
  return { small, medium, large: boxes - small - medium, volume, targetVolume: Math.ceil(volume * 1.2 / 50) * 50 };
}

export type MoveInputs = {
  homeSize: typeof homeSizes[number];
  origin: string;
  destination: string;
  miles: number;
  stairs: number;
  elevator: boolean;
  packing: boolean;
  specialtyFurniture: boolean;
};

export type ApprovedPricing = {
  calculate: (move: MoveInputs) => { lowCents: number; highCents: number };
};

export function estimateMovingCost(move: MoveInputs, rules: ApprovedPricing | null) {
  if (!rules) return null;
  const range = rules.calculate(move);
  if (!Number.isSafeInteger(range.lowCents) || !Number.isSafeInteger(range.highCents)
    || range.lowCents < 0 || range.highCents < range.lowCents) {
    throw new Error("Pricing rules must return an ordered range in whole cents.");
  }
  return range;
}
