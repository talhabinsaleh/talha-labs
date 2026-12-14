import Link from "next/link";
import { products, site } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { AccessSteps } from "@/components/AccessSteps";
import { VideoPlayer } from "@/components/VideoPlayer";
import { StatusBadge } from "@/components/StatusBadge";

const faqs = [
  { q: "Can I use the tools for free?", a: `Fanout Radar is free. Every other product gets a ${site.trialDays}-day free trial when it launches, with no card needed. After that you choose a paid plan.` },
  { q: "How do I pay?", a: "Message me on WhatsApp or email after your trial. I send a payment link or invoice, and your account is upgraded the same day." },
  { q: "Some products say \"In development\". Can I still get them?", a: "Yes. Request early access and you'll be first in line, with a longer trial and an early-user price." },
  { q: "Is my data safe?", a: "The tools ask for read-only access wherever possible (Search Console, Stripe, Shopify), and tools like CartPing use your own WhatsApp Business account, not ours." },
  { q: "Do you build custom versions?", a: "Yes. Agencies can get a white-label version with their own brand. Ask on WhatsApp." },
];

export default function Home() {
  const featured = products.find((p) => p.slug === "droplens")!;
  return (
    <>
      {/* hero */}
      <section className="grid-dots relative overflow-hidden bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.05fr_1fr] md:pt-24">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" /> {products.length} products · 1 live · {products.length - 1} on the way
            </p>
            <h1 className="rise rise-2 mt-5 font-display text-5xl font-extrabold leading-[1.02] md:text-6xl">
              Tools that bring customers from <span className="text-lime">Google, AI</span> and your store.
            </h1>
            <p className="rise rise-3 mt-5 max-w-lg text-lg leading-relaxed text-white/70">
              Small, focused SaaS for SEO teams, founders and online shops, at low, simple prices. Watch a 30-second video, try the sample, then start a free trial.
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <Link href="#products" className="rounded-full bg-lime px-6 py-3 font-semibold text-ink transition hover:brightness-95">Explore products</Link>
              <Link href="/contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold transition hover:bg-white/10">Request access</Link>
            </div>
          </div>
          <div className="rise rise-3">
            <VideoPlayer src={featured.video} poster={featured.poster} title={featured.name} color={featured.color} />
            <p className="mt-3 flex items-center gap-2 text-sm text-white/60">
              <StatusBadge status={featured.status} dark /> Next to launch: {featured.name}
            </p>
          </div>
        </div>
        {/* what the tools do */}
        <div className="overflow-hidden border-t border-white/10 py-4">
          <div className="marquee flex w-max gap-10 whitespace-nowrap text-sm text-white/45">
            {[0, 1].map((k) => (
              <span key={k} className="flex gap-10" aria-hidden={k === 1}>
                {products.map((p) => (
                  <span key={p.slug} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full" style={{ background: p.color }} />{p.name}: {p.tagline}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* products */}
      <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-muted">Products</p>
            <h2 className="mt-2 font-display text-4xl font-bold">Pick the one that fits</h2>
          </div>
          <p className="max-w-md text-muted">Each page has an animated video, a clickable sample and the price. New products are added here as they&apos;re built.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>

      {/* access */}
      <section id="access" className="scroll-mt-16 bg-ink py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">How access works</p>
          <h2 className="mt-2 max-w-2xl font-display text-4xl font-bold text-white">See it first. Try it free. Then decide.</h2>
          <div className="mt-10"><AccessSteps /></div>
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-20">
        <h2 className="font-display text-4xl font-bold">Questions</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {f.q}
                <span className="ml-4 text-xl text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* cta */}
      <section className="mx-auto mb-20 max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-lime p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold">Want one of these for your business?</h2>
            <p className="mt-2 text-ink/70">Tell me which product and I&apos;ll set you up with a free trial or early access.</p>
          </div>
          <Link href="/contact" className="rounded-full bg-ink px-6 py-3 font-semibold text-white">Request access</Link>
        </div>
      </section>
    </>
  );
}
