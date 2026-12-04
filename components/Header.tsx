import { BIZ, CALL } from "@/lib/business";

/** Sticky header: wordmark in the logo's red/royal, nav, and a call button. */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-panel-shade/60 bg-white/95 backdrop-blur">
      <div className="bg-brand px-4 py-1 text-center text-xs font-bold uppercase tracking-wide text-white">
        {BIZ.serviceCall} ·{" "}
        {BIZ.phones.map((p, i) => (
          <a key={p.tel} href={p.tel} className="underline-offset-2 hover:underline">
            {p.label}{i === 0 ? " · " : ""}
          </a>
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="text-lg font-black uppercase tracking-tight text-brand" aria-label={`${BIZ.name} — back to top`}>
          Charlie&apos;s <span className="text-royal">Garage Doors</span>
        </a>
        <nav aria-label="Primary" className="hidden gap-6 text-sm font-semibold text-royal md:flex">
          <a className="hover:text-brand" href="#story">Repairs</a>
          <a className="hover:text-brand" href="#services">Services</a>
          <a className="hover:text-brand" href="#reviews">Reviews</a>
          <a className="hover:text-brand" href="#contact">Contact</a>
        </nav>
        <a
          href={CALL.tel}
          className="whitespace-nowrap rounded-full bg-brand px-4 py-2 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-deep hover:shadow-lg hover:shadow-brand/30"
        >
          Call Charlie
        </a>
      </div>
    </header>
  );
}
