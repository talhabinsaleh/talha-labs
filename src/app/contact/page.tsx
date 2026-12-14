import type { Metadata } from "next";
import { AccessForm } from "@/components/AccessForm";
import { site } from "@/data/products";

export const metadata: Metadata = { title: "Request access", description: "Request a free trial or early access to a Talha Labs product." };

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.3fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-muted">Get access</p>
        <h1 className="mt-2 font-display text-5xl font-extrabold leading-tight">Tell me which tool you want.</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Live products start with a {site.trialDays}-day free trial. For products in development you get early access first. When you&apos;re ready to buy, I&apos;ll send a payment link and activate your account the same day.
        </p>
        <div className="mt-8 space-y-3 text-sm">
          <a href={`https://wa.me/${site.whatsapp}`} className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 transition hover:border-ink">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25d366] font-bold text-white">W</span>
            <span><b>WhatsApp</b><br /><span className="text-muted">{site.whatsappLabel}</span></span>
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-xl border border-line bg-white p-4 transition hover:border-ink">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-bold text-white">@</span>
            <span><b>Email</b><br /><span className="text-muted">{site.email}</span></span>
          </a>
        </div>
      </div>
      <div className="rounded-3xl border border-line bg-white p-8 shadow-sm">
        <AccessForm />
      </div>
    </section>
  );
}
