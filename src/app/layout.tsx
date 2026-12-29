import type { Metadata } from "next";
import { Caveat, Fraunces, IBM_Plex_Mono, Public_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site } from "@/data/products";

const serif = Fraunces({ variable: "--font-serif", subsets: ["latin"], axes: ["SOFT", "opsz"] });
const body = Public_Sans({ variable: "--font-body", subsets: ["latin"] });
const script = Caveat({ variable: "--font-script", subsets: ["latin"], weight: ["500", "700"] });
const code = IBM_Plex_Mono({ variable: "--font-code", subsets: ["latin"], weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  verification: { google: "T7TCpao5ipxfFmob_AsvB72OXiibOJPiMYzdpvM0FWQ" },
  title: { default: `${site.name}: small tools for SEO people, founders and local shops`, template: `%s · ${site.name}` },
  description: site.tagline,
  openGraph: { title: site.name, description: site.tagline, url: site.url, siteName: site.name, type: "website", images: ["/og.png"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${body.variable} ${script.variable} ${code.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
