import Link from "next/link";
import Image from "next/image";
import { Product } from "@/data/products";
import { StatusBadge } from "./StatusBadge";

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link
      href={`/products/${p.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-video overflow-hidden bg-ink">
        <Image src={p.poster} alt={`${p.name} preview`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3"><StatusBadge status={p.status} dark /></span>
        <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full text-white shadow-lg" style={{ background: p.color }}>
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current"><path d="M8 5v14l11-7z" /></svg>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
          <h3 className="font-display text-xl font-bold">{p.name}</h3>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.tagline}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="font-semibold">{p.price}</span>
          <span className="font-medium transition group-hover:translate-x-0.5" style={{ color: p.color }}>Watch &amp; try →</span>
        </div>
      </div>
    </Link>
  );
}
