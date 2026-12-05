"use client";
import { BIZ } from "@/lib/business";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

/*
 * Opening screen: a scroll-controlled, 3D garage door.
 * - The AFTER photo (open, lit garage) is the full backdrop.
 * - Over the doorway sit 4 sectional panels, each showing its own slice of the BEFORE photo,
 *   so at scroll 0 the screen looks exactly like the closed-door photo.
 * - Scroll progress (useScroll scoped to this tall sticky section) lifts the door; each panel
 *   hinges back (rotateX, hinge at its bottom edge, with perspective) as it reaches the header
 *   track, like a real sectional door rolling into the ceiling. Nothing moves until you scroll.
 * - The camera then pushes in (scale) through the doorway and the hero copy fades up.
 */

/* Doorway position inside the 16:9 photos (fractions of image width/height). */
const DOOR = { left: 0.2305, top: 0.3438, width: 0.539, height: 0.4219 };
const PANELS = 4;
const PANEL_H = DOOR.height / PANELS;

/** One sectional panel: a slice of the before photo that lifts and hinges back. */
function Panel({ i, progress }: { i: number; progress: MotionValue<number> }) {
  // Door lift in "door heights": 0 = closed, 1.05 = fully inside the track.
  const lift = (v: number) => Math.min(Math.max(v / 0.55, 0), 1) * 1.05;
  // 0 → 1 as this panel passes over the top of the opening.
  const hinge = (v: number) => Math.min(Math.max((lift(v) - i / PANELS) / (1 / PANELS), 0), 1);

  const y = useTransform(progress, (v) => `${-lift(v) * PANELS * 100}%`);
  const rotateX = useTransform(progress, (v) => hinge(v) * 82);
  const shade = useTransform(progress, (v) => hinge(v) * 0.6);

  return (
    <motion.div
      className="absolute left-0 w-full overflow-hidden will-change-transform"
      style={{
        top: `${(i * 100) / PANELS}%`,
        height: `${100 / PANELS}%`,
        y,
        rotateX,
        transformPerspective: 900,
        transformOrigin: "50% 100%",
      }}
    >
      {/* Full before photo, offset so only this panel's slice shows */}
      <div
        className="absolute bg-cover"
        style={{
          backgroundImage: "url(/img/garage-before.webp)",
          width: `${100 / DOOR.width}%`,
          height: `${100 / PANEL_H}%`,
          left: `${(-DOOR.left / DOOR.width) * 100}%`,
          top: `${(-(DOOR.top + i * PANEL_H) / PANEL_H) * 100}%`,
        }}
      />
      {/* Seam highlight + shading that deepens as the panel tilts away (depth cue) */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-black/30" />
      <motion.div className="absolute inset-0 bg-gradient-to-b from-black to-navy" style={{ opacity: shade }} />
    </motion.div>
  );
}

/** Hero headline, subline and call buttons (shared by the mobile hero and the desktop scroll stage). */
export function HeroCopy({ titleId = "hero-title" }: { titleId?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 inline-block rounded-full bg-brand px-4 py-1 text-xs font-bold uppercase tracking-widest text-white shadow">
        {BIZ.quoteBadge}
      </p>
      <h1 id={titleId} className="text-4xl font-black leading-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
        {BIZ.slogan}
      </h1>
      <p className="mt-4 text-lg text-white drop-shadow">
        Garage door repair, springs, openers and new doors across Pensacola, the Emerald Coast and Baldwin County, AL.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {BIZ.phones.map((p, i) => (
          <a
            key={p.tel}
            href={p.tel}
            className={`rounded-full px-6 py-3 font-bold transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl ${
              i === 0 ? "bg-brand text-white hover:bg-brand-deep hover:shadow-brand/30" : "bg-white text-royal hover:shadow-sky/40"
            }`}
          >
            Call {p.label}
          </a>
        ))}
      </div>
    </div>
  );
}

/**
 * The 16:9 door stage: open-garage photo as the backdrop with the 4 sectional panels over the doorway.
 * `progress` (0→1) drives the door; `scale` is the camera push-in. Used by the mobile hero below and by
 * the desktop stage in Story.tsx, which keeps this same stage on screen and zooms straight through the door.
 */
export function DoorStage({ progress, scale }: { progress: MotionValue<number>; scale: MotionValue<number> }) {
  return (
    <motion.div
      aria-hidden="true"
      className="absolute left-1/2 top-[42%] aspect-video w-[170vw] -translate-x-1/2 -translate-y-1/2 md:top-1/2 md:w-[max(100vw,177.78vh)]"
      style={{ scale, transformOrigin: "50% 58%" }}
    >
      <div className="absolute inset-0 bg-cover" style={{ backgroundImage: "url(/img/garage-after.webp)" }} />
      {/* Doorway with the sectional door */}
      <div
        className="absolute overflow-hidden"
        style={{
          left: `${DOOR.left * 100}%`, top: `${DOOR.top * 100}%`,
          width: `${DOOR.width * 100}%`, height: `${DOOR.height * 100}%`,
        }}
      >
        {Array.from({ length: PANELS }, (_, i) => <Panel key={i} i={i} progress={progress} />)}
      </div>
    </motion.div>
  );
}

/** Phone / reduced-motion hero. On desktop the same door animation lives inside the story stage (Story.tsx). */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const scale = useTransform(scrollYProgress, [0.3, 0.95], [1, 1.45]); // camera push-in
  // Function-form transforms keep these on the JS path (reliable with sticky targets)
  const hintOpacity = useTransform(scrollYProgress, (v) => 1 - Math.min(v / 0.06, 1));
  const copyOpacity = useTransform(scrollYProgress, (v) => Math.min(Math.max((v - 0.55) / 0.25, 0), 1));
  const copyY = useTransform(scrollYProgress, [0.55, 0.8], [40, 0]);
  const copyEvents = useTransform(scrollYProgress, (v) => (v > 0.6 ? "auto" : "none"));

  /* Reduced motion: no scroll-scrubbing — show the open garage with a static hero. */
  if (reduce) {
    return (
      <section aria-labelledby="hero-title" className="relative isolate flex min-h-[90vh] items-center px-4 py-24">
        <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url(/img/garage-after.webp)" }} aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-navy/65" aria-hidden="true" />
        <HeroCopy />
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative h-[240vh] md:hidden">
      <div className="sticky top-0 h-screen overflow-hidden bg-navy">
        <DoorStage progress={scrollYProgress} scale={scale} />

        {/* Readability vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" aria-hidden="true" />

        {/* Scroll hint (the door never opens on its own) */}
        <motion.p style={{ opacity: hintOpacity }} className="absolute inset-x-0 bottom-10 mx-auto w-fit rounded-full bg-navy/70 px-4 py-2 text-center text-sm font-semibold uppercase tracking-widest text-white">
          Scroll to open the door ↓
        </motion.p>

        {/* Hero copy revealed once the door is open */}
        <motion.div style={{ opacity: copyOpacity, y: copyY, pointerEvents: copyEvents }} className="absolute inset-x-0 bottom-[8vh] px-4">
          <HeroCopy />
        </motion.div>
      </div>
    </section>
  );
}
