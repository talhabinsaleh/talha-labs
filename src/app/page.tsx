import Link from "next/link";
import Image from "next/image";
import { products, site, statusLabel } from "@/data/products";
import { VideoPlayer } from "@/components/VideoPlayer";

const log = [
  { date: "15 Dec 2026", text: "DropLens is live. Sign in with Google, pick a site, and the first 7 days are free." },
  { date: "15 Dec 2026", text: "DropLens works end to end: it reads Search Console, sorts every drop into AI Overview, ranking or demand, and prints a client report. You can try it with sample data now." },
  { date: "15 Dec 2026", text: "Made a short video for every tool. The music is my own, generated in code, so nobody's copyright is in it." },
  { date: "9 Dec 2026", text: "Fanout Radar 2.5: it now captures Gemini's sources as well as ChatGPT's hidden searches. Free, and the code is public." },
  { date: "Next", text: "CartPing: WhatsApp reminders for abandoned carts." },
];

const faqs = [
  { q: "Can I use them for free?", a: `Fanout Radar is free. The rest get a ${site.trialDays}-day free trial when they launch, no card. After that it's a small monthly price, and early users keep that price.` },
  { q: "How do I pay?", a: "Message me after your trial. I send a payment link or invoice and switch your account on the same day. No auto-charging card form." },
  { q: "A tool says \"Building now\". Can I get it?", a: "Yes. Ask for early access and you'll be among the first to use it, with a longer trial." },
  { q: "What about my data?", a: "I ask for read-only access wherever I can (Search Console, Stripe, Shopify), and I don't sell or share anything. If you want your data deleted, one message is enough." },
  { q: "Can you make a version for my agency?", a: "Often, yes: your logo and colours on the reports. Tell me what you need on WhatsApp." },
];

