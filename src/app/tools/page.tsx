import type { Metadata } from "next";
import Link from "next/link";
import { products, statusLabel } from "@/data/products";

export const metadata: Metadata = { title: "All tools", description: "Every Talha Labs tool, what it does, who it's for and what it costs." };

export default function Tools() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <p className="font-hand text-2xl text-marker">everything I&apos;ve built or am building</p>
      <h1 className="mt-2 font-display text-5xl font-medium tracking-tight">All tools</h1>
      <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
        Each one solves one problem for SEO people, founders, online shops or local businesses. Click any tool for its video, a sample you can try, and the full details.
      </p>
      <ol className="mt-10 border-t-2 border-ink">
        {products.map((p, i) => (
          <li key={p.slug} className="border-b rule">
            <Link href={`/products/${p.slug}`} className="group grid gap-x-8 gap-y-2 py-7 md:grid-cols-[56px_1.3fr_1fr_160px] md:items-start">
              <span className="font-mono text-sm text-muted">No.{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                  <span className="font-display text-2xl font-medium group-hover:text-marker">{p.name}</span>
                </span>
                <span className="mt-1 block leading-relaxed text-ink-2">{p.tagline}</span>
              </span>
              <span className="text-[15px] leading-relaxed text-muted"><b className="text-ink">For:</b> {p.audience}</span>
              <span className="md:text-right">
                <span className={`block font-mono text-xs uppercase tracking-wider ${p.status === "live" ? "text-[#2f7d4f]" : p.status === "building" ? "text-marker" : "text-muted"}`}>
                  {statusLabel[p.status]}
                </span>
                <span className="mt-1 block text-[15px]">{p.price}</span>
                <span className="mt-2 inline-block font-semibold transition group-hover:translate-x-1">Details →</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-ink-2">
        Don&apos;t see what you need? <Link href="/build-with-me" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Tell me your idea</Link> and we might build it together.
      </p>
    </section>
  );
}
