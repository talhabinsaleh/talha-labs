import { Status, statusLabel } from "@/data/products";

// Plain words with a small mark, not a glowing pill.
const mark: Record<Status, string> = { live: "●", building: "◐", next: "○" };
const tone: Record<Status, string> = { live: "text-[#2f7d4f]", building: "text-marker", next: "text-muted" };

export function StatusBadge({ status, dark = false }: { status: Status; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider ${dark ? "text-white/75" : tone[status]}`}>
      <span aria-hidden>{mark[status]}</span>
      {statusLabel[status]}
    </span>
  );
}
