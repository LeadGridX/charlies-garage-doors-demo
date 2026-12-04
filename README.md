# Charlies Garage Doors — DEMO BUILD

**This is a demo / portfolio build.** The business is fictional. All phone numbers, prices, hours, statistics and testimonials are **placeholders**. The contact form has **no backend** and sends nothing. The site is `noindex` (meta robots, `X-Robots-Tag` in `vercel.json`, `robots.txt`).

## Stack
Next.js (App Router) · React · Tailwind CSS v4 · framer-motion

## Run
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Structure
```
app/            layout.tsx (metadata), page.tsx, globals.css (door roll-up keyframes)
components/     Header, Hero, EmergencyStory (pinned scroll story), DoorTravel (scroll-tied door),
                Sections (TrustBar, Stats, Services, Pricing, Testimonials), Counter, Footer, Reveal, Art (SVGs)
public/robots.txt
vercel.json     noindex header
```

## Motion notes
- Hero: scroll-controlled 3D garage door (`components/Hero.tsx`). AI-generated before/after photos in `public/img/` (garage-before.webp = closed door, sliced into 4 panels that lift and hinge back with rotateX + perspective; garage-after.webp = open garage behind). Camera push-in via scale; headline fades in when open. Reduced motion shows a static hero.
- Door travel: `useScroll` (scoped to its section) + `useTransform` drive door lift and spring rotation.
- Everything else animates `transform`/`opacity`. `prefers-reduced-motion` disables the roll-up/pinned effects; mobile stacks content.
