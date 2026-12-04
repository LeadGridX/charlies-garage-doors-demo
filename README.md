# Demo Garage Co. (Charlies Garage Doors) — DEMO BUILD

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
- Hero "Door Rolls Up": CSS `clip-path` keyframes, `cubic-bezier(0.4,0,0.2,1)`, 1.2s; overlay is `pointer-events:none`.
- Door travel: `useScroll` (scoped to its section) + `useTransform` drive door lift and spring rotation.
- Everything else animates `transform`/`opacity`. `prefers-reduced-motion` disables the roll-up/pinned effects; mobile stacks content.
