'use client';

import Image from 'next/image';
import { useCallback, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Glasses, Lightbulb, Star, X } from 'lucide-react';
import { HERO_HOTSPOTS, HERO_IMAGES, type HotspotSpec } from '@/data/vrData';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';

interface HeroSectionProps {
  onOpenOrder: (edition?: 'prism-standard' | 'prism-pro') => void;
}

const MAN_FRAME_COUNT = 120;
const getManFrameUrl = (frameIndex: number) =>
  `/sequences/man/ezgif-frame-${String(frameIndex).padStart(3, '0')}.jpg`;

export function HeroSection({ onOpenOrder }: HeroSectionProps) {
  const [activeHotspot, setActiveHotspot] = useState<'prism-strap' | 'ultramodern-visor' | null>(
    null
  );

  const heroTrackRef = useRef<HTMLDivElement | null>(null);
  const futureWordRef = useRef<HTMLDivElement | null>(null);
  const visionWordRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const frameReadoutRef = useRef<HTMLSpanElement | null>(null);
  const scrollPromptRef = useRef<HTMLDivElement | null>(null);

  const lastFrameRef = useRef<number>(-1);

  const selectedSpec: HotspotSpec | null = activeHotspot ? HERO_HOTSPOTS[activeHotspot] : null;

  const toggleHotspot = (id: 'prism-strap' | 'ultramodern-visor') => {
    setActiveHotspot((prev) => (prev === id ? null : id));
  };

  const handleHeroProgress = useCallback((progress: number, frameOneBased: number) => {
    if (futureWordRef.current) {
      const shiftX = -(progress * 28);
      futureWordRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
    }
    if (visionWordRef.current) {
      const shiftX = progress * 28;
      visionWordRef.current.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress).toFixed(4)})`;
    }
    if (scrollPromptRef.current) {
      const cueOpacity = Math.max(0, 1 - progress * 5.5);
      scrollPromptRef.current.style.opacity = cueOpacity.toFixed(3);
    }
    if (frameReadoutRef.current && frameOneBased !== lastFrameRef.current) {
      lastFrameRef.current = frameOneBased;
      frameReadoutRef.current.textContent = `${String(frameOneBased).padStart(3, '0')} / ${MAN_FRAME_COUNT}`;
    }
  }, []);

  return (
    <section id="top" className="relative w-full bg-[#070302]">
      {/* Tall Scroll Track for the 120-Frame Man Sequence */}
      <div ref={heroTrackRef} className="relative h-[260vh] sm:h-[300vh] lg:h-[340vh] w-full">
        {/* Sticky Full-Viewport Stage */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Warm Obsidian-Amber Atmospheric Studio Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 ambient-ember-stage" />

          {/* Layer 0: Scroll-Scrubbed Man Sequence Canvas (120 Frames) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <ScrollSequenceCanvas
              frameCount={MAN_FRAME_COUNT}
              getFrameUrl={getManFrameUrl}
              scrollContainerRef={heroTrackRef}
              reducedMotionFrame={30}
              fitMode="smart"
              onProgressUpdate={handleHeroProgress}
              ariaLabel="Portrait of a person wearing the glowing amber MetaLeaf Prism VR headset turning with scroll"
              className="h-full w-full sequence-radial-mask will-change-transform"
            />
          </div>

          {/* Edge Scrims for Display Typography Legibility Over Glowing Studio Frames */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_72%_at_50%_46%,transparent_34%,rgba(7,3,2,0.72)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#070302]/85 via-[#070302]/35 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070302] via-[#070302]/65 to-transparent"
          />

          {/* Layer 1: Split Oversized Display Typography ("FUTURE" top-left / "VISION" bottom-right) */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 mx-auto h-full max-w-[1380px] px-4 sm:px-6 md:px-10 select-none"
          >
            <div
              ref={futureWordRef}
              className="absolute left-4 sm:left-6 md:left-10 top-[14%] sm:top-[15%] lg:top-[14%] will-change-transform"
            >
              <span className="font-display block text-[clamp(3.25rem,min(14vw,20vh),10.75rem)] font-semibold leading-[0.86] tracking-[-0.03em] text-[#faf4ee]/92 drop-shadow-[0_12px_36px_rgba(7,3,2,0.85)]">
                FUTURE
              </span>
            </div>

            <div
              ref={visionWordRef}
              className="absolute right-4 sm:right-6 md:right-10 bottom-[16%] sm:bottom-[15%] lg:bottom-[16%] will-change-transform"
            >
              <span className="font-display block bg-gradient-to-r from-[#faf4ee] via-[#ffd7ad] to-[#ff7a26] bg-clip-text text-[clamp(3.25rem,min(14vw,20vh),10.75rem)] font-semibold leading-[0.86] tracking-[-0.03em] text-transparent drop-shadow-[0_12px_36px_rgba(7,3,2,0.85)]">
                VISION
              </span>
            </div>
          </div>

          {/* Layer 2: Desktop Interactive Callout Connectors + Hotspot Cards */}
          <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
            {/* Center Connector Lines & Anchor Dots (Desktop lg+) */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2">
              <svg
                viewBox="0 0 540 540"
                className="h-full w-full overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <polyline
                  points="170,270 70,382 -145,382"
                  stroke={
                    activeHotspot === 'prism-strap' ? '#ff9c42' : 'rgba(255, 179, 107, 0.45)'
                  }
                  strokeWidth={activeHotspot === 'prism-strap' ? '1.75' : '1'}
                  className="transition-all duration-200"
                />
                <polyline
                  points="360,228 645,228"
                  stroke={
                    activeHotspot === 'ultramodern-visor'
                      ? '#ff9c42'
                      : 'rgba(255, 179, 107, 0.45)'
                  }
                  strokeWidth={activeHotspot === 'ultramodern-visor' ? '1.75' : '1'}
                  className="transition-all duration-200"
                />
              </svg>

              {/* Left Anchor Dot */}
              <button
                type="button"
                onClick={() => toggleHotspot('prism-strap')}
                aria-label="Inspect Prism VR Headset Concept strap and audio specifications"
                className="pointer-events-auto absolute left-[31.5%] top-[50%] -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-[#ffb36b]/55 bg-[#1a0b05]/65 backdrop-blur-sm transition-transform duration-150 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] cursor-pointer"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    activeHotspot === 'prism-strap'
                      ? 'bg-[#fff1e0] shadow-[0_0_14px_#ff7a26]'
                      : 'bg-[#ff9c42]'
                  }`}
                />
              </button>

              {/* Right Anchor Dot */}
              <button
                type="button"
                onClick={() => toggleHotspot('ultramodern-visor')}
                aria-label="Inspect Ultramodern Set of VR optical visor specifications"
                className="pointer-events-auto absolute left-[66.6%] top-[42.2%] -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border border-[#ffb36b]/55 bg-[#1a0b05]/65 backdrop-blur-sm transition-transform duration-150 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] cursor-pointer"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    activeHotspot === 'ultramodern-visor'
                      ? 'bg-[#fff1e0] shadow-[0_0_14px_#ff7a26]'
                      : 'bg-[#ff9c42]'
                  }`}
                />
              </button>
            </div>

            {/* Bottom-Left Callout Card ("PRISM VR HEADSET CONCEPT") */}
            <button
              type="button"
              onClick={() => toggleHotspot('prism-strap')}
              className="pointer-events-auto hidden lg:flex absolute left-6 xl:left-10 bottom-[18%] z-30 items-center gap-4 text-left group transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] rounded-xl cursor-pointer"
            >
              <div
                className={`relative h-[78px] w-[108px] overflow-hidden rounded-xl border bg-[#120805]/90 p-1.5 backdrop-blur-md transition-colors duration-150 ${
                  activeHotspot === 'prism-strap'
                    ? 'border-[#ff9c42] shadow-[0_0_24px_rgba(255,122,38,0.28)]'
                    : 'border-[#ff7a26]/25 group-hover:border-[#ff9c42]/60'
                }`}
              >
                <Image
                  src={HERO_IMAGES.prismStrap}
                  alt="Prism VR ergonomic acoustic halo strap"
                  width={160}
                  height={90}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>
              <div className="max-w-[140px]">
                <p className="text-[11px] font-medium uppercase leading-snug tracking-[0.06em] text-[#e7d5ca] group-hover:text-[#fff1e0]">
                  PRISM VR
                  <br />
                  HEADSET
                  <br />
                  CONCEPT
                </p>
                <span
                  className={`mt-2 block h-[1px] transition-all duration-200 ${
                    activeHotspot === 'prism-strap'
                      ? 'w-14 bg-[#ff7a26]'
                      : 'w-8 bg-[#ff9c42]/45 group-hover:w-12'
                  }`}
                />
              </div>
            </button>

            {/* Top-Right Callout Card ("ULTRAMODERN SET OF VR") */}
            <button
              type="button"
              onClick={() => toggleHotspot('ultramodern-visor')}
              className="pointer-events-auto hidden lg:flex absolute right-6 xl:right-10 top-[29%] z-30 items-center gap-4 text-right group transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] rounded-xl cursor-pointer"
            >
              <div className="max-w-[130px]">
                <p className="text-[11px] font-medium uppercase leading-snug tracking-[0.06em] text-[#e7d5ca] group-hover:text-[#fff1e0]">
                  ULTRAMODERN
                  <br />
                  SET
                  <br />
                  OF VR
                </p>
                <span
                  className={`ml-auto mt-2 block h-[1px] transition-all duration-200 ${
                    activeHotspot === 'ultramodern-visor'
                      ? 'w-14 bg-[#ff7a26]'
                      : 'w-8 bg-[#ff9c42]/45 group-hover:w-12'
                  }`}
                />
              </div>
              <div
                className={`relative h-[78px] w-[108px] overflow-hidden rounded-xl border bg-[#120805]/90 p-1.5 backdrop-blur-md transition-colors duration-150 ${
                  activeHotspot === 'ultramodern-visor'
                    ? 'border-[#ff9c42] shadow-[0_0_24px_rgba(255,122,38,0.28)]'
                    : 'border-[#ff7a26]/25 group-hover:border-[#ff9c42]/60'
                }`}
              >
                <Image
                  src={HERO_IMAGES.ultramodernVisor}
                  alt="Ultramodern curved amber glass VR visor"
                  width={160}
                  height={90}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>
            </button>
          </div>

          {/* Layer 3: Scroll Telemetry HUD + Initial Scroll Cue */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 sm:bottom-7 z-20 mx-auto flex max-w-[1380px] items-end justify-between px-4 sm:px-6 md:px-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#ff7a26]/25 bg-[#120805]/75 px-3.5 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#ff7a26] ember-pulse" />
              <span className="hidden whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.14em] text-[#d5bcb0] sm:inline">
                Portrait Sequence
              </span>
              <span
                ref={frameReadoutRef}
                className="font-mono-tech whitespace-nowrap text-[11px] font-medium text-[#ffb36b]"
              >
                001 / {MAN_FRAME_COUNT}
              </span>
              <div className="hidden sm:block h-1 w-16 overflow-hidden rounded-full bg-white/10">
                <div
                  ref={progressBarRef}
                  style={{ transform: 'scaleX(0.02)' }}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#ff7a26] to-[#fff1e0]"
                />
              </div>
            </div>

            <div
              ref={scrollPromptRef}
              className="flex items-center gap-2 rounded-full border border-[#ffb36b]/25 bg-[#120805]/75 px-3.5 py-2 text-[11px] font-medium text-[#faf4ee] backdrop-blur-md transition-opacity"
            >
              <span>Scroll to animate</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#ff7a26] animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Hotspot Floating Detail Card */}
      {selectedSpec && (
        <div
          role="region"
          aria-label={selectedSpec.shortTitle}
          className="fixed bottom-16 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-[#ff7a26]/35 bg-[#120805]/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:bottom-8 sm:right-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono-tech text-[11px] text-[#ffb36b]">
                {selectedSpec.metric}
              </span>
              <h3 className="font-display mt-0.5 text-base font-semibold text-[#faf4ee]">
                {selectedSpec.shortTitle}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveHotspot(null)}
              aria-label="Close hardware specification"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#c8afa2] transition-colors hover:bg-[#ff7a26]/15 hover:text-[#faf4ee] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[#d9c4b8]">{selectedSpec.summary}</p>
          <ul className="mt-3 space-y-1.5 border-t border-[#ff7a26]/15 pt-3">
            {selectedSpec.specs.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-[#faf4ee]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff7a26] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setActiveHotspot(null);
              onOpenOrder('prism-standard');
            }}
            className="touch-target-btn mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#ff7a26] py-2.5 text-xs font-semibold text-[#070302] shadow-[0_8px_24px_rgba(255,122,38,0.28)] transition-all hover:bg-[#ff944d] cursor-pointer"
          >
            <span>Configure Headset</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Settled Hero Exit Bridge: Mobile Switchers + Notched 3-Column Bottom Strip */}
      <div className="relative z-30 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10 -mt-6 lg:-mt-14 pb-16">
        {/* Mobile / Tablet Compact Callout Switchers */}
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:hidden">
          {(['prism-strap', 'ultramodern-visor'] as const).map((id) => {
            const item = HERO_HOTSPOTS[id];
            const isSelected = activeHotspot === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleHotspot(id)}
                className={`touch-target-btn flex items-center gap-3.5 rounded-xl border p-3 text-left transition-colors backdrop-blur-md cursor-pointer ${
                  isSelected
                    ? 'border-[#ff7a26]/65 bg-[#1b0c06]/90'
                    : 'border-[#ff7a26]/20 bg-[#110805]/85 hover:border-[#ff7a26]/40'
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.shortTitle}
                  width={160}
                  height={90}
                  className="h-14 w-20 rounded-lg object-cover bg-[#070302] shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#ffb36b]">
                    {item.metric}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#faf4ee] truncate">
                    {item.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Layer 3: Notched 3-Column Bottom Strip */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-4 items-stretch">
          {/* Left Wing Card */}
          <div className="lg:col-span-4 rounded-2xl lg:rounded-r-none border border-[#ff7a26]/18 bg-[#100805]/95 notch-card-left p-6 sm:p-7 flex flex-col justify-between backdrop-blur-xl">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ff7a26]/25 bg-[#ff7a26]/10 text-[#ffb36b]">
                <Glasses className="h-4 w-4" />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ff7a26]/25 bg-[#ff7a26]/10 text-[#ffb36b]">
                <Lightbulb className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-6 lg:pr-6">
              <p className="font-display text-base sm:text-[17px] font-medium leading-snug text-[#faf4ee]">
                Empowering Studios With
                <br />
                Next-Generation Spatial Optics.
              </p>
              <a
                href="#technology"
                className="mt-4 inline-block border-b border-[#ff7a26]/50 pb-0.5 text-xs font-medium text-[#ffb36b] transition-colors hover:border-[#fff1e0] hover:text-[#fff1e0]"
              >
                Explore Hardware Roadmap
              </a>
            </div>
          </div>

          {/* Center Trapezoid Card with Overlapping "Buy Now $600" Pill CTA */}
          <div className="lg:col-span-4 relative flex flex-col">
            <div className="relative z-20 flex justify-center -mb-5 lg:-mt-5 lg:-mb-5">
              <button
                type="button"
                onClick={() => onOpenOrder('prism-standard')}
                className="touch-target-btn inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ff7a26] via-[#ff9242] to-[#ffb36b] px-7 py-2.5 text-xs font-semibold text-[#070302] shadow-[0_12px_34px_rgba(255,122,38,0.42)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff1e0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070302] cursor-pointer"
              >
                <span className="font-mono-tech">Buy Now $600</span>
              </button>
            </div>

            <div className="flex-1 rounded-2xl lg:rounded-none border border-[#ff7a26]/25 bg-[#150a06]/95 notch-card-center px-6 pt-10 pb-7 sm:px-9 flex flex-col items-center justify-center text-center backdrop-blur-xl">
              <h1 className="font-display text-2xl sm:text-[26px] font-semibold leading-tight tracking-tight text-[#faf4ee] [text-wrap:balance]">
                Discover Advanced VR Innovation
              </h1>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#c8afa2]">
                Step into radiant virtual worlds and experience standalone 4K optics built in
                obsidian carbon and molten amber.
              </p>
            </div>
          </div>

          {/* Right Wing Card (4.9 · Avatars · 750+ Reviews) */}
          <a
            href="#reviews"
            className="lg:col-span-4 group rounded-2xl lg:rounded-l-none border border-[#ff7a26]/18 bg-[#100805]/95 notch-card-right p-6 sm:p-7 lg:pl-10 flex flex-col justify-between transition-colors hover:border-[#ff7a26]/45 backdrop-blur-xl"
          >
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-[#ff7a26] text-[#ff7a26]" />
              <span className="font-mono-tech text-lg font-semibold text-[#faf4ee]">4.9</span>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <div className="flex -space-x-2.5 shrink-0">
                {[
                  { src: HERO_IMAGES.avatarMarcus, alt: 'Marcus Vance' },
                  { src: HERO_IMAGES.avatarElena, alt: 'Elena Rostova' },
                  { src: HERO_IMAGES.avatarKenji, alt: 'Kenji Sato' },
                ].map((avatar) => (
                  <Image
                    key={avatar.alt}
                    src={avatar.src}
                    alt={avatar.alt}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-[#100805] object-cover"
                  />
                ))}
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono-tech text-2xl font-semibold tracking-tight text-[#faf4ee]">
                  750+
                </span>
                <span className="text-xs text-[#c8afa2] group-hover:text-[#faf4ee] transition-colors">
                  Reviews
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#c8afa2]">
              Trusted by industrial architects and spatial teams worldwide.
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
