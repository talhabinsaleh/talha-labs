import Link from "next/link";
import { site } from "@/data/products";

export function Navbar() {
  return (
    <header className="border-b rule">
      <nav className="mx-auto flex max-w-5xl items-baseline justify-between gap-6 px-5 py-5">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
          Talha <span className="italic text-marker">Labs</span>
        </Link>
        <div className="flex items-baseline gap-5 text-[15px] text-muted">
          <Link href="/#tools" className="hover:text-ink">Tools</Link>
          <Link href="/#log" className="hidden hover:text-ink sm:inline">Build log</Link>
          <Link href="/#buying" className="hidden hover:text-ink sm:inline">How buying works</Link>
          <Link href="/contact" className="font-semibold text-ink underline decoration-marker decoration-2 underline-offset-4">Write to me</Link>
        </div>
      </nav>
      <span className="sr-only">{site.tagline}</span>
    </header>
  );
}
