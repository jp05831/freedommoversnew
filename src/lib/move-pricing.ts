import { addOns, inventoryTypes, type MovePlan } from "./florida-quote";

const money = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 1_000_000;

export function planningPrice(plan: MovePlan, config = process.env.FREEDOM_MOVING_RATES) {
  if (!config) return;
  try {
    const rates = JSON.parse(config);
    const route = `${plan.fromZip.slice(0, 3)}:${plan.toZip.slice(0, 3)}`;
    const amounts: unknown[] = [
      rates.routes?.[route], rates.moveTypes?.[plan.type], rates.homeSizes?.[plan.size], rates.bedroom,
      rates.access?.[plan.fromAccess], rates.access?.[plan.toAccess], rates.packing?.[plan.packing],
      ...inventoryTypes.map(item => rates.items?.[item]),
      ...addOns.map(item => rates.addOns?.[item]),
    ];
    if (!amounts.every(money)) return;
    const itemCosts = inventoryTypes.reduce((total, item) => total + plan.inventory[item] * rates.items[item], 0);
    const extraCosts = plan.additional ? plan.additional.split(", ").reduce((total, item) => total + rates.addOns[item], 0) : 0;
    const cents = amounts[0] + amounts[1] + amounts[2] + Number(plan.bedrooms) * amounts[3] + amounts[4] + amounts[5] + amounts[6] + itemCosts + extraCosts;
    return cents > 0 ? cents : undefined;
  } catch {
    return;
  }
}
