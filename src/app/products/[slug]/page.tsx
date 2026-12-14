import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProduct, products, site } from "@/data/products";
import { VideoPlayer } from "@/components/VideoPlayer";
import { StatusBadge } from "@/components/StatusBadge";
import { ProductDemo } from "@/components/demos";
import { AccessForm } from "@/components/AccessForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.tagline, openGraph: { title: `${p.name} · ${site.name}`, description: p.tagline, images: [p.poster] } };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const live = p.status === "live";

  return (
    <>
      <section className="grid-dots bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.15fr]">
          <div>
            <Link href="/#products" className="text-sm text-white/50 hover:text-white">← All products</Link>
            <div className="mt-5 flex items-center gap-3">
              <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
              <StatusBadge status={p.status} dark />
            </div>
            <h1 className="mt-3 font-display text-5xl font-extrabold">{p.name}</h1>
            <p className="mt-4 text-xl leading-relaxed text-white/75">{p.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {live && p.liveUrl ? (
                <a href={p.liveUrl} className="rounded-full px-6 py-3 font-semibold text-white" style={{ background: p.color }}>Get it free</a>
              ) : (
                <a href="#access" className="rounded-full px-6 py-3 font-semibold text-white" style={{ background: p.color }}>Request early access</a>
              )}
              {p.demoUrl ? (
                <a href={p.demoUrl} target="_blank" rel="noopener" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10">Try the live demo ↗</a>
              ) : (
                <a href="#sample" className="rounded-full border border-white/20 px-6 py-3 font-semibold hover:bg-white/10">Try the sample</a>
              )}
            </div>
            <p className="mt-4 text-sm text-white/50">{p.price}{!live && ` · ${site.trialDays}-day free trial at launch`}</p>
          </div>
          <VideoPlayer src={p.video} poster={p.poster} title={p.name} color={p.color} />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: p.color }}>The problem</p>
          <p className="mt-3 font-display text-3xl font-bold leading-snug">{p.problem}</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-7">
          <p className="font-display text-xl font-bold">{p.story.title}</p>
          <p className="mt-3 leading-relaxed text-muted">{p.story.body}</p>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-bold">How it works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {p.steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="grid h-10 w-10 place-items-center rounded-full font-display font-bold text-white" style={{ background: p.color }}>{i + 1}</span>
                <p className="mt-4 font-display text-lg font-bold">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="sample" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-20">
        <h2 className="font-display text-4xl font-bold">Try the sample</h2>
        <p className="mt-2 text-muted">A clickable preview with made-up data. The real product works on your own data.</p>
        <div className="mt-8"><ProductDemo slug={p.slug} /></div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-20 md:grid-cols-[1fr_380px]">
        <div className="rounded-2xl border border-line bg-white p-7">
          <h2 className="font-display text-2xl font-bold">What you get</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2.5 text-sm"><span style={{ color: p.color }}>✓</span>{f}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted"><b className="text-ink">Made for:</b> {p.audience}</p>
          <p className="mt-2 text-sm text-muted"><b className="text-ink">Market proof:</b> {p.proof}</p>
        </div>
        <div className="rounded-2xl bg-ink p-7 text-white">
          <p className="text-sm text-white/60">Pricing</p>
          <p className="mt-1 font-display text-3xl font-bold">{p.price}</p>
          {p.compare && <p className="mt-2 inline-block rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">Lowest price · {p.compare}</p>}
          <ul className="mt-5 space-y-2 text-sm text-white/75">
            {live ? (
              <li>✓ Free to install and use</li>
            ) : (
              <>
                <li>✓ {site.trialDays}-day free trial, no card</li>
                <li>✓ Early users keep this price for life</li>
                <li>✓ Activated the same day you pay</li>
              </>
            )}
          </ul>
          <a href={live && p.liveUrl ? p.liveUrl : "#access"} className="mt-6 block rounded-full py-3 text-center font-semibold text-white" style={{ background: p.color }}>
            {live ? "Get it free" : "Request early access"}
          </a>
        </div>
      </section>

      <section id="access" className="scroll-mt-20 bg-paper pb-24">
        <div className="mx-auto max-w-3xl px-5">
          <div className="rounded-3xl border border-line bg-white p-8 shadow-sm">
            <h2 className="font-display text-3xl font-bold">{live ? `Questions about ${p.name}?` : `Get early access to ${p.name}`}</h2>
            <p className="mt-2 text-muted">
              {live ? "Send a message and I'll help you set it up." : `Leave your details. When ${p.name} launches you get a ${site.trialDays}-day free trial first; after that, buy a plan from me to keep using it.`}
            </p>
            <div className="mt-6"><AccessForm defaultProduct={p.slug} /></div>
          </div>
        </div>
      </section>
    </>
  );
}
