import Reveal from "./Reveal";
import { BIZ } from "@/lib/business";

/* ---------- Trust bar: only facts stated by the business or its Google listing ---------- */
const TRUST = [
  "Residential & commercial",
  "Same-day & after-hours emergency service",
  "Free estimates",
  `${BIZ.googleRating.stars}★ on Google (${BIZ.googleRating.count} reviews)`,
];
export function TrustBar() {
  return (
    <section aria-label="Why homeowners call Charlie" className="bg-royal">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-5 text-center text-sm font-bold text-white md:grid-cols-4">
        {TRUST.map((t) => (
          <li key={t} className="flex items-center justify-center gap-2">
            <span aria-hidden="true" className="text-sky">✔</span>{t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- Services grid (from charliesgaragedoors.com) ---------- */
const SERVICES = [
  ["Garage Door Repair", "Off-track doors, bent track, rollers, hinges, cables and damaged door sections."],
  ["Spring Replacement", "Broken springs replaced safely, plus a full tune-up of the moving parts."],
  ["Openers & Remotes", "Opener repair and installation, radio controls, circuit boards, safety beams and keyless entry."],
  ["New Residential Doors", "Steel, wood, custom carriage-house and insulated doors in many styles and colors, plus entry doors, screens and awnings."],
  ["Commercial Overhead Doors", "Sectional, rolling steel and dock doors, gates and operators, security grilles and counter shutters."],
  ["Maintenance & Weather Seals", "Yearly safety checks, bottom seals and perimeter weatherstrip to keep doors running smoothly."],
];
export function Services() {
  return (
    <section id="services" className="bg-panel py-20" aria-labelledby="services-title">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <h2 id="services-title" className="text-3xl font-black text-royal sm:text-4xl">Services</h2>
          <p className="mt-2 text-navy/80">Garage doors, openers and repairs for homes and businesses.</p>
        </Reveal>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(([name, desc], i) => (
            <Reveal as="li" key={name} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-panel-shade bg-white p-6 transition-transform duration-200 hover:-translate-y-2 hover:border-sky hover:shadow-2xl hover:shadow-royal/15">
                <span aria-hidden="true" className="mb-3 block h-1.5 w-12 rounded-full bg-brand" />
                <h3 className="text-xl font-bold text-royal">{name}</h3>
                <p className="mt-1 text-navy/80">{desc}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Pricing: only the real $48 service-call price ---------- */
export function Pricing() {
  return (
    <section id="pricing" className="bg-gradient-to-br from-royal to-sky py-16 text-white" aria-labelledby="pricing-title">
      <Reveal className="mx-auto max-w-4xl px-4 text-center">
        <h2 id="pricing-title" className="text-3xl font-black sm:text-5xl">Service calls starting at only $48</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
          Everything else? Call for a free quote. You&apos;ll get clear, honest information, and Charlie will gladly try to match any written estimate.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {BIZ.phones.map((p) => (
            <a key={p.tel} href={p.tel} className="rounded-full bg-brand px-6 py-3 font-bold text-white transition-transform duration-200 hover:-translate-y-1 hover:bg-brand-deep hover:shadow-xl">
              Call {p.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Reviews: real Google reviews, quoted as published ---------- */
const REVIEWS = [
  ["Doug and the team were great through the whole process as we needed to unexpectedly replace our garage door.", "Joshua B."],
  ["Excellent service and installation. On time and very courteous, no complaints at all.", "Doug F."],
  ["One of our main springs broke over the weekend, left a voicemail and they called back and gave us a Monday morning appointment. Came and replaced the springs, a few other parts, tuned it up and it runs better than ever. HIGHLY recommended", "David H."],
];
export function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="reviews-title">
      <Reveal>
        <h2 id="reviews-title" className="text-3xl font-black text-royal sm:text-4xl">What customers say</h2>
        <p className="mt-2 text-navy/80">
          Rated {BIZ.googleRating.stars} out of 5 from {BIZ.googleRating.count} Google reviews.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {REVIEWS.map(([q, who], i) => (
          <Reveal key={who} delay={i * 0.08}>
            <figure className="h-full rounded-2xl border border-panel-shade bg-white p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-royal/15">
              <div aria-label="5 out of 5 stars" role="img" className="text-brand">★★★★★</div>
              <blockquote className="mt-3 text-navy">“{q}”</blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-royal">{who} · Google review</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Service area (from charliesgaragedoors.com) ---------- */
export function ServiceArea() {
  return (
    <section className="bg-panel py-16" aria-labelledby="area-title">
      <Reveal className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
        <div>
          <h2 id="area-title" className="text-3xl font-black text-royal">Service area</h2>
          <p className="mt-2 text-navy/80">Based in Pensacola, serving Northwest Florida and Baldwin County, Alabama.</p>
        </div>
        <div className="space-y-3 text-sm text-navy">
          <p><span className="font-bold text-brand">Florida: </span>{BIZ.areas.florida}</p>
          <p><span className="font-bold text-brand">Alabama: </span>{BIZ.areas.alabama}</p>
        </div>
      </Reveal>
    </section>
  );
}
