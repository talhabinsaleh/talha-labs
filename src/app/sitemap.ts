export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { products, site } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...["tools", "pricing", "build-with-me", "about", "contact", "privacy"].map((p) => ({ url: `${site.url}/${p}` })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}` })),
  ];
}
