import type { Metadata } from "next";
import Link from "next/link";
import { products, site } from "@/data/products";

export const metadata: Metadata = { title: "Privacy", description: "What Talha Labs collects through this website's forms, why, and how to have it deleted." };

export default function PrivacyPage() {
  const tools = products.filter((p) => p.liveUrl);
  return (
    <section className="mx-auto max-w-3xl px-5 py-14">
      <p className="font-hand text-2xl text-marker">the short version</p>
      <h1 className="mt-2 font-display text-5xl font-medium leading-tight tracking-tight">Privacy</h1>
      <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted">Last updated 15 December 2026</p>
      <div className="mt-8 space-y-6 text-[17px] leading-relaxed text-ink-2">
        <p>This website has no ads, no analytics and no tracking cookies. The only personal data it collects is what you type into a form.</p>
        <h2 className="pt-2 font-display text-2xl font-medium text-ink">What the forms collect</h2>
        <p>
          The access form and the &ldquo;build your idea with me&rdquo; form ask for your name and email, and optionally your WhatsApp number, company and a message.
          I use this only to reply to you, set up the tool you asked for, or talk about your idea. I never sell it or add you to a mailing list.
        </p>
        <h2 className="pt-2 font-display text-2xl font-medium text-ink">Where it is stored</h2>
        <p>
          Your message is saved in a database on Cloudflare, which hosts this site, and a copy is emailed to me through FormSubmit, a form-to-email service. Both
          process it only to deliver it to me.
        </p>
        <h2 className="pt-2 font-display text-2xl font-medium text-ink">The tools</h2>
        <p>
          Each tool has its own privacy page that explains what it reads and keeps:{" "}
          {tools.map((p, i) => (
            <span key={p.slug}>
              <a href={`${p.liveUrl}/privacy`} className="font-semibold underline decoration-marker decoration-2 underline-offset-4">{p.name}</a>
              {i < tools.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
        <h2 className="pt-2 font-display text-2xl font-medium text-ink">Deleting your data</h2>
        <p>
          Write to <a href={`mailto:${site.email}`} className="font-semibold underline decoration-marker decoration-2 underline-offset-4">{site.email}</a> and I
          will delete your messages within a few days. You can also ask what I hold about you.
        </p>
        <p>
          Questions? <Link href="/contact" className="font-semibold underline decoration-marker decoration-2 underline-offset-4">Write to me</Link>.
        </p>
      </div>
    </section>
  );
}
