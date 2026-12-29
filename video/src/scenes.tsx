import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Card, INK, MUTED, PAPER, Pill, Rise, body, head, useIn, useT } from "./kit";

import { Storefront } from "../../src/components/demos/Storefront";

type S = React.FC<{ color: string }>;
const lerp = (f: number, a: number, b: number, from: number, to: number) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/* ───────────── shared bits ───────────── */
const Label: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = MUTED }) => (
  <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 1.5, color, textTransform: "uppercase" }}>{children}</div>
);

/* ───────────── FANOUT RADAR ───────────── */
export const FanoutProblem: S = ({ color }) => {
  const f = useCurrentFrame();
  const qs = ["best CRM for small agency 2026", "HubSpot vs Pipedrive agencies", "CRM pricing comparison", "agency CRM client portal"];
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <Rise delay={6}>
        <Card style={{ width: 560 }}>
          <Label>You ask ChatGPT</Label>
          <div style={{ fontSize: 26, fontWeight: 600, marginTop: 10 }}>&quot;What&apos;s the best CRM for a small agency?&quot;</div>
        </Card>
      </Rise>
      <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 12 }}>
        {qs.map((q, i) => (
          <div
            key={q}
            style={{
              opacity: lerp(f, 30 + i * 12, 45 + i * 12, 0, 1),
              filter: "blur(7px)",
              background: "#fff",
              border: `2px dashed ${color}`,
              borderRadius: 14,
              padding: "12px 18px",
              fontSize: 22,
              width: 520,
              marginLeft: 40,
            }}
          >
            🔎 {q}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 0, bottom: 10, opacity: lerp(f, 90, 105, 0, 1) }}>
        <Pill color={INK} style={{ fontSize: 20, padding: "10px 18px" }}>Hidden searches you never see</Pill>
      </div>
    </div>
  );
};

