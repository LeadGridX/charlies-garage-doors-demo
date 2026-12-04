"use client";
import { BIZ, CALL } from "@/lib/business";

/**
 * Contact footer. The site has no backend, so the request form does not send anything:
 * submitting opens a phone call to Charlie instead (no fake "sent" message).
 */
export default function Footer() {
  const field = "mt-1 w-full rounded-lg border border-panel-shade bg-white px-3 py-2 text-navy placeholder:text-navy/40";

  return (
    <footer id="contact" className="bg-navy text-white" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 id="contact-title" className="text-3xl font-black">
            <span className="text-brand">Charlie&apos;s</span> Garage Doors
          </h2>
          <p className="mt-2 text-lg font-bold text-sky">{BIZ.slogan}</p>
          <ul className="mt-5 space-y-2 text-white/90">
            {BIZ.phones.map((p) => (
              <li key={p.tel}>Phone: <a className="font-bold text-white underline-offset-4 hover:underline" href={p.tel}>{p.label}</a></li>
            ))}
            <li>Address: {BIZ.address}</li>
            <li>Hours: {BIZ.hours}</li>
            <li>Web: <a className="font-bold text-sky hover:underline" href={BIZ.websiteUrl}>{BIZ.website}</a></li>
          </ul>
          <p className="mt-5 inline-block rounded-full bg-brand px-4 py-1.5 text-sm font-bold uppercase tracking-wide">{BIZ.serviceCall}</p>
        </div>

        <form
          className="rounded-2xl bg-white p-6 text-navy"
          aria-label="Request a free estimate by phone"
          onSubmit={(e) => { e.preventDefault(); window.location.href = CALL.tel; }}
        >
          <h3 className="text-xl font-black text-royal">Get a free estimate</h3>
          <p className="mb-4 text-sm text-navy/70">Jot down your details, then tap the button to call Charlie directly.</p>
          <div className="space-y-4">
            <label className="block text-sm font-semibold">Name
              <input name="name" autoComplete="name" className={field} />
            </label>
            <label className="block text-sm font-semibold">Phone
              <input name="phone" type="tel" autoComplete="tel" className={field} />
            </label>
            <label className="block text-sm font-semibold">What&apos;s wrong with the door?
              <textarea name="message" rows={3} className={field} />
            </label>
            <button type="submit" className="w-full rounded-full bg-brand px-6 py-3 font-bold text-white transition-transform duration-200 hover:-translate-y-1 hover:bg-brand-deep hover:shadow-xl">
              Call Charlie: {CALL.label}
            </button>
          </div>
        </form>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-white/60">© {BIZ.name} · {BIZ.address}</p>
    </footer>
  );
}
