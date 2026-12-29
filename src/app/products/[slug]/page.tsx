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
  const free = p.price === "Free";
  const freePlan = !free && p.price.startsWith("Free");
  const liveCta = free ? "Get it free" : freePlan ? "Start free" : `Start the ${site.trialDays}-day free trial`;
  const n = products.findIndex((x) => x.slug === p.slug) + 1;

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-10">
        <Link href="/#tools" className="font-mono text-xs uppercase tracking-widest text-muted hover:text-ink">← all tools</Link>
        <div className="mt-8 grid items-start gap-10 md:grid-cols-[1fr_1.2fr]">
          <div className="fade-up">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted">
              No.{String(n).padStart(2, "0")} <span className="text-line">/</span> <StatusBadge status={p.status} />
            </p>
            <h1 className="mt-3 font-display text-5xl font-medium tracking-tight md:text-6xl">{p.name}</h1>
            <p className="mt-4 text-xl leading-relaxed text-ink-2">{p.tagline}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              {live && p.liveUrl ? (
                <a href={p.liveUrl} className="bg-ink px-5 py-3 font-semibold text-paper transition hover:bg-marker">{liveCta}</a>
              ) : (
                <a href="#access" className="bg-ink px-5 py-3 font-semibold text-paper transition hover:bg-marker">Ask for early access</a>
              )}
              {p.demoUrl ? (
                <a href={p.demoUrl} target="_blank" rel="noopener" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Try the live demo ↗</a>
              ) : (
                <a href="#sample" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Click the sample</a>
              )}
            </div>
            <p className="mt-5 text-[15px] text-muted">{p.price}{!live ? ` · ${site.trialDays} days free when it launches` : !free && !freePlan ? ` · first ${site.trialDays} days free` : ""}</p>
          </div>
          <div className="taped bg-card p-2 shadow-[0_10px_30px_rgba(28,26,22,0.14)] md:rotate-[0.8deg]">
            <VideoPlayer src={p.video} poster={p.poster} title={p.name} color={p.color} />
          </div>
        </div>
      </section>

      <section className="border-y rule bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[260px_1fr]">
          <p className="font-hand text-2xl text-marker">the problem, honestly</p>
          <div>
            <p className="font-display text-2xl font-medium leading-snug md:text-3xl">{p.problem}</p>
            <blockquote className="mt-8 border-l-4 border-marker pl-5">
              <p className="font-semibold">{p.story.title}</p>
              <p className="mt-2 leading-relaxed text-ink-2">{p.story.body}</p>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[260px_1fr]">
        <h2 className="font-display text-3xl font-medium">How it works</h2>
        <ol className="space-y-6">
          {p.steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[40px_1fr] gap-3">
              <span className="font-display text-3xl italic text-marker">{i + 1}</span>
              <span>
                <span className="block text-lg font-semibold">{s.title}</span>
                <span className="mt-1 block leading-relaxed text-ink-2">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section id="sample" className="scroll-mt-6 border-y rule bg-paper-2/60">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-3xl font-medium">Click the sample</h2>
            <p className="font-hand text-xl text-muted">made-up data, real behaviour</p>
          </div>
          <div className="mt-8"><ProductDemo slug={p.slug} /></div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_320px]">
        <div>
          <h2 className="font-display text-3xl font-medium">What you get</h2>
          <ul className="mt-6 space-y-2.5 text-[17px]">
            {p.features.map((f) => (
              <li key={f} className="flex gap-3"><span className="text-marker" aria-hidden>—</span>{f}</li>
            ))}
          </ul>
          <p className="mt-8 leading-relaxed text-ink-2"><b>Who it&apos;s for:</b> {p.audience}</p>
          <p className="mt-2 leading-relaxed text-ink-2"><b>Why I think it&apos;s worth building:</b> {p.proof}</p>
        </div>
        <div className="self-start border-2 border-ink bg-card p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Price</p>
          <p className="mt-2 font-display text-3xl font-medium">{p.price}</p>
          {p.compare && <p className="mt-2 text-sm text-muted">For comparison: {p.compare}.</p>}
          <ul className="mt-5 space-y-1.5 text-[15px]">
            {live && free ? (
              <li>Free to install and use.</li>
            ) : live && freePlan ? (
              <>
                <li>Free plan, no card, no time limit.</li>
                <li>Sign in with Google and start.</li>
                <li>Need more? Message me. Switched on the same day.</li>
              </>
            ) : live ? (
              <>
                <li>{site.trialDays} days free, no card.</li>
                <li>{p.signIn ?? "Sign in with Google and start."}</li>
                <li>To keep it, message me. Switched on the same day.</li>
              </>
            ) : (
              <>
                <li>{site.trialDays} days free, no card.</li>
                <li>Early users keep this price.</li>
                <li>Switched on the day you pay.</li>
              </>
            )}
          </ul>
          <a href={live && p.liveUrl ? p.liveUrl : "#access"} className="mt-6 block bg-ink py-3 text-center font-semibold text-paper transition hover:bg-marker">
            {live ? liveCta : "Ask for early access"}
          </a>
        </div>
      </section>

      <section id="access" className="scroll-mt-6 mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-10 border-t-2 border-ink pt-10 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="font-display text-3xl font-medium">{live ? "Questions?" : `Want ${p.name} early?`}</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {live ? "Write to me and I'll help you set it up." : `Leave your details. When it's ready you get ${site.trialDays} days free first, then you decide.`}
            </p>
            <p className="mt-4 font-hand text-xl text-marker">I reply within a day</p>
          </div>
          <AccessForm defaultProduct={p.slug} />
        </div>
      </section>
    </>
  );
}
