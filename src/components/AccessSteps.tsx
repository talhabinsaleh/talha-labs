import { site } from "@/data/products";

const steps = [
  { n: "01", title: "Watch the video", body: "Every product has a 30-second animated explainer, so you know in half a minute if it fits." },
  { n: "02", title: "Try the sample", body: "Click through a working demo with sample data. No sign-up needed." },
  { n: "03", title: `${site.trialDays}-day free trial`, body: `Live products: start a ${site.trialDays}-day free trial, no card. Products in development: request early access and get in first.` },
  { n: "04", title: "Buy and keep using it", body: "When the trial ends, contact me on WhatsApp or email, choose a plan, and your account is activated the same day." },
];

export function AccessSteps() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {steps.map((s) => (
        <div key={s.n} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <p className="font-display text-3xl font-bold text-lime">{s.n}</p>
          <p className="mt-3 font-display text-lg font-bold text-white">{s.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{s.body}</p>
        </div>
      ))}
    </div>
  );
}
