"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { DoorArt, SpringArt } from "./Art";

const REASONS = [
  ["Licensed & insured techs", "Demo claim: background-checked, uniformed pros."],
  ["Upfront, flat pricing", "Demo claim: you approve the price before we start."],
  ["Warranty on every job", "Demo claim: parts and labor are covered."],
];

/**
 * Scroll-tied door travel. The section is tall; an inner stage is sticky. Scroll progress
 * (useScroll scoped to THIS section only via `target`) drives the door's translateY and the
 * torsion spring's rotation 1:1 — scrubbing back down closes the door again.
 * Once the door is fully open (progress ≥ ~0.6) the "Why Choose Us" block fades in.
 */
export default function DoorTravel() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const doorY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-100%"]);
  const springRot = useTransform(scrollYProgress, [0, 0.6], [0, 540]);
  const whyOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const whyY = useTransform(scrollYProgress, [0.55, 0.8], [40, 0]);

  return (
    <section
      ref={ref}
      aria-labelledby="travel-title"
      // Reduced motion: no tall scroll track, no pinning — everything simply stacks.
      className={reduce ? "px-4 py-20" : "relative h-[220vh] lg:h-[300vh]"}
    >
      <div className={reduce ? "mx-auto max-w-6xl" : "sticky top-16 mx-auto flex h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center gap-6 px-4 lg:flex-row lg:items-center lg:gap-12"}>
        <div className="lg:w-1/2">
          <h2 id="travel-title" className="mb-4 text-3xl font-black text-white sm:text-4xl">
            Watch the door open.
          </h2>
          {/* Door frame: door slides up inside it, revealing the garage behind */}
          <div className="relative h-[34vh] overflow-hidden rounded-xl border-4 border-steel-light bg-black lg:h-[50vh]" aria-hidden="true">
            <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-b from-steel to-black">
              <div className="mb-3 h-1/3 w-2/3 rounded-md bg-steel-light/60" />
            </div>
            <motion.div className="absolute inset-0" style={reduce ? { y: "-60%" } : { y: doorY }}>
              <DoorArt className="h-full w-full" />
            </motion.div>
            {/* Torsion spring mounted above the opening, rotating in sync with the lift */}
            <motion.div className="absolute right-3 top-3 w-14 sm:w-20" style={reduce ? undefined : { rotate: springRot }}>
              <SpringArt className="w-full" />
            </motion.div>
          </div>
        </div>

        {/* Why Choose Us: revealed after the door is fully open */}
        <motion.div className="lg:w-1/2" style={reduce ? undefined : { opacity: whyOpacity, y: whyY }}>
          <h3 className="text-2xl font-extrabold text-amber sm:text-3xl">Why Choose Us</h3>
          <ul className="mt-4 space-y-3">
            {REASONS.map(([t, d]) => (
              <li key={t} className="rounded-xl border border-white/10 bg-steel p-4">
                <p className="font-bold text-white">{t}</p>
                <p className="text-sm text-slate-300">{d}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
