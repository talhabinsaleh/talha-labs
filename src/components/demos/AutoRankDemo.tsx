"use client";

import { useState } from "react";
import { DemoButton, DemoFrame } from "./DemoFrame";

const C = "#f97316";
type Stage = "idea" | "draft" | "approved" | "live" | "rewrite";
const items: { kw: string; pos: number; imp: number; week: string; outline: string[] }[] = [
  { kw: "invoice software for freelancers", pos: 11.4, imp: 5400, week: "Week 1", outline: ["What freelancers need from invoicing", "7 tools compared on price and features", "How to send your first invoice in 2 minutes"] },
  { kw: "how to chase a late invoice", pos: 14.2, imp: 3100, week: "Week 2", outline: ["Why invoices get paid late", "A polite 3-step reminder plan", "Free reminder email templates"] },
  { kw: "recurring invoice template", pos: 9.8, imp: 2700, week: "Week 3", outline: ["When to use recurring invoices", "Template (copy and use)", "Automating it with your tool"] },
];
const next: Record<Stage, Stage> = { idea: "draft", draft: "approved", approved: "live", live: "rewrite", rewrite: "live" };
const label: Record<Stage, string> = { idea: "Write draft", draft: "Approve", approved: "Publish to WordPress", live: "Check after 4 weeks", rewrite: "Rewrite & republish" };
const badge: Record<Stage, string> = { idea: "Planned", draft: "Draft ready", approved: "Approved", live: "Published", rewrite: "Not moving: rewrite" };

export function AutoRankDemo() {
  const [stages, setStages] = useState<Stage[]>(items.map(() => "idea"));
  const [open, setOpen] = useState(0);
  const st = stages[open];

  return (
    <DemoFrame title="AutoRank · December content calendar (from Search Console)" color={C}>
      <p className="text-sm text-muted">Keywords where the site sits on page 2 and could move to page 1:</p>
      <div className="mt-3 grid gap-2">
        {items.map((it, i) => (
          <button
            key={it.kw}
            type="button"
            onClick={() => setOpen(i)}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${open === i ? "border-orange-500 bg-orange-50" : "border-line hover:border-zinc-400"}`}
          >
            <span><span className="text-xs text-muted">{it.week}</span><br /><b>{it.kw}</b> <span className="text-muted">· pos {it.pos} · {it.imp.toLocaleString()} impressions</span></span>
            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${stages[i] === "live" ? "bg-emerald-100 text-emerald-700" : stages[i] === "rewrite" ? "bg-red-100 text-red-700" : "bg-zinc-100 text-zinc-600"}`}>{badge[stages[i]]}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-line p-4">
        {st === "idea" && <p className="text-sm text-muted">Planned article for <b>{items[open].kw}</b>. Press &quot;Write draft&quot; and AutoRank writes it with your AI key.</p>}
        {st !== "idea" && (
          <div className="rise text-sm">
            <p className="font-display text-lg font-bold capitalize">{items[open].kw}: a practical guide</p>
            <ol className="mt-2 list-decimal pl-5 text-muted">{items[open].outline.map((o) => <li key={o}>{o}</li>)}</ol>
            {st === "live" && <p className="mt-3 text-emerald-700">Live on your blog with 4 internal links added.</p>}
            {st === "rewrite" && <p className="mt-3 text-red-700">Still at position {items[open].pos} after 4 weeks. AutoRank will add an FAQ and a comparison table, then republish.</p>}
          </div>
        )}
        <div className="mt-3">
          <DemoButton color={C} onClick={() => setStages((s) => s.map((v, i) => (i === open ? next[v] : v)))}>{label[st]}</DemoButton>
        </div>
      </div>
    </DemoFrame>
  );
}