export default function Home() {
  const featured = products.find((p) => p.slug === "droplens")!;
  return (
    <>
      {/* hello */}
      <section className="mx-auto grid max-w-5xl gap-12 px-5 pb-16 pt-12 md:grid-cols-[1fr_260px] md:pt-16">
        <div className="fade-up">
          <p className="font-hand text-2xl text-marker">hello, I&apos;m Talha —</p>
          <h1 className="mt-3 font-display text-[2.6rem] font-medium leading-[1.08] tracking-tight md:text-[3.4rem]">
            I build small tools that win back customers from <span className="hi">Google</span>, <span className="hi">AI search</span> and{" "}
            <span className="hi">abandoned carts</span>.
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-[17px] leading-relaxed text-ink-2">
            <p>
              I&apos;m a developer and SEO from Bangladesh. Doing SEO for agencies, I kept hitting the same problems that big tools either ignore or charge
              $50 a month to half-solve. So I build the fixes myself.
            </p>
            <p>
              Each tool does one job, costs a few dollars, and you can see it working before you pay anything. If you get stuck, you message me, not a
              ticket queue.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="#tools" className="bg-ink px-5 py-3 font-semibold text-paper transition hover:bg-marker">See the tools</Link>
            <a href={`https://wa.me/${site.whatsapp}`} className="font-semibold underline decoration-marker decoration-2 underline-offset-4">
              or say hi on WhatsApp
            </a>
          </div>
        </div>

        <figure className="fade-up taped mx-auto w-[220px] rotate-[2deg] bg-card p-2.5 pb-3 shadow-[0_8px_24px_rgba(28,26,22,0.12)] md:mt-6 md:w-full md:self-start">
          <Image src="/talha.jpg" alt="Talha, who builds these tools" width={639} height={800} className="h-auto w-full grayscale-[15%]" priority />
          <figcaption className="mt-2 text-center font-hand text-xl text-ink-2">that&apos;s me, the whole team</figcaption>
        </figure>
      </section>

      {/* the newest thing */}
      <section className="border-y rule bg-paper-2/60">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 md:grid-cols-[1.25fr_1fr]">
          <div className="taped bg-card p-2 shadow-[0_10px_30px_rgba(28,26,22,0.14)] md:-rotate-[0.6deg]">
            <VideoPlayer src={featured.video} poster={featured.poster} title={featured.name} color={featured.color} />
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Newest tool</p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-snug">
              {featured.name}: why did traffic drop when rankings didn&apos;t?
            </h2>
            <p className="mt-4 leading-relaxed text-ink-2">{featured.problem}</p>
            <p className="mt-4 leading-relaxed text-ink-2">
              It&apos;s live: sign in with Google and the first 7 days are free. Or click around the demo with sample data first.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href={`/products/${featured.slug}`} className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Read about it</Link>
              {featured.demoUrl && (
                <a href={featured.demoUrl} target="_blank" rel="noopener" className="font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-marker">
                  Open the live demo ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* tools, as a numbered list */}
      <section id="tools" className="mx-auto max-w-5xl scroll-mt-6 px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-4xl font-medium">The tools</h2>
          <p className="font-hand text-xl text-muted">two live, the rest on my desk ↓</p>
        </div>
        <ol className="mt-8 border-t-2 border-ink">
          {products.map((p, i) => (
            <li key={p.slug} className="border-b rule">
              <Link href={`/products/${p.slug}`} className="group grid gap-x-6 gap-y-1 py-6 md:grid-cols-[56px_1fr_150px_170px] md:items-baseline">
                <span className="font-mono text-sm text-muted">No.{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="font-display text-2xl font-medium group-hover:text-marker">{p.name}</span>
                  <span className="mt-1 block leading-relaxed text-muted">{p.tagline}</span>
                </span>
                <span className={`font-mono text-xs uppercase tracking-wider ${p.status === "live" ? "text-[#2f7d4f]" : p.status === "building" ? "text-marker" : "text-muted"}`}>
                  {statusLabel[p.status]}
                </span>
                <span className="text-[15px] md:text-right">
                  {p.price}
                  <span className="ml-2 inline-block transition group-hover:translate-x-1" aria-hidden>→</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* build log */}
      <section id="log" className="mx-auto max-w-5xl scroll-mt-6 px-5 pb-16">
        <div className="grid gap-8 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="font-display text-3xl font-medium">Build log</h2>
            <p className="mt-2 text-muted">What changed lately, in plain words.</p>
          </div>
          <ul className="space-y-5 border-l-2 border-dashed border-line pl-6">
            {log.map((e) => (
              <li key={e.text} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-paper" />
                <p className="font-mono text-xs uppercase tracking-wider text-muted">{e.date}</p>
                <p className="mt-1 leading-relaxed">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* buying */}
      <section id="buying" className="scroll-mt-6 border-y rule bg-card">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-[260px_1fr]">
          <div>
            <h2 className="font-display text-3xl font-medium">How buying works</h2>
            <p className="mt-3 font-hand text-xl text-marker">no card form, no surprise charges</p>
          </div>
          <ol className="space-y-5 text-[17px] leading-relaxed">
            <li><b>1. Watch the video and click the sample.</b> Every tool page has both, so you know if it fits in under a minute.</li>
            <li><b>2. Try it free for {site.trialDays} days.</b> For tools I&apos;m still building, ask for early access and you&apos;ll get in first.</li>
            <li><b>3. Message me if you want to keep it.</b> WhatsApp or email. I send a payment link and switch your account on the same day.</li>
          </ol>
        </div>
      </section>

      {/* faq */}
      <section className="mx-auto max-w-5xl px-5 py-16">
        <h2 className="font-display text-3xl font-medium">Things people ask me</h2>
        <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q}>
              <p className="font-display text-lg font-semibold">{f.q}</p>
              <p className="mt-2 leading-relaxed text-ink-2">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* sign-off */}
      <section className="mx-auto max-w-5xl px-5 pb-12">
        <div className="border-2 border-ink bg-card p-8 md:p-10">
          <p className="max-w-2xl font-display text-2xl leading-snug md:text-3xl">
            Tell me what you&apos;re working on and which tool caught your eye. I read every message myself.
          </p>
          <p className="mt-3 font-hand text-2xl text-marker">— Talha</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}`} className="bg-ink px-5 py-3 font-semibold text-paper transition hover:bg-marker">WhatsApp {site.whatsappLabel}</a>
            <a href={`mailto:${site.email}`} className="border-2 border-ink px-5 py-2.5 font-semibold transition hover:bg-ink hover:text-paper">Email me</a>
            <Link href="/contact" className="px-2 py-3 font-semibold underline decoration-marker decoration-2 underline-offset-4">or fill in the form</Link>
          </div>
        </div>
      </section>
    </>
  );
}
