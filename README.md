# Talha Labs

Website for Talha Labs products: small SaaS tools for SEO teams, founders and online stores.
Each product page has a 30-second animated explainer, a clickable sample with demo data, pricing and an access form.

## Products
| Product | Status |
|---|---|
| Fanout Radar | Live (Chrome extension, 7 days free, then $5 a month) |
| DropLens | In development |
| CartPing, AutoRank, PageForge, PayTrail | Coming next |

Add or change products in `src/data/products.ts`.

## Access model
Watch the video → try the sample → 7-day free trial (live products) or early access (products in development) → buy a plan via WhatsApp or email; accounts are activated manually.

## Stack
- Next.js 16 (App Router), TypeScript, Tailwind CSS v4
- Static export hosted on Cloudflare Pages (free, commercial use allowed)
- Access requests: Cloudflare Pages Function `functions/api/access.ts` + D1 database; private `/admin` page protected by the `ADMIN_KEY` secret
- Explainer videos made in code with Remotion (`video/`)

## Deploy (Cloudflare Pages)
```
npm run build
npx wrangler pages deploy out --project-name talha-labs
```
One-time: `npx wrangler d1 create talha-labs` (put the id in wrangler.toml), `npx wrangler d1 migrations apply talha-labs --remote`, `npx wrangler pages secret put ADMIN_KEY --project-name talha-labs`.

## Videos
```
cd video && npm install
./render.sh droplens      # renders frames with system Chrome and encodes public/videos/droplens.mp4 + poster
```
Scenes live in `video/src/scenes.tsx`, text and timing in `video/src/config.tsx`. Background music is original, synthesised from scratch by `video/music.py` (numpy), so it is copyright-free; each product gets its own key.
