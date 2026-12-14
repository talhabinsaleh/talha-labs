import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/products";
import { log } from "@/data/content";

export const metadata: Metadata = { title: "About", description: "Talha Labs is one developer in Bangladesh building small tools that do one job well." };

export default function About() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[280px_1fr]">
        <figure className="taped mx-auto w-[240px] -rotate-[1.5deg] self-start bg-card p-2.5 pb-3 shadow-[0_8px_24px_rgba(28,26,22,0.12)] md:w-full">
          <Image src="/talha.jpg" alt="Talha" width={639} height={800} className="h-auto w-full" />
          <figcaption className="mt-2 text-center font-hand text-xl text-ink-2">Talha, Bangladesh</figcaption>
        </figure>
        <div>
          <p className="font-hand text-2xl text-marker">about</p>
          <h1 className="mt-2 font-display text-5xl font-medium tracking-tight">One person, small tools, real support.</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-[17px] leading-relaxed text-ink-2">
            <p>
              I&apos;m Talha, a developer and SEO from Bangladesh. I work with agencies on search, and I build web apps. The same problems kept coming up: traffic
              lost to AI answers that nobody could explain, carts left behind by shoppers who never read email, content teams guessing what ChatGPT searches for.
            </p>
            <p>
              Big tools either ignore these problems or charge $50 a month to half-solve them. So Talha Labs is my workshop: small tools that each fix one thing,
              priced so a freelancer or a small shop can say yes without a meeting.
            </p>
            <p>When you write to me, I answer. When something breaks, I&apos;m the one who fixes it.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}`} className="bg-ink px-5 py-3 font-semibold text-paper hover:bg-marker">WhatsApp {site.whatsappLabel}</a>
            <a href={`mailto:${site.email}`} className="border-2 border-ink px-5 py-2.5 font-semibold hover:bg-ink hover:text-paper">Email me</a>
          </div>
        </div>
      </section>

      <section id="log" className="border-t rule bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[280px_1fr]">
          <div>
            <h2 className="font-display text-3xl font-medium">Build log</h2>
            <p className="mt-2 text-muted">What changed lately, in plain words.</p>
          </div>
          <ul className="space-y-5 border-l-2 border-dashed border-line pl-6">
            {log.map((e) => (
              <li key={e.text} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-card" />
                <p className="font-mono text-xs uppercase tracking-wider text-muted">{e.date}</p>
                <p className="mt-1 leading-relaxed">{e.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 text-ink-2">
        Want to work together on something new? <Link href="/build-with-me" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">See how we can build it</Link>.
      </section>
    </>
  );
}
