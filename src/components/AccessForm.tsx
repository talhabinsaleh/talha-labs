"use client";

import { useState } from "react";
import { products, site } from "@/data/products";

// Every request is also emailed to me through FormSubmit (free, no account; activated once from my inbox).
async function emailMe(data: Record<string, FormDataEntryValue>): Promise<boolean> {
  if (data.website) return false; // honeypot filled = bot
  const product = products.find((p) => p.slug === data.product)?.name ?? "Not sure yet";
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `New access request: ${product} from ${data.name}`,
        _template: "table",
        _captcha: "false",
        _replyto: data.email,
        Name: data.name,
        Email: data.email,
        Product: product,
        WhatsApp: data.whatsapp || "-",
        "Company / website": data.company || "-",
        Message: data.message || "-",
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

type State = "idle" | "sending" | "done" | "offline" | "error";

export function AccessForm({ defaultProduct = "general" }: { defaultProduct?: string }) {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [product, setProduct] = useState(defaultProduct);

  const productName = products.find((p) => p.slug === product)?.name ?? "your tools";
  const waText = encodeURIComponent(`Hi, I'd like access to ${productName}.`);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        await emailMe(data); // copy to Talha's inbox; never blocks the visitor
        return setState("done");
      }
      if (res.status === 503) return setState((await emailMe(data)) ? "done" : "offline");
      setError(json.error || "Something went wrong.");
      setState("error");
    } catch {
      setState("offline");
    }
  }

  if (state === "done") {
    return (
      <div className="border-l-4 border-[#2f7d4f] bg-card p-6">
        <p className="font-display text-2xl font-medium">Got it, thank you.</p>
        <p className="mt-2 text-sm text-muted">
          Your message is in my inbox. I&apos;ll reply by email within a day. If it&apos;s urgent, WhatsApp is faster.
        </p>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${waText}`}
          className="mt-4 inline-block bg-ink px-4 py-2 text-sm font-semibold text-paper hover:bg-marker"
        >
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  const input =
    "w-full border-0 border-b-2 border-line bg-transparent px-0 py-2.5 text-[16px] outline-none transition placeholder:text-muted/60 focus:border-ink";

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Name
          <input name="name" required className={input} placeholder="Your name" />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" required className={input} placeholder="you@company.com" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Product
          <select name="product" value={product} onChange={(e) => setProduct(e.target.value)} className={input}>
            <option value="general">Not sure yet</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          WhatsApp <span className="font-normal text-muted">(optional)</span>
          <input name="whatsapp" className={input} placeholder="+1 555 000 0000" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-medium">
        Company or website <span className="font-normal text-muted">(optional)</span>
        <input name="company" className={input} placeholder="acme.com" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium">
        What do you want to use it for?
        <textarea name="message" rows={3} className={input} placeholder="A sentence or two is enough." />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {state === "error" && <p className="text-sm text-red-600">{error}</p>}
      {state === "offline" && (
        <p className="border-l-4 border-marker bg-card px-4 py-3 text-sm">
          The form is offline right now. Please message me on{" "}
          <a className="font-semibold underline" href={`https://wa.me/${site.whatsapp}?text=${waText}`}>WhatsApp</a> or{" "}
          <a className="font-semibold underline" href={`mailto:${site.email}?subject=${encodeURIComponent(`Access to ${productName}`)}`}>email</a>.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          disabled={state === "sending"}
          className="bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-marker disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send to Talha"}
        </button>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${waText}`}
          className="font-semibold underline decoration-marker decoration-2 underline-offset-4"
        >
          or chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
