"use client";

import { useState } from "react";
import { products } from "@/data/products";

type Row = { _id: string; name: string; email: string; product: string; whatsapp: string; company: string; message: string; createdAt: string };

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");

  async function load(e?: React.FormEvent) {
    e?.preventDefault();
    setError("");
    const res = await fetch("/api/access", { headers: { "x-admin-key": key } });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return setError(json.error || "Could not load");
    setRows(json.rows);
  }

  const name = (slug: string) => products.find((p) => p.slug === slug)?.name ?? "Not sure yet";

  return (
    <section className="mx-auto max-w-6xl px-5 py-14">
      <h1 className="font-display text-4xl font-bold">Access requests</h1>
      {!rows ? (
        <form onSubmit={load} className="mt-6 flex max-w-md gap-2">
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Admin key" className="flex-1 rounded-xl border border-line bg-white px-4 py-3 text-sm" />
          <button className="rounded-xl bg-ink px-5 text-sm font-semibold text-white">Open</button>
        </form>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-paper text-xs text-muted">
              <tr><th className="p-3">Date</th><th>Name</th><th>Product</th><th>Email</th><th>WhatsApp</th><th>Company</th><th>Message</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id} className="border-t border-line align-top">
                  <td className="p-3 whitespace-nowrap">{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td className="py-3 font-medium">{r.name}</td>
                  <td className="py-3">{name(r.product)}</td>
                  <td className="py-3"><a className="underline" href={`mailto:${r.email}`}>{r.email}</a></td>
                  <td className="py-3">{r.whatsapp && <a className="underline" href={`https://wa.me/${r.whatsapp.replace(/\D/g, "")}`}>{r.whatsapp}</a>}</td>
                  <td className="py-3">{r.company}</td>
                  <td className="py-3 pr-3 text-muted">{r.message}</td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={7} className="p-6 text-center text-muted">No requests yet.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </section>
  );
}
