# Charlie's Garage Doors: website pitch preview

A pitch preview built by LeadGridX for Charlie's Garage Doors (Pensacola, FL). It is deployed as **noindex** (meta robots, `X-Robots-Tag` in `vercel.json`, `robots.txt`) until the owner approves it.

Business info comes from the owner's logo banner, charliesgaragedoors.com and the business's Google listing. See `lib/business.ts`. The contact form has no backend; submitting it starts a phone call.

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
app/            layout.tsx (metadata), page.tsx, globals.css (logo palette)
components/     Header, Hero (3D scroll door), Story (3D walk-through service scenes),
                Sections (TrustBar, Services, Pricing, Reviews, ServiceArea), Footer, Reveal, Providers
lib/business.ts real phones, address, hours, service area, Google rating
public/img/     AI-generated scene photos (WebP) + charlies-logo.jpg
```

## Scroll experience
- **Hero:** the closed-door photo is cut into 4 panels that lift and hinge back (rotateX + perspective) over the open-garage photo as you scroll. Then the camera pushes in.
- **Story:** in a 1000vh sticky stage, you walk in, turn 180° (rotateY between the looking-in and looking-out photos), and the door comes down and jams (Emergency #1). Then come the broken spring, the opener, a new door install and maintenance, each with a call card.
- Everything is driven by `useScroll`/`useTransform`; nothing autoplays. On mobile and with reduced motion, the story becomes stacked image cards.
