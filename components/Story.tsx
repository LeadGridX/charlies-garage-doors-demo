"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { BIZ } from "@/lib/business";
import { DoorStage, HeroCopy } from "@/components/Hero";

/* ---------- helpers ---------- */
const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
/** 0→1 as v goes from a to b. */
const ramp = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
/** Fades in over [a, a+f], holds, fades out over [b-f, b]. */
const windowed = (v: number, a: number, b: number, f = 0.025) => Math.min(ramp(v, a, a + f), 1 - ramp(v, b - f, b));

/* ---------- content: Charlie's real services, told as scenes ---------- */
type Card = { badge: string; title: string; text: string };
const CARDS: Record<string, Card> = {
  stuck: {
    badge: "Emergency #1",
    title: "Door stuck or off its track?",
    text: "A door that jams crooked partway down is a safety hazard, so don't force it. We realign tracks and replace rollers, hinges, cables and damaged door sections.",
  },
  spring: {
    badge: "Emergency #2",
    title: "Broken spring?",
    text: "A loud bang and a door that won't lift usually means a snapped spring. Our fully stocked service vans carry springs, cables, rollers and hinges to fix it right the first time.",
  },
  opener: {
    badge: "Emergency #3",
    title: "Opener stopped working?",
    text: "Dead remote, humming motor or a door that reverses? We repair and install openers, radio controls, circuit boards, safety beams and keyless entry.",
  },
  install: {
    badge: "New doors",
    title: "New garage doors, installed",
    text: "Steel, wood, custom carriage-house and insulated doors in many styles and colors, plus commercial sectional, rolling steel and dock doors. Most doors come with a lifetime warranty (company terms).",
  },
  maintain: {
    badge: "Maintenance",
    title: "Yearly tune-up & safety check",
    text: "Doors and openers should be maintained every year. We inspect every moving part, replace weatherstrip and bottom seals, and flag small problems before they become expensive repairs.",
  },
};

