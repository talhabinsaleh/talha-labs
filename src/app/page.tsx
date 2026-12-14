import Link from "next/link";
import Image from "next/image";
import { products, site, statusLabel } from "@/data/products";
import { VideoPlayer } from "@/components/VideoPlayer";

export default function Home() {
  const featured = products.find((p) => p.slug === "droplens")!;
  return (
    <>
      {/* hello */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-12 md:grid-cols-[1fr_260px] md:pt-16">
        <div className="fade-up">
          <p className="font-hand text-2xl text-marker">hello, I&apos;m Talha —</p>
          <h1 className="mt-3 font-display text-[2.6rem] font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
            I build small tools that win back customers from <span className="hi">Google</span>, <span className="hi">AI search</span> and{" "}
            <span className="hi">abandoned carts</span>.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-2">
            Each tool does one job, costs about $5 a month, and you can watch it, click a sample and use it free for {site.trialDays} days before paying anything. If you get
            stuck, you message me, not a ticket queue.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/tools" className="bg-ink px-5 py-3 font-semibold text-paper transition hover:bg-marker">See the tools</Link>
            <Link href="/build-with-me" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">
              or turn your idea into a tool
            </Link>
          </div>
        </div>
        <figure className="fade-up taped mx-auto w-[220px] rotate-[2deg] self-start bg-card p-2.5 pb-3 shadow-[0_8px_24px_rgba(28,26,22,0.12)] md:mt-6 md:w-full">
          <Image src="/talha.jpg" alt="Talha, who builds these tools" width={639} height={800} className="h-auto w-full" priority />
          <figcaption className="mt-2 text-center font-hand text-xl text-ink-2">that&apos;s me, the whole team</figcaption>
        </figure>
      </section>

      {/* newest */}
      <section className="border-y rule bg-paper-2/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[1.25fr_1fr]">
          <div className="taped bg-card p-2 shadow-[0_10px_30px_rgba(28,26,22,0.14)] md:-rotate-[0.6deg]">
            <VideoPlayer src={featured.video} poster={featured.poster} title={featured.name} color={featured.color} />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Newest tool · {statusLabel[featured.status]}</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-snug">{featured.name}: why did traffic drop when rankings didn&apos;t?</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{featured.problem}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href={`/products/${featured.slug}`} className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Read about it</Link>
              {featured.liveUrl && (
                <a href={featured.liveUrl} className="font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-marker">Start free ↗</a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* tools at a glance */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-4xl font-medium">The tools</h2>
          <Link href="/tools" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Compare all →</Link>
        </div>
        <div className="mt-8 grid border-l-2 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="group border-b-2 border-r-2 border-ink bg-card p-6 transition hover:bg-paper">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                  <span className="font-display text-2xl font-medium group-hover:text-marker">{p.name}</span>
                </span>
                <span className={`font-mono text-[10px] uppercase tracking-wider ${p.status === "live" ? "text-[#2f7d4f]" : p.status === "building" ? "text-marker" : "text-muted"}`}>
                  {statusLabel[p.status]}
                </span>
              </div>
              <p className="mt-3 min-h-[3rem] leading-relaxed text-ink-2">{p.tagline}</p>
              <p className="mt-4 font-mono text-sm">{p.price}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* build with me teaser */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid items-center gap-8 bg-ink p-8 text-paper md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <p className="font-hand text-2xl text-hi">got an idea for a tool?</p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-medium leading-snug md:text-4xl">Bring the idea and the people who need it. I&apos;ll build it with you.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-paper/75">
              Agencies, consultants and founders send me problems they see every day. We agree on how to share it, I build the tool, and you get it first.
            </p>
          </div>
          <Link href="/build-with-me" className="justify-self-start bg-paper px-6 py-3 font-semibold text-ink transition hover:bg-hi">Tell me your idea</Link>
        </div>
      </section>

      {/* buying, short */}
      <section className="border-t rule bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="font-display text-3xl font-medium">How buying works</h2>
            <p className="mt-3 font-hand text-xl text-marker">no card form, no surprise charges</p>
          </div>
          <div>
            <ol className="grid gap-6 md:grid-cols-3">
              <li><p className="font-display text-3xl italic text-marker">1</p><p className="mt-1 font-semibold">Watch and click the sample</p><p className="mt-1 text-ink-2">Every tool page has both.</p></li>
              <li><p className="font-display text-3xl italic text-marker">2</p><p className="mt-1 font-semibold">{site.trialDays} days free</p><p className="mt-1 text-ink-2">Sign in and use it on your own data.</p></li>
              <li><p className="font-display text-3xl italic text-marker">3</p><p className="mt-1 font-semibold">Message me to keep it</p><p className="mt-1 text-ink-2">Switched on the same day you pay.</p></li>
            </ol>
            <Link href="/pricing" className="mt-6 inline-block font-semibold underline decoration-marker decoration-2 underline-offset-4">All prices and questions →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
