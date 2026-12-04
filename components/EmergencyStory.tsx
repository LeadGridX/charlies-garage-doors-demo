"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { BrokenSpringArt, OffTrackArt, OpenerArt } from "./Art";

/** Emergency copy + matching SVG placeholder for each card. */
const STORIES = [
  { title: "Broken Spring", text: "A loud bang, then a door that won't lift. Our trucks carry springs so we can replace it the same day.", Art: BrokenSpringArt },
  { title: "Off-Track Door", text: "Door jammed crooked in its rails? Don't force it. We realign tracks and rollers safely.", Art: OffTrackArt },
  { title: "Opener Failure", text: "Remote dead, motor humming, or nothing at all? We diagnose and repair or replace openers on the spot.", Art: OpenerArt },
];

/** One card; reports to the parent when it crosses the viewport's middle band. */
function StoryCard({ index, onActive }: { index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  // Fires when the card overlaps a thin band through the middle of the screen.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) onActive(index); }, [inView, index, onActive]);

  const { title, text, Art } = STORIES[index];
  return (
    <article ref={ref} className="flex flex-col justify-center gap-4 lg:min-h-[85vh]" aria-labelledby={`story-${index}`}>
      {/* Mobile/tablet: no pinning — each card carries its own visual (stacked layout) */}
      <div className="rounded-2xl bg-steel p-4 lg:hidden"><Art className="mx-auto h-48 w-full" /></div>
      <div className="rounded-2xl border border-white/10 bg-steel p-6 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
        <p className="text-xs font-bold uppercase tracking-widest text-amber">Emergency {index + 1} of 3</p>
        <h3 id={`story-${index}`} className="mt-2 text-2xl font-extrabold text-white">{title}</h3>
        <p className="mt-2 text-slate-300">{text}</p>
      </div>
    </article>
  );
}

/** Pinned scroll story: left visual is sticky on desktop and crossfades as cards scroll by. */
export default function EmergencyStory() {
  const [active, setActive] = useState(0);
  const Active = STORIES[active].Art;
  return (
    <section id="emergency" className="mx-auto max-w-6xl px-4 py-20" aria-labelledby="emergency-title">
      <h2 id="emergency-title" className="text-3xl font-black text-white sm:text-4xl">Garage door emergency?</h2>
      <p className="mt-2 text-slate-300">Scroll through the three most common calls we get.</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Pinned visual (desktop only) */}
        <div className="hidden lg:block">
          <div className="sticky top-32 flex h-[60vh] items-center justify-center rounded-3xl border border-white/10 bg-steel p-8" aria-hidden="true">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="w-full"
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              >
                <Active className="w-full" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="space-y-10 lg:space-y-0">
          {STORIES.map((_, i) => <StoryCard key={i} index={i} onActive={setActive} />)}
        </div>
      </div>
    </section>
  );
}
