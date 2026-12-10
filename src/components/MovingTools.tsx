"use client";

import { useState } from "react";
import { homeSizes, householdSizes, movingSupplies } from "@/lib/moving-estimates";
import { movingChecklist } from "@/data/moving-checklist";
import { trackEvent } from "@/lib/analytics";

export function MovingCalculators() {
  const [home, setHome] = useState(2);
  const [inventory, setInventory] = useState(1);
  const [result, setResult] = useState<ReturnType<typeof movingSupplies> | null>(null);
  return <form onSubmit={(event) => {
    event.preventDefault();
    setResult(movingSupplies(home, inventory));
    trackEvent("calculator_used", { tool: "boxes_and_truck" });
  }} className="my-5 rounded-xl border border-gray-200 p-5">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="font-semibold">Home size
        <select className="mt-2 block w-full rounded border border-gray-400 p-2" value={home} onChange={(event) => { setHome(Number(event.target.value)); setResult(null); }}>
          {homeSizes.map((size, index) => <option key={size} value={index}>{size}</option>)}
        </select>
      </label>
      <label className="font-semibold">Amount of belongings
        <select className="mt-2 block w-full rounded border border-gray-400 p-2" value={inventory} onChange={(event) => { setInventory(Number(event.target.value)); setResult(null); }}>
          {householdSizes.map((size, index) => <option key={size} value={index}>{size}</option>)}
        </select>
      </label>
    </div>
    <button className="mt-4 rounded-lg bg-[#465b2c] px-5 py-3 font-semibold text-white">Calculate supplies and space</button>
    <div aria-live="polite">
      {result && <div className="mt-4 space-y-2">
        <p><strong>Boxes:</strong> {result.small} small, {result.medium} medium and {result.large} large.</p>
        <p><strong>Truck space:</strong> Roughly {result.volume.toLocaleString()} cubic feet of belongings. Compare trucks with at least {result.targetVolume.toLocaleString()} cubic feet of interior space.</p>
      </div>}
    </div>
  </form>;
}

export function InteractiveChecklist() {
  return <div className="space-y-4">
    {movingChecklist.map(({ title, items }) => <fieldset className="rounded-lg border border-gray-200 p-4" key={title}>
      <legend className="px-2 font-bold">{title}</legend>
      {items.map((item) => <label key={item} className="flex min-h-11 cursor-pointer items-center gap-3">
        <input type="checkbox" className="size-5 shrink-0 accent-[#465b2c]" />
        {item}
      </label>)}
    </fieldset>)}
  </div>;
}
