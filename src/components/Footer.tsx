import Link from "next/link";
import { products, site } from "@/data/products";

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold text-white">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">{site.tagline}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Products</p>
          <ul className="mt-3 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-white">{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            <li><a href={`https://wa.me/${site.whatsapp}`} className="hover:text-white">WhatsApp {site.whatsappLabel}</a></li>
            <li><Link href="/contact" className="hover:text-white">Request access</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © 2026 {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
