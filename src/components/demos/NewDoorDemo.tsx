"use client";

import { useState } from "react";
import { DemoFrame } from "./DemoFrame";
import { Storefront, type SignStyle } from "./Storefront";

const C = "#d9432a";
const shops = [
  { name: "Maple Lane", sub: "Bakery", area: "Lincoln Square", days: 3, color: "#ffe3a6" },
  { name: "Blue Door", sub: "Barbers", area: "Pilsen", days: 6, color: "#4cc9ff" },
  { name: "Rosa's", sub: "Taqueria", area: "Logan Square", days: 9, color: "#ffb224" },
  { name: "Iron Finch", sub: "Fitness", area: "West Loop", days: 12, color: "#7be495" },
];
const styles: { id: SignStyle; label: string }[] = [
  { id: "glow", label: "Glowing letters" },
  { id: "neon", label: "Neon" },
  { id: "box", label: "Light box" },
];

export function NewDoorDemo() {
  const [i, setI] = useState(0);
  const [style, setStyle] = useState<SignStyle>("glow");
  const [night, setNight] = useState(true);
  const [sent, setSent] = useState<string[]>([]);
  const s = shops[i];
  const done = sent.includes(s.name);
  const pick = (on: boolean) => `rounded-md px-3 py-1.5 text-sm font-semibold transition ${on ? "bg-white shadow" : "text-muted"}`;

  return (
    <DemoFrame title="NewDoor · new shops in Chicago" color={C}>
      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        <ul className="space-y-2">
          {shops.map((x, k) => (
            <li key={x.name}>
              <button type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`w-full rounded-lg border px-3 py-2.5 text-left transition ${k === i ? "border-ink bg-paper" : "border-line hover:bg-paper"}`}>
                <span className="block font-semibold">{x.name} {x.sub}</span>
                <span className="block text-sm text-muted">{sent.includes(x.name) ? "Letter sent ✓" : `${x.area} · licensed ${x.days} days ago`}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="min-w-0">
          <Storefront name={s.name} sub={s.sub} color={s.color} style={style} night={night} />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap rounded-lg bg-paper p-1">
              {styles.map((x) => <button key={x.id} type="button" aria-pressed={style === x.id} onClick={() => setStyle(x.id)} className={pick(style === x.id)}>{x.label}</button>)}
            </div>
            <button type="button" onClick={() => setNight(!night)} className="text-sm font-semibold underline underline-offset-4">{night ? "See it by day" : "See it at night"}</button>
          </div>
          <p className="mt-4 rounded-lg bg-paper px-4 py-3 text-sm leading-relaxed">
            Hello {s.name} {s.sub} team, congratulations on your new business license. We made a first idea of how your name could look on a storefront…
          </p>
          <button type="button" onClick={() => setSent(done ? sent.filter((n) => n !== s.name) : [...sent, s.name])} className="mt-4 rounded-lg px-3.5 py-2 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: C }}>
            {done ? "Undo" : "Mark letter as sent"}
          </button>
        </div>
      </div>
    </DemoFrame>
  );
}
