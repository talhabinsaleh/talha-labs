"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { products, statusLabel } from "@/data/products";

const links = [
  { href: "/pricing", label: "Pricing" },
  { href: "/build-with-me", label: "Build with me" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [tools, setTools] = useState(false); // dropdown (click / keyboard)
  const active = (href: string) => (path === href || path.startsWith(href + "/") ? "text-ink" : "text-muted hover:text-ink");

  return (
    <header className="sticky top-0 z-40 border-b rule bg-paper/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight" onClick={() => setOpen(false)}>
          Talha <span className="italic text-marker">Labs</span>
        </Link>

        {/* desktop */}
        <div className="hidden items-center gap-7 text-[15px] md:flex">
          <div className="group relative" onMouseLeave={() => setTools(false)}>
            <button
              type="button"
              onClick={() => setTools((v) => !v)}
              onMouseEnter={() => setTools(true)}
              aria-expanded={tools}
              className={`flex items-center gap-1 py-2 ${active("/tools")} ${path.startsWith("/products") ? "text-ink" : ""}`}
            >
              Tools <span aria-hidden className={`text-xs transition ${tools ? "rotate-180" : ""}`}>▾</span>
            </button>
            <div className={`absolute left-1/2 top-full w-[460px] -translate-x-1/2 pt-2 ${tools ? "block" : "hidden"} group-focus-within:block`}>
              <div className="border-2 border-ink bg-card p-2 shadow-[0_12px_30px_rgba(28,26,22,0.16)]">
                {products.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    onClick={() => setTools(false)}
                    className="flex items-start gap-3 px-3 py-2.5 transition hover:bg-paper-2"
                  >
                    <span className="mt-1.5 h-2.5 w-2.5 flex-none rounded-full" style={{ background: p.color }} />
                    <span className="flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold">{p.name}</span>
                        <span className={`font-mono text-[10px] uppercase tracking-wider ${p.status === "live" ? "text-[#2f7d4f]" : p.status === "building" ? "text-marker" : "text-muted"}`}>
                          {statusLabel[p.status]}
                        </span>
                      </span>
                      <span className="block text-sm leading-snug text-muted">{p.tagline}</span>
                    </span>
                  </Link>
                ))}
                <Link href="/tools" onClick={() => setTools(false)} className="mt-1 block border-t rule px-3 pb-1 pt-2.5 text-sm font-semibold hover:text-marker">
                  Compare all tools →
                </Link>
              </div>
            </div>
          </div>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={active(l.href)}>{l.label}</Link>
          ))}
          <Link href="/contact" className="bg-ink px-4 py-2 font-semibold text-paper transition hover:bg-marker">Write to me</Link>
        </div>

        {/* mobile */}
        <button type="button" className="md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Menu">
          <span className="font-mono text-sm uppercase tracking-widest">{open ? "Close" : "Menu"}</span>
        </button>
      </nav>

      {open && (
        <div className="border-t rule bg-paper px-5 pb-6 md:hidden">
          <p className="pt-4 font-mono text-xs uppercase tracking-widest text-muted">Tools</p>
          <ul className="mt-2 space-y-1">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} onClick={() => setOpen(false)} className="flex items-center gap-2 py-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                  {p.name}
                  <span className="ml-auto font-mono text-[10px] uppercase text-muted">{statusLabel[p.status]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t rule pt-4">
            <Link href="/tools" onClick={() => setOpen(false)}>Compare all tools</Link>
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-2 bg-ink px-4 py-2.5 text-center font-semibold text-paper">Write to me</Link>
          </div>
        </div>
      )}
    </header>
  );
}
