"use client";
import { useState } from "react";

/** Footer with a demo-only contact form: nothing is sent anywhere (no backend). */
export default function Footer() {
  const [sent, setSent] = useState(false);
  const field = "mt-1 w-full rounded-lg border border-white/20 bg-ink px-3 py-2 text-white placeholder:text-slate-500";

  return (
    <footer id="contact" className="border-t border-white/10 bg-steel" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 id="contact-title" className="text-3xl font-black text-white">Book a visit</h2>
          <p className="mt-3 text-slate-300">Serving Demo City Area</p>
          <p className="mt-1 text-slate-300">Phone: <a className="font-bold text-amber" href="tel:+15551234567">(555) 123-4567</a> <span className="text-xs text-slate-400">(demo placeholder)</span></p>
          <p className="mt-1 text-slate-300">Hours: Mon–Sat 7am–7pm · Emergency calls 24/7 <span className="text-xs text-slate-400">(demo)</span></p>
          <p className="mt-6 text-xs text-slate-400">Charlies Garage Doors is a fictional business used for a portfolio build. No real services are offered.</p>
        </div>

        <form
          className="space-y-4"
          aria-label="Contact form (demo only)"
          onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }}
        >
          <label className="block text-sm font-semibold text-slate-200">Name
            <input name="name" required autoComplete="name" className={field} placeholder="Demo Name" />
          </label>
          <label className="block text-sm font-semibold text-slate-200">Phone
            <input name="phone" type="tel" required autoComplete="tel" className={field} placeholder="(555) 000-0000" />
          </label>
          <label className="block text-sm font-semibold text-slate-200">Message
            <textarea name="message" rows={4} required className={field} placeholder="Tell us what's wrong with the door…" />
          </label>
          <button type="submit" className="rounded-full bg-amber px-6 py-3 font-bold text-ink transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber/30">
            Send (demo)
          </button>
          <p role="status" aria-live="polite" className="text-sm text-amber">
            {sent ? "Demo only — nothing was sent. This form has no backend." : ""}
          </p>
        </form>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-slate-500">© Charlies Garage Doors — demo build, placeholder content.</p>
    </footer>
  );
}
