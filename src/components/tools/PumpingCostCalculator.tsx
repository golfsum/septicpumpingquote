"use client";

import { useState } from "react";
import { trackClientEvent } from "@/lib/attribution/client";

// US ranges from Angi's October 14, 2026 cost guide. Never present as local bids.
const prices = [
  ["Size unknown", 297, 578],
  ["750 gallons", 250, 550],
  ["1,000 gallons", 325, 700],
  ["1,250 gallons", 375, 900],
  ["1,500 gallons", 450, 1100],
  ["1,750 gallons", 550, 1250],
] as const;

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 });

export function PumpingCostCalculator() {
  const [size, setSize] = useState(0);
  const [extras, setExtras] = useState("");
  const [, low, high] = prices[size];
  const valid = extras === "" || /^\d{1,5}(\.\d{1,2})?$/.test(extras.trim());
  const fee = Number(extras);

  return (
    <section id="estimate" className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-2xl font-bold text-slate-900">Estimate your pumping cost</h2>
      <p className="mt-2 text-sm text-slate-600">Start with a U.S. budget range for routine pumping. Local prices can differ.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Tank capacity
          <select className="mt-1 block h-12 w-full rounded-md border border-slate-300 bg-white px-3 text-base font-normal"
            value={size} onChange={(e) => {
              setSize(Number(e.target.value));
              trackClientEvent("pumping_estimate_changed", { size: prices[Number(e.target.value)][0] });
            }}>
            {prices.map(([label], index) => <option key={label} value={index}>{label}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">Known extra fees ($)
          <input value={extras} onChange={(e) => setExtras(e.target.value)} inputMode="decimal" placeholder="Optional"
            aria-invalid={!valid} aria-describedby="fee-note"
            className="mt-1 block h-12 w-full rounded-md border border-slate-300 px-3 text-base font-normal" />
        </label>
      </div>
      <p id="fee-note" className={"mt-2 text-sm " + (valid ? "text-slate-600" : "text-red-700")}>
        {valid ? "Only add confirmed charges outside the pumping price, such as digging or extra hose." : "Enter a fee from 0 to 99,999.99 in dollars, or leave it blank."}
      </p>
      <div className="mt-4 rounded-lg bg-teal-900 px-5 py-4 text-white" aria-live="polite">
        <p className="text-sm font-semibold text-teal-100">National estimate{valid && fee > 0 ? " including your extra fees" : ""}</p>
        <output className="block text-3xl font-bold tracking-tight">{valid ? money.format(low + fee) + "–" + money.format(high + fee) : "Check the fee"}</output>
        <p className="mt-1 text-sm text-teal-50">Confirm disposal, travel and access fees when you call. Repairs and emergency visits are separate.</p>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-600">
        Based on <a href="https://www.angi.com/articles/how-much-does-septic-tank-pumping-cost.htm" className="font-semibold underline">Angi’s October 2026 cost guide</a>.
        Size unknown uses the overall range. This estimate is independent of any listed company.
      </p>
    </section>
  );
}
