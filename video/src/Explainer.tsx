import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { INK, LIME, Rise, body, head, useIn, useT } from "./kit";

export type VideoConfig = {
  name: string;
  color: string;
  hook: [string, string]; // two punchy lines
  problem: string; // caption for the problem scene
  Problem: React.FC<{ color: string }>;
  steps: string[]; // 4 short step captions
  Action: React.FC<{ color: string }>; // product in action (360 frames)
  result: { value: number; prefix?: string; suffix?: string; label: string };
  tagline: string;
  cta: string;
};

export const SCENES = { hook: 0, problem: 120, action: 270, result: 630, end: 780, total: 900 };

const Bg: React.FC<{ color: string; children: React.ReactNode; light?: boolean }> = ({ color, children, light }) => (
  <AbsoluteFill
    style={{
      background: light ? "#f6f5f1" : INK,
      backgroundImage: light
        ? undefined
        : `radial-gradient(circle at 80% 10%, ${color}33, transparent 45%), radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)`,
      backgroundSize: light ? undefined : "auto, 22px 22px",
      fontFamily: body,
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Small brand mark top-left on every scene */
const Brand: React.FC<{ name: string; color: string; light?: boolean }> = ({ name, color, light }) => (
  <div style={{ position: "absolute", top: 34, left: 48, display: "flex", alignItems: "center", gap: 10, color: light ? INK : "#fff", fontFamily: head, fontWeight: 700, fontSize: 22 }}>
    <span style={{ width: 12, height: 12, borderRadius: 99, background: color }} />
    {name}
  </div>
);

const Hook: React.FC<{ c: VideoConfig }> = ({ c }) => {
  const f = useCurrentFrame();
  const out = interpolate(f, [100, 120], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Bg color={c.color}>
      <Brand name={c.name} color={c.color} />
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 110px", opacity: out }}>
        <Rise delay={6} dist={40}>
          <div style={{ fontFamily: head, fontWeight: 800, fontSize: 92, color: "#fff", lineHeight: 1.02 }}>{c.hook[0]}</div>
        </Rise>
        <Rise delay={34} dist={40}>
          <div style={{ fontFamily: head, fontWeight: 800, fontSize: 92, color: c.color, lineHeight: 1.1, marginTop: 10 }}>{c.hook[1]}</div>
        </Rise>
      </AbsoluteFill>
    </Bg>
  );
};

const Problem: React.FC<{ c: VideoConfig }> = ({ c }) => {
  const P = c.Problem;
  return (
    <Bg color={c.color} light>
      <Brand name={c.name} color={c.color} light />
      <div style={{ position: "absolute", left: 90, top: 120, width: 420 }}>
        <Rise delay={4}>
          <div style={{ color: c.color, fontWeight: 700, fontSize: 18, letterSpacing: 2 }}>THE PROBLEM</div>
        </Rise>
        <Rise delay={12}>
          <div style={{ fontFamily: head, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: INK, marginTop: 14 }}>{c.problem}</div>
        </Rise>
      </div>
      <div style={{ position: "absolute", right: 70, top: 110, width: 640, height: 500 }}>
        <P color={c.color} />
      </div>
    </Bg>
  );
};

const Action: React.FC<{ c: VideoConfig }> = ({ c }) => {
  const f = useCurrentFrame();
  const A = c.Action;
  const per = 360 / c.steps.length;
  const active = Math.min(c.steps.length - 1, Math.floor(f / per));
  return (
    <Bg color={c.color}>
      <Brand name={c.name} color={c.color} />
      <div style={{ position: "absolute", left: 70, top: 130, width: 380 }}>
        <Rise delay={2}>
          <div style={{ color: LIME, fontWeight: 700, fontSize: 18, letterSpacing: 2 }}>HOW {c.name.toUpperCase()} WORKS</div>
        </Rise>
        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 16 }}>
          {c.steps.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <Rise key={s} delay={8 + i * 6}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: on ? "rgba(255,255,255,0.1)" : "transparent",
                    border: `1px solid ${on ? c.color : "rgba(255,255,255,0.1)"}`,
                    color: on || done ? "#fff" : "rgba(255,255,255,0.45)",
                    fontSize: 22,
                    fontWeight: 600,
                  }}
                >
                  <span
                    style={{
                      width: 34,
                      height: 34,
                      flex: "none",
                      borderRadius: 99,
                      display: "grid",
                      placeItems: "center",
                      background: on || done ? c.color : "rgba(255,255,255,0.1)",
                      fontFamily: head,
                      fontSize: 18,
                    }}
                  >
                    {done ? "✓" : i + 1}
                  </span>
                  {s}
                </div>
              </Rise>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", right: 60, top: 100, width: 720, height: 540 }}>
        <A color={c.color} />
      </div>
    </Bg>
  );
};

const Result: React.FC<{ c: VideoConfig }> = ({ c }) => {
  const t = useT(6, 70);
  const eased = 1 - Math.pow(1 - t, 3);
  const n = Math.round(c.result.value * eased);
  return (
    <Bg color={c.color}>
      <Brand name={c.name} color={c.color} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <Rise delay={0}>
          <div style={{ fontFamily: head, fontWeight: 800, fontSize: 170, color: c.color, lineHeight: 1 }}>
            {c.result.prefix}
            {n.toLocaleString("en-US")}
            {c.result.suffix}
          </div>
        </Rise>
        <Rise delay={20}>
          <div style={{ fontSize: 38, color: "#fff", fontWeight: 600, marginTop: 18, maxWidth: 900 }}>{c.result.label}</div>
        </Rise>
      </AbsoluteFill>
    </Bg>
  );
};

const End: React.FC<{ c: VideoConfig }> = ({ c }) => {
  const p = useIn(0, 14);
  return (
    <AbsoluteFill style={{ background: c.color, fontFamily: body, justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <div style={{ transform: `scale(${0.9 + p * 0.1})`, opacity: p }}>
        <div style={{ fontFamily: head, fontWeight: 800, fontSize: 120, color: "#fff", lineHeight: 1 }}>{c.name}</div>
        <div style={{ fontSize: 34, color: "rgba(255,255,255,0.92)", marginTop: 18, maxWidth: 1000, fontWeight: 500 }}>{c.tagline}</div>
      </div>
      <Rise delay={22}>
        <div style={{ marginTop: 46, background: INK, color: "#fff", borderRadius: 999, padding: "16px 34px", fontSize: 28, fontWeight: 700 }}>{c.cta}</div>
      </Rise>
      <Rise delay={34}>
        <div style={{ marginTop: 22, color: INK, fontSize: 24, fontWeight: 700 }}>talha-labs.pages.dev</div>
      </Rise>
    </AbsoluteFill>
  );
};

export const Explainer: React.FC<{ c: VideoConfig }> = ({ c }) => (
  <AbsoluteFill style={{ background: INK }}>
    <Sequence from={SCENES.hook} durationInFrames={SCENES.problem - SCENES.hook}><Hook c={c} /></Sequence>
    <Sequence from={SCENES.problem} durationInFrames={SCENES.action - SCENES.problem}><Problem c={c} /></Sequence>
    <Sequence from={SCENES.action} durationInFrames={SCENES.result - SCENES.action}><Action c={c} /></Sequence>
    <Sequence from={SCENES.result} durationInFrames={SCENES.end - SCENES.result}><Result c={c} /></Sequence>
    <Sequence from={SCENES.end} durationInFrames={SCENES.total - SCENES.end}><End c={c} /></Sequence>
  </AbsoluteFill>
);
