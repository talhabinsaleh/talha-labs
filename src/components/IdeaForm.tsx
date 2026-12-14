"use client";

import { useState } from "react";
import { site } from "@/data/products";

const ways = [
  { id: "partner", label: "Partner", hint: "You bring customers, I build. We share the revenue." },
  { id: "custom", label: "Custom build", hint: "You pay for the tool, it's yours." },
  { id: "white-label", label: "White-label", hint: "One of my tools with your brand." },
  { id: "unsure", label: "Not sure yet", hint: "Let's talk it through." },
];

export function IdeaForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [way, setWay] = useState("partner");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (f.website) return setState("done"); // bot
    setState("sending");
    setError("");
    const wayLabel = ways.find((w) => w.id === way)?.label ?? way;
    const message = `IDEA: ${f.idea}\n\nWHO NEEDS IT: ${f.audience || "-"}\nHOW TO WORK: ${wayLabel}\nBUDGET / TIMING: ${f.budget || "-"}`;
    const body = { name: f.name, email: f.email, product: "idea", whatsapp: f.whatsapp, company: f.company, message };
    try {
      const [res] = await Promise.all([
        fetch("/api/access", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
        fetch(`https://formsubmit.co/ajax/${site.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `New tool idea from ${f.name} (${wayLabel})`,
            _template: "table",
            _captcha: "false",
            _replyto: f.email,
            Name: f.name,
            Email: f.email,
            WhatsApp: f.whatsapp || "-",
            "Company / website": f.company || "-",
            Idea: f.idea,
            "Who needs it": f.audience || "-",
            "How to work": wayLabel,
            "Budget / timing": f.budget || "-",
          }),
        }).catch(() => null),
      ]);
      if (res.ok) return setState("done");
      const j = await res.json().catch(() => ({}));
      setError(j.error || "Something went wrong.");
      setState("error");
    } catch {
      setError("Couldn't send. Please message me on WhatsApp instead.");
      setState("error");
    }
  }

  if (state === "done")
    return (
      <div className="border-l-4 border-[#2f7d4f] bg-card p-6">
        <p className="font-display text-2xl font-medium">Thank you, I&apos;ve got your idea.</p>
        <p className="mt-2 text-ink-2">I read every one myself and reply within two days with honest thoughts: whether it&apos;s worth building, and how we could do it.</p>
      </div>
    );

  const input = "w-full border-0 border-b-2 border-line bg-transparent px-0 py-2.5 text-[16px] outline-none transition placeholder:text-muted/60 focus:border-ink";
  return (
    <form onSubmit={submit} className="grid gap-5">
      <label className="grid gap-1 text-sm font-medium">
        Your idea in a few sentences
        <textarea name="idea" required rows={4} className={input} placeholder="What problem does it solve? What would the tool do?" />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Who needs it? <span className="font-normal text-muted">(optional)</span>
        <input name="audience" className={input} placeholder="e.g. Shopify stores in Brazil, real-estate agents, my 40 agency clients" />
      </label>
      <fieldset>
        <legend className="text-sm font-medium">How would you like to work together?</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {ways.map((w) => (
            <label key={w.id} className={`cursor-pointer border-2 p-3 transition ${way === w.id ? "border-ink bg-card" : "border-line hover:border-ink"}`}>
              <input type="radio" name="way" value={w.id} checked={way === w.id} onChange={() => setWay(w.id)} className="sr-only" />
              <span className="block font-semibold">{w.label}</span>
              <span className="block text-sm text-muted">{w.hint}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">Name<input name="name" required className={input} placeholder="Your name" /></label>
        <label className="grid gap-1 text-sm font-medium">Email<input name="email" type="email" required className={input} placeholder="you@company.com" /></label>
        <label className="grid gap-1 text-sm font-medium">WhatsApp <span className="font-normal text-muted">(optional)</span><input name="whatsapp" className={input} placeholder="+1 555 000 0000" /></label>
        <label className="grid gap-1 text-sm font-medium">Company or website <span className="font-normal text-muted">(optional)</span><input name="company" className={input} placeholder="acme.com" /></label>
      </div>
      <label className="grid gap-1 text-sm font-medium">
        Budget or timing <span className="font-normal text-muted">(optional)</span>
        <input name="budget" className={input} placeholder="e.g. no budget, partner only · or $500, need it in a month" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state === "error" && <p className="border-l-4 border-marker bg-card px-4 py-3 text-sm">{error}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button disabled={state === "sending"} className="bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-marker disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send my idea"}
        </button>
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi Talha, I have an idea for a tool:")}`} className="font-semibold underline decoration-marker decoration-2 underline-offset-4">
          or explain it on WhatsApp
        </a>
      </div>
    </form>
  );
}
