"use client";

import { useState } from "react";
import { DemoButton, DemoFrame } from "./DemoFrame";

const C = "#22c55e";
const carts = [
  { name: "Ana (São Paulo)", item: "Linen summer dress", total: 84, lang: "pt", msg: "Oi Ana! 👋 Seu vestido de linho ainda está no carrinho. Finalize aqui:" },
  { name: "Mehmet (Istanbul)", item: "Leather sneakers", total: 112, lang: "tr", msg: "Merhaba Mehmet! Sepetinizdeki deri ayakkabılar sizi bekliyor:" },
  { name: "Priya (Mumbai)", item: "Cotton kurta set", total: 46, lang: "en", msg: "Hi Priya! Your cotton kurta set is still in your cart. Finish here:" },
];

export function CartPingDemo() {
  const [active, setActive] = useState(0);
  const [sent, setSent] = useState<number[]>([]);
  const [won, setWon] = useState<number[]>([]);
  const c = carts[active];
  const recovered = won.reduce((s, i) => s + carts[i].total, 0);

  const send = () => {
    setSent((s) => [...s, active]);
    const idx = active;
    setTimeout(() => setWon((w) => (w.includes(idx) ? w : [...w, idx])), 1400);
  };

  return (
    <DemoFrame title="CartPing · abandoned carts today" color={C}>
      <div className="grid gap-5 md:grid-cols-[1fr_260px]">
        <div>
          <div className="mb-4 flex gap-6 text-sm">
            <div><p className="text-muted">Carts left today</p><p className="font-display text-2xl font-bold">140</p></div>
            <div><p className="text-muted">Recovered (this demo)</p><p className="font-display text-2xl font-bold text-emerald-600">${recovered}</p></div>
          </div>
          <ul className="space-y-2">
            {carts.map((ct, i) => (
              <li key={ct.name}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition ${i === active ? "border-emerald-500 bg-emerald-50" : "border-line hover:border-zinc-400"}`}
                >
                  <span><b>{ct.name}</b><br /><span className="text-muted">{ct.item} · ${ct.total}</span></span>
                  <span className="text-xs font-semibold">
                    {won.includes(i) ? <span className="text-emerald-600">✓ Recovered</span> : sent.includes(i) ? <span className="text-sky-600">Sent</span> : <span className="text-muted">Left 45 min ago</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <DemoButton color={C} onClick={send} disabled={sent.includes(active)}>
              {sent.includes(active) ? "Reminder sent" : `Send WhatsApp reminder to ${c.name.split(" ")[0]}`}
            </DemoButton>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[260px] rounded-[28px] border-[6px] border-ink bg-[#e9e3da] p-3">
          <div className="mb-2 rounded-lg bg-[#075e54] px-3 py-2 text-xs font-semibold text-white">Your Store · WhatsApp</div>
          <div className="min-h-[220px] space-y-2 text-[13px]">
            {sent.includes(active) && (
              <div className="rise max-w-[90%] rounded-lg rounded-tl-none bg-white p-2.5 shadow-sm">
                {c.msg} <span className="text-sky-600 underline">store.com/cart/8f2k</span>
              </div>
            )}
            {won.includes(active) && (
              <>
                <div className="rise ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#dcf8c6] p-2.5 shadow-sm">👍 Done, thanks!</div>
                <div className="rise mx-auto w-fit rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white">Order paid · ${c.total}</div>
              </>
            )}
            {!sent.includes(active) && <p className="pt-16 text-center text-xs text-zinc-500">Press &quot;Send WhatsApp reminder&quot;</p>}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
