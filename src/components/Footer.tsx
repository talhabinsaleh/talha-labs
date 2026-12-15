import Link from "next/link";
import { products, site } from "@/data/products";

export function Footer() {
  return (
    <footer className="mt-10 border-t rule">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 text-[15px] md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold">Talha <span className="italic text-marker">Labs</span></p>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">
            One developer in Bangladesh building small tools that do one job well. If something breaks, you&apos;ll be talking to the person who wrote it.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Tools</p>
          <ul className="mt-3 space-y-1.5">
            {products.map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`} className="hover:text-marker">{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Reach me</p>
          <ul className="mt-3 space-y-1.5">
            <li><a href={`https://wa.me/${site.whatsapp}`} className="hover:text-marker">WhatsApp {site.whatsappLabel}</a></li>
            <li><a href={`mailto:${site.email}`} className="break-all hover:text-marker">{site.email}</a></li>
            <li><Link href="/contact" className="hover:text-marker">Request access</Link></li>
            <li><Link href="/build-with-me" className="hover:text-marker">Build your idea with me</Link></li>
            <li><Link href="/pricing" className="hover:text-marker">Pricing</Link></li>
            <li><Link href="/about" className="hover:text-marker">About</Link></li>
            <li><Link href="/privacy" className="hover:text-marker">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <p className="pb-8 text-center font-mono text-xs text-muted">© 2026 {site.name} · made by hand, one tool at a time</p>
    </footer>
  );
}
