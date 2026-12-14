"use client";

import { useState } from "react";
import { DemoButton, DemoFrame } from "./DemoFrame";

const C = "#3b82f6";
const rows = [
  { q: "why does my tooth hurt at night", pos: [3.1, 3.0], imp: [8400, 8900], clk: [610, 190], ai: true },
  { q: "dentist near me open saturday", pos: [2.4, 2.6], imp: [5200, 5100], clk: [720, 690], ai: false },
  { q: "how long does a root canal take", pos: [4.0, 3.8], imp: [6100, 6400], clk: [380, 120], ai: true },
  { q: "teeth whitening cost", pos: [5.2, 7.9], imp: [4300, 2600], clk: [210, 70], ai: false },
  { q: "is a chipped tooth an emergency", pos: [2.9, 2.9], imp: [3900, 4200], clk: [300, 95], ai: true },
  { q: "invisalign vs braces", pos: [6.1, 6.0], imp: [7000, 7300], clk: [260, 250], ai: false },
];

export function DropLensDemo() {
  const [flag, setFlag] = useState(false);
  const [report, setReport] = useState(false);
  const lost = rows.filter((r) => r.ai).reduce((s, r) => s + (r.clk[0] - r.clk[1]), 0);

  return (
    <DemoFrame title="DropLens · brightsmile-dental.com · last 28 days vs previous" color={C}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-6 text-sm">
          <div><p className="text-muted">Clicks</p><p className="font-display text-2xl font-bold">1,415 <span className="text-sm text-red-500">−37%</span></p></div>
          <div><p className="text-muted">Impressions</p><p className="font-display text-2xl font-bold">34.5K <span className="text-sm text-emerald-600">+2%</span></p></div>
          <div><p className="text-muted">Avg. position</p><p className="font-display text-2xl font-bold">4.0 <span className="text-sm text-muted">same</span></p></div>
        </div>
        <div className="flex gap-2">
          <DemoButton color={C} onClick={() => setFlag(true)} disabled={flag}>{flag ? "Drops found" : "Find AI Overview drops"}</DemoButton>
          {flag && <DemoButton color="#0b0f14" onClick={() => setReport(!report)}>{report ? "Hide report" : "Client report"}</DemoButton>}
        </div>
      </div>

      {flag && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          3 queries kept their rank and impressions but lost <b>{lost.toLocaleString()} clicks</b>. That is the AI Overview pattern.
        </p>
      )}

      {report ? (
        <div className="mt-4 rounded-xl border border-line p-5 text-sm">
          <p className="text-xs uppercase tracking-wide text-muted">Monthly SEO report · prepared by Your Agency</p>
          <p className="mt-2 font-display text-lg font-bold">Why clicks fell in November</p>
          <p className="mt-2 text-muted">Rankings held steady. Google now answers 3 of your top questions with an AI Overview at the top of the page, so fewer people click. Estimated loss: {lost.toLocaleString()} clicks a month.</p>
          <p className="mt-3 font-semibold">Our plan</p>
          <ul className="mt-1 list-disc pl-5 text-muted">
            <li>Add clear answer sections so Google cites your pages in the AI Overview</li>
            <li>Shift effort to booking-intent keywords that AI Overviews don&apos;t cover</li>
          </ul>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="text-xs text-muted">
              <tr><th className="py-2">Query</th><th>Position</th><th>Impressions</th><th>Clicks</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const hit = flag && r.ai;
                return (
                  <tr key={r.q} className={`border-t border-line transition-colors ${hit ? "bg-red-50" : ""}`}>
                    <td className="py-2.5 pr-3">
                      {r.q}
                      {hit && <span className="ml-2 rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">AI OVERVIEW</span>}
                    </td>
                    <td>{r.pos[1]}</td>
                    <td>{r.imp[1].toLocaleString()}</td>
                    <td className={r.clk[1] < r.clk[0] * 0.5 ? "font-semibold text-red-600" : ""}>
                      {r.clk[1]} <span className="text-xs text-muted">from {r.clk[0]}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </DemoFrame>
  );
}
