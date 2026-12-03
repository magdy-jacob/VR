# MetaLeaf Prism

A scroll-driven landing page and interactive product experience for **MetaLeaf Prism**, a fictional VR headset.

**Live:** https://vrproject-mocha.vercel.app/

> Concept project. The product, reviews, prices, company and statistics are invented for a portfolio. It is not a real product.

## What is in it

- Scroll-scrubbed 120-frame portrait hero and a 238-frame headset orbit (canvas image sequences)
- Interactive 3D viewer: drag to rotate, zoom, reset, and numbered hotspots (three.js, loaded only when it scrolls into view)
- Technical dashboard: animated counters, hardware architecture diagram, performance profile
- Use cases section with four application worlds
- Prism vs Prism Pro comparison with per-edition configure buttons
- Order drawer, demo request form with validation, reviews
- Micro-interactions: scroll reveals, magnetic buttons, custom cursor on selected elements (fine pointers only), all disabled with `prefers-reduced-motion`

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, lucide-react, three.js.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build with `npm run build`.

## Project structure

```
src/app          layout, page, icons, OG image
src/components   Hero, sections, 3D viewer, dashboard, comparison, use cases, motion helpers
src/data         site content and 3D hotspot data
public/models    3D headset model (GLB)
public/sequences image sequences for the scroll animations
public/images    use case art and avatars
```

## Credits

- 3D model: "VR Headset" by Grab3D, CC0 1.0 (https://grab3d.com/models/electronics/vr-headset/). Re-skinned in code to the MetaLeaf palette.
- Use case images are AI-generated concept art.
