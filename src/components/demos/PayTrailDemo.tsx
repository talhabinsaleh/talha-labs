"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";

const C = "#14b8a6";
const ch = [
  { name: "X (Twitter)", visits: 4200, revenue: 380 },
  { name: "Reddit", visits: 1300, revenue: 1240 },
  { name: "Google search", visits: 2600, revenue: 910 },
  { name: "Google Ads", visits: 1800, revenue: 290 },
  { name: "Newsletter", visits: 600, revenue: 520 },
];

export function PayTrailDemo() {
  const [by, setBy] = useState<"visits" | "revenue">("visits");
  const sorted = [...ch].sort((a, b) => b[by] - a[by]);
  const max = Math.max(...ch.map((c) => c[by]));

  return (
    <DemoFrame title="PayTrail · last 30 days" color={C}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">Which channel brings money?</p>
        <div className="flex rounded-lg bg-paper p-1 text-sm">
          {(["visits", "revenue"] as const).map((k) => (
            <button key={k} type="button" onClick={() => setBy(k)} className={`rounded-md px-3 py-1.5 font-semibold capitalize transition ${by === k ? "bg-white shadow" : "text-muted"}`}>
              By {k}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-5 space-y-3">
        {sorted.map((c) => (
          <li key={c.name} className="grid grid-cols-[110px_1fr_80px] items-center gap-3 text-sm sm:grid-cols-[140px_1fr_90px]">
            <span className="font-medium">{c.name}</span>
            <span className="h-7 overflow-hidden rounded-md bg-paper">
              <span className="block h-full rounded-md transition-all duration-700" style={{ width: `${(c[by] / max) * 100}%`, background: C }} />
            </span>
            <span className="text-right tabular-nums">{by === "visits" ? c.visits.toLocaleString() : `$${c.revenue.toLocaleString()}`}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 rounded-lg bg-teal-50 px-3 py-2 text-sm text-teal-800">
        {by === "visits"
          ? "X sends the most visitors. Switch to \"By revenue\" to see who actually pays."
          : "Reddit sends 3× fewer visitors than X but brings 3× more revenue. Spend your time there."}
      </p>
    </DemoFrame>
  );
}
