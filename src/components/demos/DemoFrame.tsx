export function DemoFrame({
  title,
  color,
  children,
}: {
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden border-2 border-ink bg-white">
      <div className="flex items-center justify-between border-b-2 border-ink px-4 py-2">
        <span className="font-mono text-xs text-ink">{title}</span>
        <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color }}>sample data</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}

export function DemoButton({
  color,
  onClick,
  children,
  disabled,
}: {
  color: string;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded-lg px-3.5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50"
      style={{ background: color }}
    >
      {children}
    </button>
  );
}
