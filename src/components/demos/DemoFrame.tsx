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
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-line bg-paper px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs font-medium text-muted">{title}</span>
        </div>
        <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-white" style={{ background: color }}>
          Sample data
        </span>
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
