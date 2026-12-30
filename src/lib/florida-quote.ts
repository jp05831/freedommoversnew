export function isFloridaZip(value: string) {
  return /^(?:32\d|33\d|34[1-9])\d{2}(?:-\d{4})?$/.test(value.trim());
}

export const inventoryTypes = ["Cartons", "Beds", "Sofas", "Tables", "Dressers", "Appliances"] as const;
export const moveTypes = ["Residential", "Apartment or condo", "Office or commercial"] as const;
export const homeSizes = ["Studio", "Apartment", "House", "Office", "Other"] as const;
export const packingOptions = ["None", "Some rooms", "Full packing"] as const;
export const addOns = ["Unpacking", "Furniture assembly", "Furniture disassembly", "Fragile-item review"] as const;

export type MovePlan = {
  fromStreet: string; fromCity: string; fromZip: string;
  toStreet: string; toCity: string; toZip: string;
  date: string; type: string; size: string; bedrooms: string;
  fromAccess: string; toAccess: string; packing: string; additional: string;
  inventory: Record<string, number>; notes: string;
};

const access = ["Ground level", "Stairs", "Elevator", "Stairs and elevator"];
export const accessOptions = access;
const limits = { fromStreet: 120, fromCity: 60, fromZip: 10, toStreet: 120, toCity: 60, toZip: 10, date: 10, type: 30, size: 20, bedrooms: 2, fromAccess: 24, toAccess: 24, packing: 20, additional: 140, notes: 500 };
const isObject = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);

export function validateMovePlan(input: unknown): MovePlan | undefined {
  if (!isObject(input) || !isObject(input.inventory)) return;
  const inventoryData = input.inventory;
  const fields = Object.fromEntries(Object.entries(limits).map(([field, limit]) => [
    field, typeof input[field] === "string" ? input[field].trim().slice(0, limit) : "",
  ])) as Omit<MovePlan, "inventory">;
  const { fromStreet, fromCity, fromZip, toStreet, toCity, toZip, date, type, size, bedrooms, fromAccess, toAccess, packing, additional } = fields;
  if (![fromStreet, fromCity, toStreet, toCity].every(Boolean) || ![fromZip, toZip].every(isFloridaZip)) return;
  if (![fromCity, toCity].every(city => /^[\p{L} .'-]+$/u.test(city))) return;
  const localToday = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const dateValue = new Date(date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(dateValue.getTime()) ||
    dateValue.toISOString().slice(0, 10) !== date || date < localToday) return;
  if (!moveTypes.some(option => option === type) || !homeSizes.some(option => option === size) ||
    !/^([0-9]|1[0-5])$/.test(bedrooms) || !access.includes(fromAccess) || !access.includes(toAccess) ||
    !packingOptions.some(option => option === packing) ||
    (additional && !additional.split(", ").every(option => addOns.some(addOn => addOn === option)))) return;
  const inventory = Object.fromEntries(inventoryTypes.map(item => [item, inventoryData[item] ?? 0])) as Record<string, number>;
  if (!Object.values(inventory).every(count => Number.isInteger(count) && count >= 0 && count <= 200)) return;
  return { ...fields, inventory };
}
