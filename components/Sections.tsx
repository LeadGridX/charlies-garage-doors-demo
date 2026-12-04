import Counter from "./Counter";
import Reveal from "./Reveal";

/* ---------- Trust bar ---------- */
const TRUST = ["Licensed & Insured", "5-Star Rated", "Same-Day Service", "Warranty Included"];
export function TrustBar() {
  return (
    <section aria-label="Trust highlights" className="border-y border-white/10 bg-steel">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-6 text-center text-sm font-bold text-white md:grid-cols-4">
        {TRUST.map((t) => (
          <li key={t} className="flex items-center justify-center gap-2">
            <span aria-hidden="true" className="text-amber">✔</span>{t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Stats bar with animated counters (all numbers are demo values) ---------- */
export function Stats() {
  return (
    <section aria-label="Demo statistics" className="bg-amber text-ink">
      <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-10 text-center sm:grid-cols-3">
        <div><dd className="text-4xl font-black"><Counter to={10000} suffix="+" /></dd><dt className="font-semibold">Doors Fixed</dt></div>
        <div><dd className="text-4xl font-black"><Counter to={4.9} decimals={1} /></dd><dt className="font-semibold">Demo Star Rating</dt></div>
        <div><dd className="text-4xl font-black"><Counter to={60} suffix=" min" /></dd><dt className="font-semibold">Demo Avg. Response</dt></div>
      </dl>
    </section>
  );
}

/* ---------- Services grid ---------- */
const SERVICES = [
  ["Repair", "Cables, rollers, panels and sensors, fixed right."],
  ["Installation", "New doors sized and installed in a day."],
  ["Spring Replacement", "Torsion and extension springs swapped safely."],
  ["Opener Repair", "Motors, remotes, keypads and safety eyes."],
  ["Maintenance", "Lubrication, balance checks and tune-ups."],
  ["Commercial", "Rolling steel and dock doors for businesses."],
];
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="services-title">
      <Reveal><h2 id="services-title" className="text-3xl font-black text-white sm:text-4xl">Services</h2></Reveal>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(([name, desc], i) => (
          <Reveal as="li" key={name} delay={i * 0.06}>
            <div className="h-full rounded-2xl border border-white/10 bg-steel p-6 transition-transform duration-200 hover:-translate-y-2 hover:border-amber/60 hover:shadow-2xl hover:shadow-black/50">
              <span aria-hidden="true" className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber font-black text-ink">{i + 1}</span>
              <h3 className="text-xl font-bold text-white">{name}</h3>
              <p className="mt-1 text-slate-300">{desc}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Pricing (demo only) ---------- */
const TIERS = [
  ["Repair Call", "from $99", "Diagnosis plus minor repair."],
  ["Spring Replacement", "from $249", "Springs, tune-up and safety check."],
  ["Full Installation", "from $1,299", "New door, hardware and haul-away."],
];
export function Pricing() {
  return (
    <section id="pricing" className="bg-steel py-20" aria-labelledby="pricing-title">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal><h2 id="pricing-title" className="text-3xl font-black text-white sm:text-4xl">Simple pricing</h2></Reveal>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {TIERS.map(([name, price, desc], i) => (
            <Reveal as="li" key={name} delay={i * 0.08}>
              <div className={`h-full rounded-2xl border p-6 text-center transition-transform duration-200 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50 ${i === 1 ? "border-amber bg-ink" : "border-white/10 bg-ink/60"}`}>
                <h3 className="text-lg font-bold text-white">{name}</h3>
                <p className="my-3 text-3xl font-black text-amber">{price}</p>
                <p className="text-sm text-slate-300">{desc}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm font-semibold text-slate-300">Demo pricing only.</p>
      </div>
    </section>
  );
}

/* ---------- Testimonials (placeholders) ---------- */
const QUOTES = [
  ["“Spring fixed before dinner. Fast and friendly.”", "Demo Customer A"],
  ["“Straight answers and a spotless install.”", "Demo Customer B"],
  ["“Opener works better than the day it was new.”", "Demo Customer C"],
];
export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="quotes-title">
      <Reveal><h2 id="quotes-title" className="text-3xl font-black text-white sm:text-4xl">What neighbors say <span className="text-base font-semibold text-slate-400">(demo quotes)</span></h2></Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {QUOTES.map(([q, who], i) => (
          <Reveal key={who} delay={i * 0.08}>
            <figure className="h-full rounded-2xl border border-white/10 bg-steel p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
              <div aria-label="5 out of 5 stars" role="img" className="text-amber">★★★★★</div>
              <blockquote className="mt-3 text-slate-100">{q}</blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-slate-400">— {who}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
