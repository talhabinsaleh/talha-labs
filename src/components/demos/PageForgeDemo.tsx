"use client";

import { useState } from "react";
import { DemoButton, DemoFrame } from "./DemoFrame";

const C = "#ec4899";
const data = [
  { tool: "LedgerPro", price: "$35/mo", best: "Accountants", miss: "Pricey for solo freelancers" },
  { tool: "BillBox", price: "$23/mo", best: "Service businesses", miss: "Client limit on the base plan" },
  { tool: "PayNote", price: "Free", best: "Very small businesses", miss: "Paid card payments" },
  { tool: "InvoiceHub", price: "$12/mo", best: "Agencies", miss: "Feels complex for beginners" },
  { tool: "Tallyo", price: "$29/mo", best: "Growing teams", miss: "Invoice limits on Starter" },
];

export function PageForgeDemo() {
  const [made, setMade] = useState(0);
  const [view, setView] = useState<number | null>(null);

  const generate = () => {
    setMade(0);
    setView(null);
    data.forEach((_, i) => setTimeout(() => setMade(i + 1), 300 * (i + 1)));
  };

  return (
    <DemoFrame title="PageForge · programmatic pages" color={C}>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Template</p>
          <p className="mt-1 rounded-lg bg-paper px-3 py-2 font-mono text-sm">Best {"{tool}"} alternative for freelancers</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">Data table (5 of 200 rows)</p>
          <div className="mt-1 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-muted"><tr><th className="py-1">tool</th><th>price</th><th>best for</th></tr></thead>
              <tbody>{data.map((d) => <tr key={d.tool} className="border-t border-line"><td className="py-1.5">{d.tool}</td><td>{d.price}</td><td>{d.best}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="mt-4"><DemoButton color={C} onClick={generate}>Generate pages</DemoButton></div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Pages created ({made})</p>
          <ul className="mt-1 space-y-1.5">
            {data.slice(0, made).map((d, i) => (
              <li key={d.tool} className="rise">
                <button type="button" onClick={() => setView(i)} className={`w-full rounded-lg border px-3 py-2 text-left font-mono text-xs transition ${view === i ? "border-pink-500 bg-pink-50" : "border-line hover:border-zinc-400"}`}>
                  /alternatives/{d.tool.toLowerCase().replace(/\s+/g, "-")} <span className="float-right text-emerald-600">published</span>
                </button>
              </li>
            ))}
          </ul>
          {view !== null && (
            <div className="rise mt-3 rounded-xl border border-line p-4 text-sm">
              <p className="font-display text-base font-bold">Best {data[view].tool} alternative for freelancers</p>
              <p className="mt-1 text-muted">{data[view].tool} costs {data[view].price} and suits {data[view].best.toLowerCase()}. Its weak spot: {data[view].miss.toLowerCase()}. Here is a simpler option built for freelancers…</p>
            </div>
          )}
          {made === 0 && <p className="mt-6 text-sm text-muted">Press &quot;Generate pages&quot; to turn each row into a page.</p>}
        </div>
      </div>
    </DemoFrame>
  );
}
