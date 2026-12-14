import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadHead } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadBody } from "@remotion/google-fonts/Inter";

export const head = loadHead("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;
export const body = loadBody("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] }).fontFamily;

export const INK = "#0b0f14";
export const PAPER = "#f6f5f1";
export const LIME = "#d4ff3a";
export const MUTED = "#5b6470";

/** 0→1 spring starting at `delay` frames */
export const useIn = (delay = 0, damping = 18) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.7 } });
};

/** fade + rise wrapper */
export const Rise: React.FC<{ delay?: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number }> = ({
  delay = 0,
  children,
  style,
  dist = 26,
}) => {
  const p = useIn(delay);
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * dist}px)`, ...style }}>{children}</div>;
};

/** linear 0→1 between frames a and b */
export const useT = (a: number, b: number) => {
  const f = useCurrentFrame();
  return interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 22,
      boxShadow: "0 30px 80px rgba(0,0,0,0.35)",
      padding: 28,
      fontFamily: body,
      color: INK,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Pill: React.FC<{ color: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ color, children, style }) => (
  <span
    style={{
      background: color,
      color: "#fff",
      borderRadius: 999,
      padding: "4px 12px",
      fontSize: 15,
      fontWeight: 700,
      fontFamily: body,
      ...style,
    }}
  >
    {children}
  </span>
);
