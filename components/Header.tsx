/** Sticky site header: logo text + Call Now button (demo placeholder number). */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur">
      <div className="bg-amber px-4 py-1 text-center text-xs font-semibold text-ink">
        DEMO BUILD — all contact details, prices and reviews are placeholders
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="text-lg font-extrabold tracking-tight text-white" aria-label="Charlies Garage Doors — back to top">
          Charlies <span className="text-amber">Garage</span> Doors
        </a>
        <nav aria-label="Primary" className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a className="hover:text-amber" href="#emergency">Emergencies</a>
          <a className="hover:text-amber" href="#services">Services</a>
          <a className="hover:text-amber" href="#pricing">Pricing</a>
          <a className="hover:text-amber" href="#contact">Contact</a>
        </nav>
        <a
          href="tel:+15551234567"
          className="rounded-full bg-amber px-4 py-2 text-sm font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber/30"
        >
          Call Now
        </a>
      </div>
    </header>
  );
}
