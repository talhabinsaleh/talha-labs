import type { Metadata } from "next";
import { IdeaForm } from "@/components/IdeaForm";

export const metadata: Metadata = {
  title: "Build your idea with me",
  description: "Have an idea for a tool? Bring the problem and the people who need it, and we build it together: as partners, a custom build or white-label.",
};

const models = [
  {
    t: "Partner",
    b: "You know the problem and the people who have it. I design and build the tool, host it and keep it running. We agree on a revenue share before I write a line of code.",
    who: "Agencies, consultants, community owners",
  },
  {
    t: "Custom build",
    b: "You need a tool for your own business. I build it for a fixed price, you own it. Small tools take one to three weeks.",
    who: "Shops, startups, teams with a clear need",
  },
  {
    t: "White-label",
    b: "Use one of my tools under your name and colours, for your own clients. A monthly fee per brand, setup done by me.",
    who: "Agencies who want their own software",
  },
];

const steps = [
  ["You send the idea", "A few sentences is enough. What hurts, who it hurts, how you'd use the tool."],
  ["I reply honestly", "Within two days: is it worth building, how big is it, what would it cost or how we'd share it."],
  ["We agree in writing", "Scope, price or revenue share, who owns what. Short and clear."],
  ["I build, you test", "You get a working version early and we shape it together. Then it goes live."],
];

export default function BuildWithMe() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-14">
        <p className="font-hand text-2xl text-marker">build with me</p>
        <h1 className="mt-2 max-w-3xl font-display text-5xl font-medium leading-[1.08] tracking-tight md:text-6xl">
          Have an idea for a tool? <span className="hi">Let&apos;s build it together.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-2">
          Most of my tools started as a problem someone told me about. If you see the same pain every week in your work or with your clients, that&apos;s often a tool
          waiting to exist. You bring the idea, I bring the building.
        </p>
      </section>

      <section className="border-y rule bg-card">
        <div className="mx-auto grid max-w-6xl gap-0 px-5 py-14 md:grid-cols-3 md:gap-8">
          {models.map((m) => (
            <div key={m.t} className="border-b rule py-6 md:border-0 md:py-0">
              <p className="font-display text-2xl font-medium">{m.t}</p>
              <p className="mt-3 leading-relaxed text-ink-2">{m.b}</p>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">Good for: {m.who}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="font-display text-3xl font-medium">How it goes</h2>
          <ol className="mt-6 space-y-5">
            {steps.map(([t, b], i) => (
              <li key={t} className="grid grid-cols-[36px_1fr] gap-3">
                <span className="font-display text-3xl italic text-marker">{i + 1}</span>
                <span><span className="block font-semibold">{t}</span><span className="mt-1 block leading-relaxed text-ink-2">{b}</span></span>
              </li>
            ))}
          </ol>
          <p className="mt-8 font-hand text-xl text-marker">your idea stays yours — I never build it for someone else</p>
        </div>
        <div className="border-2 border-ink bg-card p-6 md:p-8">
          <h2 className="font-display text-2xl font-medium">Tell me your idea</h2>
          <p className="mt-1 text-sm text-muted">Comes straight to my inbox.</p>
          <div className="mt-6"><IdeaForm /></div>
        </div>
      </section>
    </>
  );
}
