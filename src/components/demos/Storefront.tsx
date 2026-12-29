// A drawn storefront with a business name on its sign. No hooks, so the site and the video can both use it.
export type SignStyle = "glow" | "neon" | "box";

export function Storefront({ name, sub, color, style = "glow", night = true, lit = 1, font }: { name: string; sub?: string; color: string; style?: SignStyle; night?: boolean; lit?: number; font?: string }) {
  const trim = "#1b2a33";
  const glow = night && style !== "box" ? { filter: `drop-shadow(0 0 ${10 * lit}px ${color})` } : undefined;
  const paint = style === "neon" ? { fill: "none", stroke: color, strokeWidth: 2.5 } : { fill: style === "box" ? trim : color };
  const size = Math.min(68, 1050 / Math.max(name.length, 1));
  return (
    <svg viewBox="0 0 900 520" role="img" aria-label={`Example storefront with a sign for ${name}${sub ? ` ${sub}` : ""}`} style={{ display: "block", width: "100%", height: "auto" }}>
      <rect width="900" height="520" fill={night ? "#141b38" : "#bfdeee"} />
      <rect x="40" y="58" width="820" height="410" fill={night ? "#43241f" : "#a9604a"} />
      {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M40 ${74 + i * 15}h820`} stroke="#000" strokeOpacity=".14" />)}
      <rect x="30" y="46" width="840" height="18" fill={trim} />
      <rect x="80" y="92" width="740" height="150" rx="3" fill={style === "box" ? "#fff6df" : trim} stroke={trim} strokeWidth={style === "box" ? 8 : 0} />
      <g textAnchor="middle" fontFamily={font ?? "var(--font-serif), Georgia, serif"} fontWeight="700" opacity={lit} style={glow}>
        <text x="450" y={sub ? 164 : 188} fontSize={size} {...paint}>{name}</text>
        {sub && <text x="450" y="220" fontSize="38" {...paint} strokeWidth={style === "neon" ? 1.6 : 0}>{sub}</text>}
      </g>
      <rect x="80" y="262" width="740" height="206" fill={trim} />
      <rect x="100" y="280" width="380" height="156" fill={night ? "#f6c983" : "#cfe2e7"} />
      <path d="M290 280v156" stroke={trim} strokeWidth="6" />
      {["#e4572e", "#29a19c", "#f3a712", "#5b6ee1", "#d64570"].map((c, i) => <rect key={c} x={118 + i * 72} y={388 - (i % 2) * 14} width="44" height={48 + (i % 2) * 14} rx="3" fill={c} />)}
      <rect x="512" y="280" width="112" height="188" fill={night ? "#f6c983" : "#cfe2e7"} stroke={trim} strokeWidth="10" />
      <path d="M606 366v36" stroke="#d8d8d8" strokeWidth="5" />
      <rect x="656" y="280" width="144" height="156" fill={night ? "#f6c983" : "#cfe2e7"} />
      <rect y="468" width="900" height="52" fill={night ? "#23242f" : "#a8a9a6"} />
    </svg>
  );
}
