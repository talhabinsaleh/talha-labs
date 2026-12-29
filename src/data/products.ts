export type Status = "live" | "building" | "next";

export type Product = {
  slug: string;
  name: string;
  status: Status;
  color: string; // accent colour for this product
  tagline: string; // one line, shown on cards
  problem: string; // the pain, short
  story: { title: string; body: string };
  steps: { title: string; body: string }[];
  features: string[];
  audience: string;
  price: string;
  compare?: string; // cheapest competitor, for the price card
  proof: string; // market proof, honest
  liveUrl?: string;
  signIn?: string; // how to start, when it is not "Sign in with Google"
  demoUrl?: string; // working app demo, for products still in development
  video: string; // path under /public
  poster: string;
};

export const site = {
  name: "Talha Labs",
  tagline: "Small, sharp SaaS tools for SEO teams, founders, online stores and local businesses.",
  email: "talhabinsalehasif32@gmail.com",
  whatsapp: "8801700547094",
  whatsappLabel: "+880 1700-547094",
  url: "https://talha-labs.pages.dev",
  trialDays: 7,
};

export const statusLabel: Record<Status, string> = {
  live: "Live",
  building: "Building now",
  next: "Up next",
};

export const products: Product[] = [
  {
    slug: "fanout-radar",
    name: "Fanout Radar",
    status: "live",
    color: "#8b5cf6",
    tagline: "See the exact searches ChatGPT and Gemini run before they answer.",
    problem:
      "When ChatGPT answers a buyer, it quietly runs its own Google-style searches first. If you don't know those searches, you can't write the pages that get cited.",
    story: {
      title: "Why people use it",
      body: "An SEO team was writing content from keyword tools, but ChatGPT kept citing competitors. With Fanout Radar they ran their buyers' real questions, saw the hidden searches ChatGPT made (\"best CRM for small agency 2026\", \"CRM pricing comparison\"), and wrote pages for exactly those searches.",
    },
    steps: [
      { title: "Install the extension", body: "Add it to Chrome and open ChatGPT or Gemini as usual." },
      { title: "Ask or run a batch", body: "Type one question or load a list of prompts from a Google Sheet." },
      { title: "Capture the fan-out", body: "Every hidden search query and cited source is recorded per prompt." },
      { title: "Export", body: "Download an Excel report or send rows to a Google Sheet." },
    ],
    features: [
      "Captures ChatGPT web-search queries and sources",
      "Gemini sources and citations",
      "Batch mode from any Google Sheet",
      "Target-country research",
      "Excel and Google Sheets export",
    ],
    audience: "SEO specialists, content teams and agencies",
    price: "$5 / month",
    proof: "Built for a real SEO agency workflow and used on client topical maps.",
    liveUrl: "https://fanout-radar-talha.vercel.app",
    video: "/videos/fanout-radar.mp4",
    poster: "/videos/fanout-radar.jpg",
  },
  {
    slug: "droplens",
    name: "DropLens",
    status: "live",
    liveUrl: "https://droplens-7n1.pages.dev",
    demoUrl: "https://droplens-7n1.pages.dev/app?demo=1",
    color: "#3b82f6",
    tagline: "Find the keywords Google's AI Overviews took, and prove it to clients.",
    problem:
      "Traffic drops while rankings look fine. Clients blame the agency, and the agency has no proof that Google's AI answers took the clicks.",
    story: {
      title: "Why clients need it",
      body: "An agency's dental client lost 30% of clicks in a month and threatened to leave. DropLens showed that rankings and impressions held, but clicks fell on 41 \"why does my tooth hurt\" questions, the exact pattern of AI Overviews. The agency sent the branded report and kept the client.",
    },
    steps: [
      { title: "Sign in with Google", body: "Read-only access to Search Console. DropLens can't change anything." },
      { title: "Pick a site and a period", body: "Last 7, 28 or 90 days, compared with the period before, by query or by page." },
      { title: "See every drop, sorted", body: "AI Overview pattern, ranking drop or less demand, with the clicks each one cost." },
      { title: "Send the client report", body: "One printable page with your agency name and logo, plus a CSV of everything." },
    ],
    features: [
      "AI Overview drop pattern finder",
      "Estimated clicks lost per query",
      "Query and page views",
      "7, 28 or 90-day comparisons",
      "Branded client report (print to PDF)",
      "CSV export",
    ],
    audience: "SEO agencies, freelancers and in-house SEO teams",
    price: "$5 / month",
    compare: "SEO STACK starts at about $19.99 / month",
    proof: "SEO STACK earns about $22K a month just storing Search Console data. DropLens adds the answer every client asks for.",
    video: "/videos/droplens.mp4",
    poster: "/videos/droplens.jpg",
  },
  {
    slug: "cartping",
    name: "CartPing",
    status: "live",
    liveUrl: "https://cartping.pages.dev",
    demoUrl: "https://cartping.pages.dev/app?demo=1",
    color: "#22c55e",
    tagline: "Win back abandoned carts on WhatsApp, in the shopper's own language.",
    problem:
      "Most shoppers leave items in the cart. Reminder emails go unread, but in many countries everyone reads WhatsApp.",
    story: {
      title: "Why stores need it",
      body: "A clothing store in Brazil gets 200 carts a day and only 60 orders. Emails to the other 140 are barely opened. A short WhatsApp message with the cart link, in Portuguese, brings a share of those sales back the same day.",
    },
    steps: [
      { title: "Connect your shop", body: "Shopify: paste three webhook links. WooCommerce or any shop: add one line of script. Sign in with Google, no app store." },
      { title: "Cart left behind", body: "Once a shopper types their phone at checkout and leaves, CartPing keeps the cart. 45 minutes later (you choose) it's due." },
      { title: "Send the message", body: "One tap opens WhatsApp with the message ready, or your WhatsApp Business API number sends it automatically." },
      { title: "See money recovered", body: "Orders after a reminder are marked recovered, with the amount. Optional second nudge with a discount code." },
    ],
    features: [
      "Shopify webhooks, WooCommerce or any shop with one script",
      "One-tap sending from your own WhatsApp, free, no setup",
      "Automatic sending through your WhatsApp Business API number",
      "Messages in 10 languages, picked per shopper",
      "Optional second nudge with your discount code",
      "Recovered revenue dashboard",
    ],
    audience: "Online stores where customers live on WhatsApp",
    price: "Free for 25 carts, then $5 / month",
    proof: "CartBoss made about $69K in 30 days with the same pay-per-result model over SMS.",
    video: "/videos/cartping.mp4",
    poster: "/videos/cartping.jpg",
  },
  {
    slug: "autorank",
    name: "AutoRank",
    status: "live",
    liveUrl: "https://autorank-537.pages.dev",
    demoUrl: "https://autorank-537.pages.dev/app?demo=1",
    color: "#f97316",
    tagline: "An SEO content calendar built from your real Search Console data.",
    problem:
      "Small companies know they need SEO, but agencies cost $1,000+ a month and nobody on the team has time to write every week.",
    story: {
      title: "Why clients need it",
      body: "A small SaaS company has 30 keywords sitting on page two. AutoRank finds them in Search Console, plans a month of articles, writes drafts for approval, publishes them to WordPress, and four weeks later flags the ones that still did not move.",
    },
    steps: [
      { title: "Connect Search Console", body: "Sign in with Google (read-only), add your free Gemini key and connect WordPress." },
      { title: "Find the near wins", body: "Searches where you already show on positions 4–30, grouped into topics and sorted by clicks you could win." },
      { title: "Write and approve", body: "Drafts appear in a calendar, linked to your own pages. Nothing goes live until you approve." },
      { title: "Publish and re-check", body: "Sent to WordPress as a draft or live. After four weeks, articles that didn't move are flagged." },
    ],
    features: [
      "Content calendar from your real Search Console data",
      "New articles, or improvements for pages that almost rank",
      "Written with your own free Gemini key (stays in your browser)",
      "Links to your own related pages added automatically",
      "Human approval, then WordPress publishing (Webflow next)",
      "4-week re-check flags articles that didn't move",
    ],
    audience: "Startups, SaaS founders and small online businesses",
    price: "$10 / month",
    compare: "RankAI starts at about $49–199 / month",
    proof: "RankAI earns about $56K a month selling SEO as a self-running service.",
    video: "/videos/autorank.mp4",
    poster: "/videos/autorank.jpg",
  },
  {
    slug: "pageforge",
    name: "PageForge",
    status: "live",
    liveUrl: "https://pageforge-atx.pages.dev",
    demoUrl: "https://pageforge-atx.pages.dev/app?demo=1",
    color: "#ec4899",
    tagline: "Blog posts and hundreds of programmatic SEO pages from one template.",
    problem:
      "Founders want to show up for hundreds of searches like \"X alternatives\" or \"service in city\", but writing 200 pages by hand is impossible.",
    story: {
      title: "Why founders need it",
      body: "An invoicing app wants to appear for \"[competitor] alternative\" for 200 competitors. With one template and a table of competitors, PageForge builds a comparison page for each one, from the app's own facts, and publishes them to WordPress after approval.",
    },
    steps: [
      { title: "Pick a template", body: "\"[tool] alternatives\", \"[service] in [city]\", \"A vs B\", blog posts, or your own." },
      { title: "Paste a data table", body: "Straight from Google Sheets. Each row becomes a page with your real facts, not filler." },
      { title: "Build and approve", body: "Fill your HTML template, or let Gemini write each page from that row's facts with your own free key." },
      { title: "Publish and track", body: "To WordPress with related-page links, then clicks and position per page from Search Console." },
    ],
    features: [
      "Programmatic pages from a template and a table",
      "Template-only mode, no AI needed",
      "AI mode uses only your facts, with your own free Gemini key",
      "WordPress publishing with related-page links (Webflow and Framer next; CSV export for any CMS)",
      "Search Console clicks and position per page",
    ],
    audience: "Founders, indie hackers and small SaaS teams",
    price: "$5 / month",
    compare: "SEOBOT starts at about $49 / month",
    proof: "SEOBOT earns about $28K a month and grows around 13% a month.",
    video: "/videos/pageforge.mp4",
    poster: "/videos/pageforge.jpg",
  },
  {
    slug: "paytrail",
    name: "PayTrail",
    status: "live",
    liveUrl: "https://paytrail-3xi.pages.dev",
    demoUrl: "https://paytrail-3xi.pages.dev/app?demo=1",
    color: "#14b8a6",
    tagline: "See which channel brings paying customers, not just visitors.",
    problem:
      "Analytics shows where visitors come from. It doesn't show which channel actually brings the money.",
    story: {
      title: "Why founders need it",
      body: "A founder posts on X, writes on Reddit and gets mentioned by ChatGPT. X sends the most visitors, so that's where the time goes. PayTrail matches each payment to the buyer's first visit and shows which channel's visitors actually pay.",
    },
    steps: [
      { title: "Add one script", body: "One line on your site. No cookies, no fingerprinting." },
      { title: "Connect payments", body: "Stripe or Shopify send each payment by webhook. No API keys needed." },
      { title: "Match money to visits", body: "Each payment is linked to the visit that brought the buyer." },
      { title: "Revenue by channel", body: "Revenue, conversion and money per visitor for every channel, landing page and campaign." },
    ],
    features: [
      "Cookie-free tracking script",
      "Stripe (Payment Links, Checkout, renewals) and Shopify",
      "AI answers counted: ChatGPT, Perplexity, Gemini, Claude",
      "Revenue by channel, campaign and landing page",
      "Link maker for Instagram, WhatsApp and other apps",
      "Free up to 5,000 page views a month",
    ],
    audience: "Founders and small online stores",
    price: "Free, then $5 / month",
    proof: "DataFast earns about $26K a month from revenue-first analytics.",
    video: "/videos/paytrail.mp4",
    poster: "/videos/paytrail.jpg",
  },
  {
    slug: "newdoor",
    name: "NewDoor",
    status: "live",
    liveUrl: "https://newdoor-cp8.pages.dev",
    signIn: "Add your shop's name and email and start.",
    color: "#d9432a",
    tagline: "For sign shops: see which businesses just got a license, with their sign already drawn.",
    problem:
      "A new shop often needs a sign, but the sign maker finds out only after someone else has put one up. The city publishes new licenses, and nobody has time to read them.",
    story: {
      title: "Why sign shops need it",
      body: "Say a bakery gets its license on Monday. NewDoor puts it on your list, draws a sample storefront with the bakery's name on the sign, and prepares a letter. You print both and mail them, or walk in with the picture in your hand.",
    },
    steps: [
      { title: "See who just opened", body: "New Chicago business licenses from the city's public records. Home businesses, offices and big chains are left out." },
      { title: "Look at their sign", body: "Each shop's name is drawn on an example storefront. Change the words, the color or the sign type." },
      { title: "Print the letter", body: "A short letter is ready with your shop's details. Edit it, then print it with the picture." },
      { title: "Keep track", body: "Mark who you contacted, who said yes and who to skip. Your notes stay with each shop." },
    ],
    features: [
      "Newly licensed Chicago shops from the last 45 days",
      "A sample sign picture for every shop",
      "Glowing letters, neon or light box, by day or night",
      "A letter ready to edit and print",
      "Status and notes for each shop",
      "Works on a phone",
    ],
    audience: "Sign shops in and around Chicago (more cities later)",
    price: "$99 / month",
    proof: "The city's list had about 200 newly licensed shops that fit in December 2026. It's a brand new tool, so I can't promise results yet. That's what the free week is for.",
    video: "/videos/newdoor.mp4",
    poster: "/videos/newdoor.jpg",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