/** Service card overlay with call CTAs. */
function CardBody({ card }: { card: Card }) {
  return (
    <div className="rounded-2xl border-t-4 border-brand bg-white/95 p-6 text-navy shadow-2xl shadow-black/40 backdrop-blur">
      <p className="text-xs font-black uppercase tracking-widest text-brand">{card.badge}</p>
      <h3 className="mt-1 text-2xl font-black text-royal sm:text-3xl">{card.title}</h3>
      <p className="mt-2 text-navy/80">{card.text}</p>
      <p className="mt-3 text-sm font-bold text-navy">{BIZ.quoteHeadline}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {BIZ.phones.map((p, i) => (
          <a
            key={p.tel}
            href={p.tel}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
              i === 0 ? "bg-brand text-white hover:bg-brand-deep" : "border-2 border-royal text-royal hover:bg-royal hover:text-white"
            }`}
          >
            Call {p.label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------- desktop: one sticky 3D stage driven by scroll ---------- */

/** A full-screen photo layer. */
function Layer({ src, style }: { src: string; style: Record<string, MotionValue<number> | MotionValue<string> | string | number> }) {
  return (
    <motion.div
      className="absolute inset-0 bg-cover bg-center will-change-transform [backface-visibility:hidden]"
      style={{ backgroundImage: `url(${src})`, ...style }}
    />
  );
}

/** Overlay card that's only visible (and clickable) inside [a, b]. */
function Overlay({ p, a, b, card, side }: { p: MotionValue<number>; a: number; b: number; card: Card; side: "left" | "right" }) {
  const opacity = useTransform(p, (v) => windowed(v, a, b));
  const y = useTransform(p, (v) => (1 - ramp(v, a, a + 0.03)) * 40);
  const pointerEvents = useTransform(p, (v) => (windowed(v, a, b) > 0.5 ? "auto" : "none"));
  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className={`absolute bottom-[8vh] w-[min(30rem,90vw)] ${side === "left" ? "left-[5vw]" : "right-[5vw]"}`}
    >
      <CardBody card={card} />
    </motion.div>
  );
}

/** Big centered caption for the walk-in / turn-around beats. */
function Caption({ p, a, b, children }: { p: MotionValue<number>; a: number; b: number; children: React.ReactNode }) {
  const opacity = useTransform(p, (v) => windowed(v, a, b, 0.02));
  const y = useTransform(p, (v) => (0.5 - ramp(v, a, b)) * 40);
  return (
    <motion.p style={{ opacity, y }} className="pointer-events-none absolute inset-x-0 top-[18vh] text-center text-4xl font-black text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)] lg:text-6xl">
      {children}
    </motion.p>
  );
}

/* Desktop layout: ONE sticky stage for the whole experience. The first HERO_VH of scroll opens the 3D
   door (the Hero.tsx door stage); the camera then keeps pushing straight through the doorway into the
   inside-garage story, with no section seam, hand-off or second image in between. */
const HERO_TRAVEL = 180; // vh of scrolling that opens the door (hero stage was 280vh tall, minus the 100vh viewport)
const STORY_TRAVEL = 900; // vh of scrolling for the walk-through story (was a 1000vh section)
const HS = HERO_TRAVEL / (HERO_TRAVEL + STORY_TRAVEL); // share of total progress used by the door opening

function StoryStage() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: g } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // heroP: 0→1 while the door opens. p: 0→1 across the walk-through story.
  const heroP = useTransform(g, (v) => clamp(v / HS));
  const p = useTransform(g, (v) => ramp(v, HS, 1));

  /* Timeline (p = 0…1 across the story, after the door is open):
     0.00–0.10  step inside: keep pushing the same camera through the doorway
     0.10–0.22  turn around 180°: looking-in rotates away, looking-out rotates in (rotateY)
     0.22–0.38  door comes down… and jams crooked (crossfade + drop + shake) → Emergency #1
     0.50       push in to the snapped spring → Emergency #2
     0.66       swing over to the opener → Emergency #3
     0.82       step outside: new door → install; 0.92 back inside → maintenance */

  // Camera: one continuous push-in. Door opens (hero), then straight on through the doorway (story).
  const stageScale = useTransform(g, (v) => 1 + ramp(clamp(v / HS), 0.3, 1) * 0.45 + ramp(ramp(v, HS, 1), 0, 0.1) * 0.8);

  // Hero overlays: scroll hint, vignette and headline copy fade away as we step inside
  const hintOpacity = useTransform(heroP, (v) => 1 - Math.min(v / 0.06, 1));
  const vignetteOpacity = useTransform(p, (v) => 1 - ramp(v, 0, 0.08));
  const copyOpacity = useTransform(g, (v) => ramp(clamp(v / HS), 0.55, 0.8) * (1 - ramp(ramp(v, HS, 1), 0, 0.04)));
  const copyY = useTransform(heroP, [0.55, 0.8], [40, 0]);
  const copyEvents = useTransform(copyOpacity, (v) => (v > 0.5 ? "auto" : "none"));

  // Scene 0: the open garage from the door stage turns away (same photo, same camera)
  const s0Rot = useTransform(p, (v) => ramp(v, 0.1, 0.16) * 90);
  const s0Op = useTransform(p, (v) => 1 - ramp(v, 0.145, 0.16));

  // Backdrop under the turn-around so there is never a blank frame while the two photos are edge-on
  const turnBackdrop = useTransform(p, (v) => 0.55 * ramp(v, 0.08, 0.12) * (1 - ramp(v, 0.2, 0.24)));

  // Scene 1: inside, looking out the open door
  const s1Rot = useTransform(p, (v) => -90 + ramp(v, 0.16, 0.22) * 90);
  const s1Scale = useTransform(p, (v) => 1.15 - ramp(v, 0.16, 0.3) * 0.15);
  const s1Op = useTransform(p, (v) => ramp(v, 0.16, 0.17) * (1 - ramp(v, 0.34, 0.37)));

  // Scene 2: the door comes down and gets stuck
  const s2Op = useTransform(p, (v) => ramp(v, 0.3, 0.36) * (1 - ramp(v, 0.49, 0.52)));
  const s2Y = useTransform(p, (v) => `${(1 - ramp(v, 0.3, 0.37)) * -6}%`);
  // a short jolt when it jams
  const s2X = useTransform(p, (v) => (v > 0.36 && v < 0.4 ? Math.sin(v * 900) * 6 * (1 - ramp(v, 0.36, 0.4)) : 0));
  const s2Rot = useTransform(p, (v) => (v > 0.36 && v < 0.4 ? Math.sin(v * 700) * 0.6 * (1 - ramp(v, 0.36, 0.4)) : 0));
  const s2Scale = useTransform(p, (v) => 1 + ramp(v, 0.46, 0.52) * 0.35);

  // Scene 3: spring close-up (push in)
  const s3Op = useTransform(p, (v) => ramp(v, 0.49, 0.53) * (1 - ramp(v, 0.65, 0.68)));
  const s3Scale = useTransform(p, (v) => 1.35 - ramp(v, 0.49, 0.56) * 0.3);
  const s3X = useTransform(p, (v) => `${-ramp(v, 0.53, 0.68) * 3}%`);

  // Scene 4: opener (swing in from the side)
  const s4Op = useTransform(p, (v) => ramp(v, 0.65, 0.69) * (1 - ramp(v, 0.81, 0.84)));
  const s4Rot = useTransform(p, (v) => -35 + ramp(v, 0.65, 0.71) * 35);
  const s4Scale = useTransform(p, (v) => 1.2 - ramp(v, 0.65, 0.84) * 0.15);

  // Scene 5: outside — brand-new door (flip out through the door)
  const s5Op = useTransform(p, (v) => ramp(v, 0.81, 0.85) * (1 - ramp(v, 0.91, 0.94)));
  const s5Rot = useTransform(p, (v) => 40 - ramp(v, 0.81, 0.86) * 40);
  const s5Scale = useTransform(p, (v) => 1.25 - ramp(v, 0.81, 0.94) * 0.25);

  // Scene 6: back inside, organized and serviced
  const s6Op = useTransform(p, (v) => ramp(v, 0.91, 0.94));
  const s6Scale = useTransform(p, (v) => 1.15 - ramp(v, 0.91, 1) * 0.15);

  // Darken the stage slightly while cards are up for readability
  const dim = useTransform(p, (v) => (v > 0.36 ? 0.35 : ramp(v, 0.3, 0.36) * 0.35));

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title-desktop"
      className="relative hidden md:block"
      style={{ height: `${100 + HERO_TRAVEL + STORY_TRAVEL}vh` }}
    >
      {/* "Repairs" nav anchor: where the door is open and the walk-through begins */}
      <span id="story" aria-hidden="true" className="absolute left-0 w-px" style={{ top: `${HERO_TRAVEL}vh` }} />
      <div className="sticky top-0 h-screen overflow-hidden bg-navy" style={{ perspective: 1100 }}>
        <div className="absolute inset-0 [transform-style:preserve-3d]" aria-hidden="true">
          {/* Scene 0 = the 3D door stage from the hero, turning away at the flip */}
          <motion.div
            className="absolute inset-0 will-change-transform [backface-visibility:hidden]"
            style={{ rotateY: s0Rot, opacity: s0Op, transformOrigin: "50% 58%" }}
          >
            <DoorStage progress={heroP} scale={stageScale} />
          </motion.div>
          <Layer src="/img/inside-out.webp" style={{ scale: 1.15, opacity: turnBackdrop }} />
          <Layer src="/img/inside-out.webp" style={{ scale: s1Scale, rotateY: s1Rot, opacity: s1Op }} />
          <Layer src="/img/door-stuck.webp" style={{ opacity: s2Op, y: s2Y, x: s2X, rotate: s2Rot, scale: s2Scale, transformOrigin: "50% 30%" }} />
          <Layer src="/img/spring-broken.webp" style={{ opacity: s3Op, scale: s3Scale, x: s3X }} />
          <Layer src="/img/opener.webp" style={{ opacity: s4Op, rotateY: s4Rot, scale: s4Scale }} />
          <Layer src="/img/garage-before.webp" style={{ opacity: s5Op, rotateY: s5Rot, scale: s5Scale }} />
          <Layer src="/img/garage-after.webp" style={{ opacity: s6Op, scale: s6Scale }} />
        </div>
        <motion.div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy to-transparent" style={{ opacity: dim }} aria-hidden="true" />

        {/* Hero overlays that belong to the door-opening part, fading out as we step inside */}
        <motion.div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" style={{ opacity: vignetteOpacity }} aria-hidden="true" />
        <motion.p style={{ opacity: hintOpacity }} className="absolute inset-x-0 bottom-10 mx-auto w-fit rounded-full bg-navy/70 px-4 py-2 text-center text-sm font-semibold uppercase tracking-widest text-white">
          Scroll to open the door ↓
        </motion.p>
        <motion.div style={{ opacity: copyOpacity, y: copyY, pointerEvents: copyEvents }} className="absolute inset-x-0 bottom-[8vh] px-4">
          <HeroCopy titleId="hero-title-desktop" />
        </motion.div>

        <Caption p={p} a={0.0} b={0.1}>Step inside.</Caption>
        <Caption p={p} a={0.12} b={0.38}>Stuck Door? We Show Up.</Caption>

        <Overlay p={p} a={0.38} b={0.5} card={CARDS.stuck} side="left" />
        <Overlay p={p} a={0.54} b={0.66} card={CARDS.spring} side="right" />
        <Overlay p={p} a={0.7} b={0.82} card={CARDS.opener} side="left" />
        <Overlay p={p} a={0.85} b={0.92} card={CARDS.install} side="right" />
        <Overlay p={p} a={0.94} b={1.05} card={CARDS.maintain} side="left" />
      </div>
    </section>
  );
}

/* ---------- mobile / reduced motion: simple stacked scenes ---------- */
const STACK: { img: string; alt: string; card: Card }[] = [
  { img: "/img/door-stuck.webp", alt: "Garage door jammed crooked partway down, seen from inside the garage", card: CARDS.stuck },
  { img: "/img/spring-broken.webp", alt: "Close-up of a snapped garage door torsion spring", card: CARDS.spring },
  { img: "/img/opener.webp", alt: "Ceiling-mounted garage door opener with a red fault light", card: CARDS.opener },
  { img: "/img/garage-before.webp", alt: "Home with a new white raised-panel garage door", card: CARDS.install },
  { img: "/img/garage-after.webp", alt: "Clean, organized garage with the door fully open", card: CARDS.maintain },
];

function StoryStack({ className = "" }: { className?: string }) {
  return (
    <section id="story-list" aria-label="Garage door repairs and services" className={`bg-navy px-4 py-14 ${className}`}>
      <h2 className="mb-8 text-center text-3xl font-black text-white">Garage door trouble? Call Charlie.</h2>
      <div className="mx-auto max-w-xl space-y-10">
        {STACK.map((s) => (
          <article key={s.card.title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.img} alt={s.alt} loading="lazy" className="aspect-video w-full rounded-t-2xl object-cover" />
            <CardBody card={s.card} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Story() {
  const reduce = useReducedMotion();
  if (reduce) return <StoryStack />;
  return (
    <>
      <StoryStage />
      <StoryStack className="md:hidden" />
    </>
  );
}
