import { Status, statusLabel } from "@/data/products";

const styles: Record<Status, string> = {
  live: "bg-emerald-500/15 text-emerald-600 ring-emerald-500/30",
  building: "bg-sky-500/15 text-sky-600 ring-sky-500/30",
  next: "bg-zinc-500/10 text-zinc-500 ring-zinc-500/25",
};

export function StatusBadge({ status, dark = false }: { status: Status; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${styles[status]} ${
        dark && status === "next" ? "!text-white/70 !ring-white/20" : ""
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full bg-current ${status !== "next" ? "pulse-dot" : ""}`} />
      {statusLabel[status]}
    </span>
  );
}
