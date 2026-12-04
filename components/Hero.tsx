import { DoorArt } from "./Art";

/** Hero + the "Door Rolls Up" intro overlay (pure CSS, see globals.css). */
export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      {/* Full-screen door; rolls up on load via clip-path and never blocks interaction */}
      <div className="door-intro fixed inset-0 z-50" aria-hidden="true">
        <DoorArt className="h-full w-full" />
      </div>

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#223041,transparent_60%)]" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:py-28 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-4 inline-block rounded-full border border-amber/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber">
            Demo Garage Co. · Demo City
          </p>
          <h1 id="hero-title" className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Same-Day Garage Door Repair &amp; Installation.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">Broken spring? Off-track door? We fix it fast.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="tel:+15551234567"
              className="rounded-full bg-amber px-6 py-3 font-bold text-ink transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber/30"
            >
              Call Now — (555) 123-4567
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/30 px-6 py-3 font-bold text-white transition-transform duration-200 hover:-translate-y-1 hover:border-amber hover:shadow-xl"
            >
              Book Online
            </a>
          </div>
          <p className="mt-4 text-xs text-slate-400">(555) number is a demo placeholder.</p>
        </div>
        <div className="mx-auto w-full max-w-md" aria-hidden="true">
          <div className="overflow-hidden rounded-2xl border-4 border-steel-light shadow-2xl shadow-black/60">
            <DoorArt className="aspect-[4/3] w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
