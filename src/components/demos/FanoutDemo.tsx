"use client";

import { useState } from "react";
import { DemoButton, DemoFrame } from "./DemoFrame";

const C = "#8b5cf6";
const queries = [
  "best CRM for small marketing agency 2026",
  "HubSpot vs Pipedrive for agencies",
  "CRM pricing comparison small business",
  "agency CRM with client portal",
];
const sources = ["g2.com", "reddit.com/r/agency", "zapier.com/blog", "pipedrive.com"];

export function FanoutDemo() {
  const [n, setN] = useState(0);
  const run = () => {
    setN(0);
    queries.forEach((_, i) => setTimeout(() => setN(i + 1), 450 * (i + 1)));
  };

  return (
    <DemoFrame title="Fanout Radar · ChatGPT capture" color={C}>
      <p className="rounded-xl bg-paper px-4 py-3 text-sm">
        <span className="text-muted">Prompt:</span> What is the best CRM for a small marketing agency?
      </p>
      <div className="mt-3"><DemoButton color={C} onClick={run}>Capture fan-out</DemoButton></div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Hidden searches ChatGPT ran</p>
          <ul className="mt-2 space-y-1.5">
            {queries.slice(0, n).map((q) => (
              <li key={q} className="rise rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-sm">🔎 {q}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Sources it cited</p>
          <ul className="mt-2 space-y-1.5">
            {sources.slice(0, n).map((s) => (
              <li key={s} className="rise rounded-lg border border-line px-3 py-2 font-mono text-xs">{s}</li>
            ))}
          </ul>
        </div>
      </div>
      {n === queries.length && <p className="rise mt-4 text-sm text-violet-700">Saved to your Excel report with prompt, country and time.</p>}
    </DemoFrame>
  );
}
