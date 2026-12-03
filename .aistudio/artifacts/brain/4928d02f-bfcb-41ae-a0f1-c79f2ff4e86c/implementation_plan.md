# MetaLeaf — Backgroundless Dark-Mode VR Landing Page

A full-featured dark-mode product launch website for **MetaLeaf VR**, faithfully reproducing the exact hero composition, split typography, interactive hardware callout lines, and notched 3-column bottom strip from the reference design—set directly on a pure pitch-black canvas with no distracting backdrop.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> All core visual and scope decisions below reflect your confirmed preferences. Review and click **Proceed** to begin implementation, or share any adjustments.

- **Confirmed Decision 1 — Domain & Brand**: VR headset and spatial computing hardware showcase (**MetaLeaf — Prism VR**) closely aligned with the reference layout.
- **Confirmed Decision 2 — Content Language**: English copy matching the typography, hierarchy, and concise wording of the reference design.
- **Confirmed Decision 3 — Page Scope**: Full multi-section landing page anchored by the signature Hero section, expanding smoothly into hardware specs, VR experiences, technology breakdown, verified reviews, and an interactive purchase/demo drawer.
- **Confirmed Decision 4 — Backgroundless Dark Mode**: Pure pitch-black canvas (`#000000`) with zero colored gradient backdrops behind the hero subject—allowing the VR headset portrait and hardware thumbnails to emerge cleanly from the dark void, paired with matte charcoal (`#0D0D10`) notched lower cards.

---

### 1. Overview & Core Concept

- **What It Does**: Presents the MetaLeaf Prism VR headset through an editorial, high-contrast dark landing experience. Visitors can inspect interactive hardware callouts directly on the hero headset, switch technical specifications, compare headset configurations, read verified reviews, and complete an interactive pre-order or enterprise demo request.
- **Target Audience / Persona**: Product designers, enterprise VR teams, early adopters, and spatial computing buyers evaluating next-generation standalone headsets.
- **Key Value**: Combines unmistakable visual impact above the fold (exact spatial layering of `FUTURE / VISION`, cutout subject, hotspot callouts, and angled bottom strip) with immediately actionable product exploration and purchase flows below.

---

### 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Above-the-Fold Hero Inspection**: Users land on a clean 3-zone top bar (`MetaLeaf` brand mark, 4 single-line links, and `Get Started` button), framed over the central VR headset portrait with `FUTURE` / `VISION` split typography. Hovering or clicking either hotspot (`Prism VR Headset Concept` or `Ultramodern Set of VR`) highlights the corresponding callout path and reveals a compact live spec card.
  2. **Notched Bottom Strip Actions**: Users can click `Buy Now $600` on the center trapezoid card to launch the interactive Order & Edition Configurator Drawer, click `Learn More` on the left card to jump to enterprise capabilities, or click the `4.9 · 750+ Reviews` card on the right to inspect verified customer stories.
  3. **Deep Product Exploration**: Scrolling reveals structured dark-mode sections for *Explore (Interactive Subsystem Switcher)*, *Experiences (Asymmetric Bento Grid)*, *Technology (Optics, Comfort & Model Comparison)*, and *About & Reviews*, culminating in an interactive Enterprise Demo form with real validation and confirmation feedback.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Ultra-clean architectural hardware showcase—precision minimalism on a pure void canvas, zero visual noise, zero background gradients behind the hero subject.
  - *Color Palette & Mood*:
    - `--background`: Pure obsidian black (`#000000`) across the main hero and page canvas (`60%`).
    - `--surface`: Matte dark graphite (`#0D0D10` and `#141418`) for the notched hero strip cards, bento tiles, and specification panels (`30%`), bordered by subtle `1px solid rgba(255,255,255,0.09)` hairlines.
    - `--foreground`: Crisp optical white (`#F8FAFC`) for primary headlines with subtle dark-mode tracking compensation (`+0.01em`), and cool zinc (`#94A3B8` / `#A1A1AA`) for secondary prose.
    - `--accent`: High-contrast pure white (`#FFFFFF` pill CTA with `#000000` ink for `Buy Now $600`) paired with restrained cool-platinum/ice highlights (`#E2E8F0`) and warm amber (`#FBBF24`) strictly for star ratings (`10%`).
  - *Typography & Hierarchy*: `Outfit` (geometric architectural display for `FUTURE` / `VISION` and section titles) paired with `Plus Jakarta Sans` (clean readable body text) and `JetBrains Mono` with `tabular-nums` for technical specs, pricing, and review metrics.
  - *Component Styling & Layout*:
    - Exact 3-zone header contract (`MetaLeaf` | `Explore · Experiences · Technology · About Us` | `Get Started`).
    - Pure black cutout integration using seamless edge masking so the central headset portrait has no visible rectangular box.
    - Custom geometric SVG/clip-path notched 3-column hero footer strip (angled inner shoulders matching the reference trapezoid center card with the overlapping `Buy Now $600` pill).