export const FanoutAction: S = ({ color }) => {
  const f = useCurrentFrame();
  const qs = ["best CRM for small marketing agency 2026", "HubSpot vs Pipedrive for agencies", "CRM pricing comparison small business", "agency CRM with client portal"];
  const src = ["g2.com", "reddit.com/r/agency", "zapier.com/blog", "pipedrive.com"];
  return (
    <Card style={{ height: 520 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Label>Fanout Radar · capture</Label>
        <Pill color={color}>{f > 60 ? "● Recording" : "Ready"}</Pill>
      </div>
      <div style={{ background: PAPER, borderRadius: 14, padding: "14px 18px", fontSize: 21, marginTop: 16 }}>
        <span style={{ color: MUTED }}>Prompt: </span>What&apos;s the best CRM for a small agency?
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div style={{ flex: 1.4 }}>
          <Label color={color}>Searches ChatGPT ran</Label>
          {qs.map((q, i) => (
            <div key={q} style={{ opacity: lerp(f, 100 + i * 22, 112 + i * 22, 0, 1), transform: `translateX(${lerp(f, 100 + i * 22, 112 + i * 22, -20, 0)}px)`, background: `${color}14`, border: `1px solid ${color}55`, borderRadius: 12, padding: "10px 14px", marginTop: 10, fontSize: 18 }}>
              🔎 {q}
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <Label>Sources cited</Label>
          {src.map((s, i) => (
            <div key={s} style={{ opacity: lerp(f, 150 + i * 20, 162 + i * 20, 0, 1), border: "1px solid #e4e2da", borderRadius: 12, padding: "10px 14px", marginTop: 10, fontSize: 17, fontFamily: "monospace" }}>{s}</div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 22, opacity: lerp(f, 280, 295, 0, 1), display: "flex", alignItems: "center", gap: 12, fontSize: 20, fontWeight: 600 }}>
        <span style={{ background: "#16a34a", color: "#fff", borderRadius: 10, padding: "8px 14px" }}>⬇ report.xlsx</span>
        Saved with prompt, country and time
      </div>
    </Card>
  );
};

/* ───────────── DROPLENS ───────────── */
const Chart: React.FC<{ progress: number; color: string }> = ({ progress }) => {
  const W = 600, H = 300;
  const imp = (x: number) => 90 + Math.sin(x * 9) * 6;
  const clk = (x: number) => (x < 0.45 ? 120 + Math.sin(x * 12) * 6 : 120 + (x - 0.45) * 260);
  const path = (fn: (x: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 60 * progress; i++) {
      const x = i / 60;
      pts.push(`${(x * W).toFixed(1)},${fn(x).toFixed(1)}`);
    }
    return "M" + pts.join(" L");
  };
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {[60, 140, 220].map((y) => <line key={y} x1={0} x2={W} y1={y} y2={y} stroke="#e4e2da" />)}
      <path d={path(imp)} fill="none" stroke="#94a3b8" strokeWidth={5} strokeLinecap="round" />
      <path d={path(clk)} fill="none" stroke="#ef4444" strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

export const DropLensProblem: S = ({ color }) => {
  const f = useCurrentFrame();
  return (
    <Rise delay={4}>
      <Card style={{ width: 640 }}>
        <Label>Search Console · last 3 months</Label>
        <div style={{ display: "flex", gap: 26, marginTop: 10, fontSize: 18 }}>
          <span style={{ color: "#64748b", fontWeight: 700 }}>━ Impressions: steady</span>
          <span style={{ color: "#ef4444", fontWeight: 700 }}>━ Clicks: −37%</span>
        </div>
        <div style={{ marginTop: 18 }}><Chart progress={lerp(f, 10, 100, 0, 1)} color={color} /></div>
        <div style={{ opacity: lerp(f, 100, 115, 0, 1), marginTop: 6, fontSize: 22, fontWeight: 700 }}>
          Client: <span style={{ color: "#ef4444" }}>&quot;Why am I paying you?&quot;</span>
        </div>
      </Card>
    </Rise>
  );
};

export const DropLensAction: S = ({ color }) => {
  const f = useCurrentFrame();
  const rows = [
    { q: "why does my tooth hurt at night", c: "610 → 190", ai: true },
    { q: "dentist near me open saturday", c: "720 → 690", ai: false },
    { q: "how long does a root canal take", c: "380 → 120", ai: true },
    { q: "invisalign vs braces", c: "260 → 250", ai: false },
    { q: "is a chipped tooth an emergency", c: "300 → 95", ai: true },
  ];
  const scan = lerp(f, 100, 190, 0, 1);
  const report = f > 260;
  return (
    <Card style={{ height: 520, position: "relative", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Label>DropLens · brightsmile-dental.com</Label>
        <Pill color={color}>{f < 90 ? "Connecting…" : f < 190 ? "Scanning queries" : "3 drops found"}</Pill>
      </div>
      {!report && (
        <div style={{ marginTop: 16 }}>
          {rows.map((r, i) => {
            const hit = r.ai && scan > (i + 1) / rows.length;
            return (
              <div key={r.q} style={{ opacity: lerp(f, 20 + i * 8, 32 + i * 8, 0, 1), display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 14px", borderTop: "1px solid #e4e2da", background: hit ? "#fef2f2" : "transparent", fontSize: 19 }}>
                <span>{r.q} {hit && <Pill color="#ef4444" style={{ fontSize: 12, marginLeft: 8 }}>AI OVERVIEW</Pill>}</span>
                <span style={{ fontWeight: 700, color: hit ? "#dc2626" : INK }}>{r.c}</span>
              </div>
            );
          })}
          <div style={{ marginTop: 16, opacity: lerp(f, 195, 210, 0, 1), fontSize: 20, background: "#fef2f2", color: "#b91c1c", padding: "12px 16px", borderRadius: 12 }}>
            Rank and impressions held. Clicks fell on 3 questions → <b>Google&apos;s AI answer took them.</b>
          </div>
        </div>
      )}
      {report && (
        <div style={{ marginTop: 20, transform: `translateY(${lerp(f, 260, 280, 40, 0)}px)`, opacity: lerp(f, 260, 280, 0, 1) }}>
          <div style={{ border: "1px solid #e4e2da", borderRadius: 16, padding: 24 }}>
            <Label>Monthly report · Your Agency</Label>
            <div style={{ fontFamily: head, fontWeight: 800, fontSize: 34, marginTop: 8 }}>Why clicks fell in November</div>
            <div style={{ fontSize: 19, color: MUTED, marginTop: 10, lineHeight: 1.4 }}>Rankings held. Google now answers 3 of your top questions with an AI Overview, costing about 885 clicks a month.</div>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              <Pill color={color}>PDF ready</Pill>
              <Pill color={INK}>Emailed to client ✓</Pill>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

/* ───────────── CARTPING ───────────── */
export const CartProblem: S = ({ color }) => {
  const f = useCurrentFrame();
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 52px)", gap: 12 }}>
        {Array.from({ length: 40 }).map((_, i) => {
          const left = i % 10 >= 3; // 70% leave
          const fade = left ? lerp(f, 20 + (i % 10) * 4, 50 + (i % 10) * 4, 1, 0.18) : 1;
          return (
            <div key={i} style={{ width: 52, height: 52, borderRadius: 12, background: left ? "#cbd5e1" : color, opacity: fade, display: "grid", placeItems: "center", fontSize: 26 }}>🛒</div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 34 }}>
        <Rise delay={70}>
          <Card style={{ padding: 20, width: 290 }}>
            <Label>Reminder email</Label>
            <div style={{ fontSize: 30, fontFamily: head, fontWeight: 800, color: "#ef4444", marginTop: 6 }}>Unopened</div>
          </Card>
        </Rise>
        <Rise delay={90}>
          <Card style={{ padding: 20, width: 290 }}>
            <Label>Carts left behind</Label>
            <div style={{ fontSize: 30, fontFamily: head, fontWeight: 800, marginTop: 6 }}>140 of 200</div>
          </Card>
        </Rise>
      </div>
    </div>
  );
};

export const CartAction: S = ({ color }) => {
  const f = useCurrentFrame();
  const bubble = (a: number) => ({ opacity: lerp(f, a, a + 12, 0, 1), transform: `translateY(${lerp(f, a, a + 12, 14, 0)}px)` });
  const money = Math.round(lerp(f, 230, 300, 0, 84));
  return (
    <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
      <div style={{ width: 330, height: 520, borderRadius: 42, border: `10px solid ${INK}`, background: "#e9e3da", overflow: "hidden", fontFamily: body }}>
        <div style={{ background: "#075e54", color: "#fff", padding: "18px 18px", fontWeight: 700, fontSize: 18 }}>Your Store · WhatsApp</div>
        <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 10, fontSize: 17 }}>
          <div style={{ ...bubble(100), background: "#fff", borderRadius: 12, padding: 12, maxWidth: "88%" }}>
            Oi Ana! 👋 Seu vestido de linho ainda está no carrinho. <span style={{ color: "#0284c7" }}>store.com/cart/8f2k</span>
          </div>
          <div style={{ ...bubble(170), background: "#dcf8c6", borderRadius: 12, padding: 12, alignSelf: "flex-end" }}>Obrigada! 👍</div>
          <div style={{ ...bubble(215), alignSelf: "center", background: "#16a34a", color: "#fff", borderRadius: 99, padding: "6px 14px", fontWeight: 700, fontSize: 15 }}>Order paid · $84</div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
        <Rise delay={10}>
          <Card style={{ padding: 22 }}>
            <Label>Cart left 45 min ago</Label>
            <div style={{ fontSize: 22, fontWeight: 600, marginTop: 6 }}>Ana · Linen summer dress · $84</div>
          </Card>
        </Rise>
        <Rise delay={60}>
          <Card style={{ padding: 22 }}>
            <Label>Sent in the shopper&apos;s language</Label>
            <div style={{ fontSize: 22, fontWeight: 600, marginTop: 6 }}>Portuguese · from your own WhatsApp number</div>
          </Card>
        </Rise>
        <div style={{ opacity: lerp(f, 225, 240, 0, 1) }}>
          <Card style={{ padding: 22, background: color, color: "#fff" }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: 1.5 }}>RECOVERED TODAY</div>
            <div style={{ fontFamily: head, fontWeight: 800, fontSize: 64 }}>${money}</div>
          </Card>
        </div>
      </div>
    </div>
  );
};

/* ───────────── AUTORANK ───────────── */
export const AutoRankProblem: S = ({ color }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 24 }}>
      <Rise delay={6}>
        <Card style={{ width: 290, textAlign: "center" }}>
          <Label>SEO agency</Label>
          <div style={{ fontFamily: head, fontWeight: 800, fontSize: 58, marginTop: 10, color: "#ef4444" }}>$1,000+</div>
          <div style={{ fontSize: 20, color: MUTED }}>every month</div>
        </Card>
      </Rise>
      <Rise delay={30}>
        <Card style={{ width: 320 }}>
          <Label>Your blog calendar</Label>
          {["Week 1", "Week 2", "Week 3", "Week 4"].map((w, i) => (
            <div key={w} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: i ? "1px solid #e4e2da" : "none", fontSize: 20, marginTop: i ? 0 : 10 }}>
              <span>{w}</span>
              <span style={{ color: "#cbd5e1", opacity: lerp(f, 50 + i * 10, 60 + i * 10, 0, 1) }}>no post</span>
            </div>
          ))}
          <div style={{ marginTop: 12, opacity: lerp(f, 100, 115, 0, 1) }}><Pill color={color}>No time to write</Pill></div>
        </Card>
      </Rise>
    </div>
  );
};

export const AutoRankAction: S = ({ color }) => {
  const f = useCurrentFrame();
  const items = [
    { kw: "invoice software for freelancers", pos: "11 → 4" },
    { kw: "how to chase a late invoice", pos: "14 → 6" },
    { kw: "recurring invoice template", pos: "9 → 3" },
  ];
  const stage = (i: number) => {
    const t = f - i * 25;
    if (t < 60) return { t: "Found in Search Console", c: "#64748b" };
    if (t < 130) return { t: "Draft written", c: "#0284c7" };
    if (t < 190) return { t: "You approved ✓", c: "#7c3aed" };
    return { t: "Published", c: "#16a34a" };
  };
  return (
    <Card style={{ height: 520 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Label>AutoRank · December calendar</Label>
        <Pill color={color}>Page-2 keywords</Pill>
      </div>
      {items.map((it, i) => {
        const s = stage(i);
        return (
          <div key={it.kw} style={{ opacity: lerp(f, 10 + i * 10, 22 + i * 10, 0, 1), border: "1px solid #e4e2da", borderRadius: 16, padding: "16px 18px", marginTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 15, color: MUTED }}>Week {i + 1}</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{it.kw}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <span style={{ background: `${s.c}1a`, color: s.c, borderRadius: 99, padding: "6px 12px", fontWeight: 700, fontSize: 16 }}>{s.t}</span>
              <div style={{ marginTop: 8, fontSize: 17, fontWeight: 700, color: "#16a34a", opacity: lerp(f, 260 + i * 15, 275 + i * 15, 0, 1) }}>Position {it.pos}</div>
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 18, opacity: lerp(f, 300, 315, 0, 1), fontSize: 19, color: MUTED }}>Pages that don&apos;t move after 4 weeks get rewritten automatically.</div>
    </Card>
  );
};

/* ───────────── PAGEFORGE ───────────── */
export const PageForgeProblem: S = ({ color }) => {
  const f = useCurrentFrame();
  const done = Math.floor(lerp(f, 10, 140, 0, 3));
  return (
    <Rise delay={4}>
      <Card style={{ width: 620 }}>
        <Label>Pages you need</Label>
        <div style={{ fontFamily: head, fontWeight: 800, fontSize: 64, marginTop: 8 }}>
          <span style={{ color }}>{done}</span> <span style={{ color: "#cbd5e1" }}>/ 200</span>
        </div>
        <div style={{ height: 18, background: PAPER, borderRadius: 99, marginTop: 16, overflow: "hidden" }}>
          <div style={{ width: `${(done / 200) * 100 + 1}%`, height: "100%", background: color }} />
        </div>
        <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10, fontSize: 20, fontFamily: "monospace", color: MUTED }}>
          <span>&quot;ledgerpro alternative&quot;</span>
          <span>&quot;billbox alternative&quot;</span>
          <span>&quot;paynote alternative&quot; … +197 more</span>
        </div>
        <div style={{ marginTop: 18, opacity: lerp(f, 95, 110, 0, 1) }}><Pill color="#ef4444">Writing by hand: 6 months</Pill></div>
      </Card>
    </Rise>
  );
};

export const PageForgeAction: S = ({ color }) => {
  const f = useCurrentFrame();
  const names = ["ledgerpro", "billbox", "paynote", "invoicehub", "tallyo", "cashly", "billwise", "zenledger"];
  const count = Math.round(lerp(f, 140, 300, 0, 200));
  return (
    <Card style={{ height: 520 }}>
      <Label>Template</Label>
      <div style={{ background: PAPER, borderRadius: 12, padding: "12px 16px", fontFamily: "monospace", fontSize: 21, marginTop: 8 }}>
        Best <span style={{ color, fontWeight: 700 }}>{"{tool}"}</span> alternative for freelancers
      </div>
      <div style={{ display: "flex", gap: 22, marginTop: 20 }}>
        <div style={{ flex: 1, opacity: lerp(f, 40, 55, 0, 1) }}>
          <Label>+ Data table</Label>
          {["tool · price · best for", "LedgerPro · $35 · accountants", "BillBox · $23 · services", "PayNote · free · tiny teams"].map((r, i) => (
            <div key={r} style={{ fontSize: 17, padding: "8px 0", borderTop: i ? "1px solid #e4e2da" : "none", color: i ? INK : MUTED, fontWeight: i ? 400 : 700 }}>{r}</div>
          ))}
        </div>
        <div style={{ flex: 1.2 }}>
          <Label color={color}>= Pages published: {count}</Label>
          {names.map((n, i) => (
            <div key={n} style={{ opacity: lerp(f, 140 + i * 14, 150 + i * 14, 0, 1), fontFamily: "monospace", fontSize: 16, border: "1px solid #e4e2da", borderRadius: 10, padding: "7px 12px", marginTop: 7, display: "flex", justifyContent: "space-between" }}>
              /alternatives/{n}<span style={{ color: "#16a34a" }}>live</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

/* ───────────── PAYTRAIL ───────────── */
const channels = [
  { n: "X (Twitter)", v: 4200, r: 380 },
  { n: "Google search", v: 2600, r: 910 },
  { n: "Google Ads", v: 1800, r: 290 },
  { n: "Reddit", v: 1300, r: 1240 },
  { n: "Newsletter", v: 600, r: 520 },
];

export const PayTrailProblem: S = ({ color }) => {
  const f = useCurrentFrame();
  return (
    <Rise delay={4}>
      <Card style={{ width: 620 }}>
        <Label>Your analytics · visitors</Label>
        {channels.map((c, i) => (
          <div key={c.n} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14, fontSize: 20 }}>
            <span style={{ width: 160 }}>{c.n}</span>
            <div style={{ flex: 1, height: 26, background: PAPER, borderRadius: 8 }}>
              <div style={{ width: `${(c.v / 4200) * 100 * lerp(f, 10 + i * 6, 50 + i * 6, 0, 1)}%`, height: "100%", background: "#94a3b8", borderRadius: 8 }} />
            </div>
          </div>
        ))}
        <div style={{ marginTop: 24, opacity: lerp(f, 80, 95, 0, 1), fontFamily: head, fontWeight: 800, fontSize: 34, color }}>But which one pays? 🤔</div>
      </Card>
    </Rise>
  );
};

export const PayTrailAction: S = ({ color }) => {
  const f = useCurrentFrame();
  const t = lerp(f, 150, 200, 0, 1); // morph visits → revenue
  const val = (c: (typeof channels)[number]) => c.v / 4200 * (1 - t) + (c.r / 1240) * t;
  const sorted = [...channels].sort((a, b) => val(b) - val(a));
  return (
    <Card style={{ height: 520 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Label>PayTrail · last 30 days</Label>
        <div style={{ display: "flex", background: PAPER, borderRadius: 10, padding: 4, fontSize: 16, fontWeight: 700 }}>
          <span style={{ padding: "6px 12px", borderRadius: 8, background: t < 0.5 ? "#fff" : "transparent" }}>By visits</span>
          <span style={{ padding: "6px 12px", borderRadius: 8, background: t >= 0.5 ? "#fff" : "transparent", color: t >= 0.5 ? color : MUTED }}>By revenue</span>
        </div>
      </div>
      <div style={{ position: "relative", height: 330, marginTop: 20 }}>
        {channels.map((c) => {
          const idx = sorted.indexOf(c);
          return (
            <div key={c.n} style={{ position: "absolute", left: 0, right: 0, top: idx * 64, display: "flex", alignItems: "center", gap: 14, fontSize: 20, transition: "none" }}>
              <span style={{ width: 160, fontWeight: c.n === "Reddit" && t > 0.5 ? 800 : 500 }}>{c.n}</span>
              <div style={{ flex: 1, height: 34, background: PAPER, borderRadius: 8 }}>
                <div style={{ width: `${val(c) * 100 * lerp(f, 10, 50, 0, 1)}%`, height: "100%", background: t > 0.5 ? color : "#94a3b8", borderRadius: 8 }} />
              </div>
              <span style={{ width: 80, textAlign: "right", fontWeight: 700 }}>{t < 0.5 ? c.v.toLocaleString("en-US") : `$${c.r.toLocaleString("en-US")}`}</span>
            </div>
          );
        })}
      </div>
      <div style={{ opacity: lerp(f, 220, 235, 0, 1), background: `${color}1a`, color: INK, borderRadius: 12, padding: "12px 16px", fontSize: 20 }}>
        Reddit: 3× fewer visitors than X, <b>3× more revenue.</b>
      </div>
    </Card>
  );
};

/* ───────────── NEWDOOR ───────────── */
const doors = [
  { n: "Maple Lane", s: "Bakery", a: "Lincoln Square", c: "#ffe3a6" },
  { n: "Blue Door", s: "Barbers", a: "Pilsen", c: "#4cc9ff" },
  { n: "Rosa's", s: "Taqueria", a: "Logan Square", c: "#ffb224" },
];

export const NewDoorProblem: S = ({ color }) => {
  const f = useCurrentFrame();
  const steps = [["Monday", "Bakery gets its license"], ["Week 3", "Another sign shop walks in"], ["Week 5", "You drive past. Sign is up."]];
  return (
    <Rise delay={4}>
      <Card style={{ width: 620 }}>
        <Label>A new bakery on your street</Label>
        {steps.map(([d, t], i) => (
          <div key={d} style={{ display: "flex", gap: 22, padding: "24px 0", borderTop: i ? "1px solid #e4e2da" : "none", fontSize: 27, opacity: lerp(f, 14 + i * 28, 28 + i * 28, 0, 1) }}>
            <span style={{ width: 110, color: MUTED }}>{d}</span>
            <span style={{ fontWeight: 700, color: i === 2 ? color : INK }}>{t}</span>
          </div>
        ))}
        <div style={{ marginTop: 10, opacity: lerp(f, 100, 115, 0, 1) }}><Pill color={INK} style={{ fontSize: 20, padding: "10px 18px" }}>The license was public on day one</Pill></div>
      </Card>
    </Rise>
  );
};

export const NewDoorAction: S = ({ color }) => {
  const f = useCurrentFrame();
  const letter = f >= 180 && f < 270;
  const d = doors[f < 270 ? 0 : 1];
  return (
    <Card style={{ height: 470, padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Label>NewDoor · Chicago</Label>
        <Pill color={color}>{f < 90 ? "New licenses" : f < 180 ? "Sign drawn" : f < 270 ? "Letter ready" : "Saved"}</Pill>
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 18 }}>
        <div style={{ width: 210 }}>
          {doors.map((x, i) => (
            <div key={x.n} style={{ opacity: lerp(f, 12 + i * 16, 26 + i * 16, 0, 1), border: `2px solid ${x === d ? color : "#e4e2da"}`, borderRadius: 14, padding: "12px 14px", marginBottom: 12 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{x.n} {x.s}</div>
              <div style={{ fontSize: 15, color: MUTED, marginTop: 4 }}>{x.a}</div>
              {i === 0 && <div style={{ fontSize: 15, fontWeight: 700, color: "#15803d", marginTop: 6, opacity: lerp(f, 280, 292, 0, 1) }}>Said yes ✓</div>}
            </div>
          ))}
        </div>
        <div style={{ flex: 1, opacity: lerp(f, 60, 80, 0, 1) }}>
          <div style={{ borderRadius: 12, overflow: "hidden" }}>
            <Storefront name={d.n} sub={d.s} color={d.c} font={head} style={f < 270 ? "glow" : "neon"} lit={f < 270 ? lerp(f, 95, 125, 0.12, 1) : 1} />
          </div>
          <div style={{ marginTop: 14, background: PAPER, borderRadius: 12, padding: "14px 16px", fontSize: 17, lineHeight: 1.45, opacity: lerp(f, 180, 195, 0, 1) }}>
            {letter ? "Hello Maple Lane team, congratulations on your new business license. We made a first idea of your sign…" : "Next: Blue Door Barbers. The picture and the letter are ready to print."}
          </div>
        </div>
      </div>
    </Card>
  );
};

// keep `useT`/`useIn` imports used for tree-shaking linters
export const _unused = [useT, useIn];
