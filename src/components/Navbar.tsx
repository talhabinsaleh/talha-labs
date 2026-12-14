import Link from "next/link";
import { site } from "@/data/products";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 text-white backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-lime text-sm font-black text-ink">T</span>
          {site.name}
        </Link>
        <div className="hidden items-center gap-7 text-sm text-white/75 md:flex">
          <Link href="/#products" className="hover:text-white">Products</Link>
          <Link href="/#access" className="hover:text-white">How access works</Link>
          <Link href="/#faq" className="hover:text-white">FAQ</Link>
        </div>
        <Link
          href="/contact"
          className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-95"
        >
          Get access
        </Link>
      </nav>
    </header>
  );
}
