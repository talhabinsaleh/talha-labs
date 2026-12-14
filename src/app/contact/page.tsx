import type { Metadata } from "next";
import { AccessForm } from "@/components/AccessForm";
import { site } from "@/data/products";

export const metadata: Metadata = { title: "Write to me", description: "Ask for a free trial or early access to a Talha Labs tool." };

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-14 md:grid-cols-[1fr_1.3fr]">
      <div>
        <p className="font-hand text-2xl text-marker">write to me</p>
        <h1 className="mt-2 font-display text-5xl font-medium leading-tight tracking-tight">Which tool do you want?</h1>
        <p className="mt-5 text-[17px] leading-relaxed text-ink-2">
          Live tools start with {site.trialDays} days free. For tools I&apos;m still building, you get in first. When you want to keep one, I send a payment link and
          switch it on the same day.
        </p>
        <p className="mt-4 text-[17px] leading-relaxed text-ink-2">The form comes straight to my inbox. If you&apos;d rather chat:</p>
        <ul className="mt-5 space-y-3 text-[17px]">
          <li>
            <span className="font-mono text-xs uppercase tracking-widest text-muted">WhatsApp</span>
            <br />
            <a href={`https://wa.me/${site.whatsapp}`} className="font-semibold underline decoration-marker decoration-2 underline-offset-4">{site.whatsappLabel}</a>
          </li>
          <li>
            <span className="font-mono text-xs uppercase tracking-widest text-muted">Email</span>
            <br />
            <a href={`mailto:${site.email}`} className="break-all font-semibold underline decoration-marker decoration-2 underline-offset-4">{site.email}</a>
          </li>
        </ul>
      </div>
      <div className="border-2 border-ink bg-card p-6 md:p-8">
        <AccessForm />
      </div>
    </section>
  );
}
