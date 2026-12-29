import type { Metadata } from "next";
import Link from "next/link";
import { products, site, statusLabel } from "@/data/products";
import { faqs } from "@/data/content";

export const metadata: Metadata = { title: "Pricing", description: "Simple prices: most tools are about $5 a month, 7 days free, no card." };

export default function Pricing() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-14">
        <p className="font-hand text-2xl text-marker">small prices, on purpose</p>
        <h1 className="mt-2 font-display text-5xl font-medium tracking-tight">Pricing</h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-2">
          Most tools are a few dollars a month, with {site.trialDays} days free first and no card. Early users keep their price for as long as they stay.
        </p>

        <div className="mt-10 overflow-x-auto border-2 border-ink bg-card">
          <table className="w-full min-w-[680px] text-left">
            <thead className="border-b-2 border-ink font-mono text-xs uppercase tracking-wider text-muted">
              <tr><th className="p-4">Tool</th><th>Price</th><th>Free</th><th>Status</th><th className="pr-4" /></tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.slug} className="border-b rule last:border-0">
                  <td className="p-4">
                    <span className="flex items-center gap-2 font-display text-xl font-medium"><span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />{p.name}</span>
                    <span className="text-sm text-muted">{p.tagline}</span>
                  </td>
                  <td className="whitespace-nowrap pr-4">{p.price}</td>
                  <td className="whitespace-nowrap pr-4 text-ink-2">{p.price.startsWith("Free") ? "Free plan, no card" : `${site.trialDays} days, no card`}</td>
                  <td className={`whitespace-nowrap pr-4 font-mono text-xs uppercase tracking-wider ${p.status === "live" ? "text-[#2f7d4f]" : p.status === "building" ? "text-marker" : "text-muted"}`}>{statusLabel[p.status]}</td>
                  <td className="pr-4 text-right">
                    <Link href={`/products/${p.slug}`} className="whitespace-nowrap font-semibold underline decoration-marker decoration-2 underline-offset-4">
                      {p.status === "live" ? "Start free" : "Early access"}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-y rule bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-display text-3xl font-medium">How buying works</h2>
            <p className="mt-3 font-hand text-xl text-marker">no card form, no surprise charges</p>
          </div>
          <ol className="space-y-5 text-[17px] leading-relaxed">
            <li><b>1. Watch the video and click the sample.</b> Every tool page has both, so you know if it fits in under a minute.</li>
            <li><b>2. Use it free for {site.trialDays} days.</b> For tools I&apos;m still building, ask for early access and you&apos;ll get in first.</li>
            <li><b>3. Message me if you want to keep it.</b> WhatsApp or email. I send a payment link or invoice and switch your account on the same day.</li>
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl font-medium">Questions</h2>
        <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q}>
              <p className="font-display text-lg font-semibold">{f.q}</p>
              <p className="mt-2 leading-relaxed text-ink-2">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-ink-2">
          Need several tools or a team plan? <Link href="/contact" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Write to me</Link>, I&apos;ll make you a fair bundle.
        </p>
      </section>
    </>
  );
}