- **Interactive Feedback & Motion**:
  - Subtle `150ms–200ms` compositor-only transitions (`transform`, `opacity`) on hotspot dots, callout cards, subsystem tabs, and drawers (`prefers-reduced-motion` compliant).
  - Immediate interactive state feedback when switching headset subsystems, selecting storage/edition tiers (`$600` / `$950`), adding to cart/reserving, or submitting the demo form.

---

### 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Pure Black Cutout Asset Strategy (No Backdrop Box)**
  - *Chosen Approach*: Generate bespoke studio-lit VR portrait and hardware thumbnail assets shot on a pure pitch-black background (`#000000`), paired with soft radial vignette/edge-blending masks in CSS so they melt invisibly into the `#000000` page canvas.
  - *Why*: Extracting the light-blue studio image directly from the reference screenshot would introduce bright blue boxes and mismatched lighting in dark mode. Pure-black studio renders guarantee the exact "no background" look requested.
  - *Alternatives Considered*: Using CSS `mix-blend-mode` on a light image (fails on white headset shells and dark skin tones).

- **Decision 2 — Precision Angled Geometry for the Bottom Hero Strip**
  - *Chosen Approach*: Build the 3-column bottom strip using responsive CSS `clip-path` / angled SVG shoulders on desktop (`lg:`+) that collapse cleanly into stacked, well-proportioned cards on mobile/tablet viewports.
  - *Why*: Preserves the signature angled central trapezoid and floating `Buy Now $600` pill from the reference layout without clipping text or breaking touch targets on smaller screens.
  - *Alternatives Considered*: Plain flat rectangular cards (loses the signature architectural silhouette of the reference layout).

- **Decision 3 — Interactive Spec & Purchase Drawer Instead of Dead Links**
  - *Chosen Approach*: Wire every CTA (`Get Started`, `Buy Now $600`, `Learn More`, hotspot callouts, and `750+ Reviews`) to real in-page modals/drawers or smooth section navigation, plus a full client-side Edition Configurator & Reservation flow.
  - *Why*: Ensures every visible control delivers immediate utility with zero dead clicks.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:
```text
┌────────────────────────────────────────────────────────────────────┐
│                        Application Shell                           │
│  (Pure #000000 Canvas · Theme Tokens · Smooth Scroll · Modal State)│
└───────────────┬────────────────────────────────┬───────────────────┘
                │                                │
                ▼                                ▼
┌───────────────────────────────┐  ┌─────────────────────────────────┐
│      Header & Hero Stage      │  │   Interactive Drawers & Forms   │
│                               │  │                                 │
│  ┌─────────────────────────┐  │  │  • Order / Configurator Drawer  │
│  │  3-Zone Top Navigation  │  │  │    (Edition, Strap, Checkout)   │
│  └─────────────────────────┘  │  │  • Hotspot Spec Popover         │
│  ┌─────────────────────────┐  │  │  • Enterprise Demo Request Form │
│  │ Split Type + VR Cutout  │  │  └─────────────────────────────────┘
│  │ + Dual Hotspot Callouts │  │
│  └─────────────────────────┘  │
│  ┌─────────────────────────┐  │
│  │ Notched 3-Col Strip     │  │
│  │ [Biz] [Buy $600] [4.9★] │  │
│  └─────────────────────────┘  │
└───────────────┬───────────────┘
                │
                ▼
┌────────────────────────────────────────────────────────────────────┐
│                   Landing Content Sections                         │
│                                                                    │
│  [01. Explore Subsystems] ──► Interactive Tabbed Hardware Specs    │
│  [02. Experiences Bento]  ──► Asymmetric Use-Case Cards & Outcomes │
│  [03. Technology & Tiers] ──► Ergonomics Breakdown + Tier Compare  │
│  [04. Reviews & Footer]   ──► Verified Stories + Demo CTA + Links  │
└────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - `activeHotspot`: `'prism-strap' | 'ultramodern-visor' | null` — controls highlighted SVG callout line and inline hardware spec card in the hero.
  - `activeSubsystem`: `'optics' | 'audio' | 'tracking'` — switches the interactive hardware architecture showcase and telemetry specs.
  - `selectedEdition`: `'prism-standard' ($600) | 'prism-pro' ($950)` + `selectedFit`: `'Standard' | 'Wide'` — drives the interactive purchase drawer and live pricing summary.
  - `demoFormState`: `{ name, email, company, teamSize, status }` — manages real client-side validation and submission confirmation for enterprise inquiries.

- **Interactive Component & State Mapping**:
  - Clicking `Buy Now $600` or `Get Started` opens the **Order & Configurator Drawer** pre-selected to the active edition, allowing users to adjust storage/edition, inspect what's in the box, and submit a simulated reservation with confirmation state.
  - Clicking either **Hero Hotspot** (`PRISM VR HEADSET CONCEPT` or `ULTRAMODERN SET OF VR`) smoothly expands its specification detail and highlights its SVG anchor line.
  - Clicking **Subsystem Tabs** (`Optics`, `Acoustic Strap`, `Spatial Sensors`) updates the spec grid with tabular technical metrics and ergonomic visuals.
  - Clicking **Learn More** or **750+ Reviews** scrolls directly to the corresponding section (`#experiences` / `#reviews`) with smooth focus feedback.
