"use client";

import { useState } from "react";
import { products, site } from "@/data/products";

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
      if (res.ok) return setState("done");
      if (res.status === 503) return setState("offline");
      setError(json.error || "Something went wrong.");
      setState("error");
    } catch {
      setState("offline");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6">
        <p className="font-display text-xl font-bold">Request received</p>
        <p className="mt-2 text-sm text-muted">
          Thanks! I&apos;ll reply by email within one working day with your access details. For a faster answer, message me on WhatsApp.
        </p>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${waText}`}
          className="mt-4 inline-block rounded-full bg-[#25d366] px-4 py-2 text-sm font-semibold text-white"
        >
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  const input =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/10";

  return (
    <form onSubmit={submit} className="grid gap-4">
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
        <p className="rounded-xl bg-amber-100 px-4 py-3 text-sm text-amber-900">
          The form is offline right now. Please message me on{" "}
          <a className="font-semibold underline" href={`https://wa.me/${site.whatsapp}?text=${waText}`}>WhatsApp</a> or{" "}
          <a className="font-semibold underline" href={`mailto:${site.email}?subject=${encodeURIComponent(`Access to ${productName}`)}`}>email</a>.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          disabled={state === "sending"}
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink-3 disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Request access"}
        </button>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${waText}`}
          className="rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold transition hover:border-ink"
        >
          Or chat on WhatsApp
        </a>
      </div>
    </form>
  );
}
