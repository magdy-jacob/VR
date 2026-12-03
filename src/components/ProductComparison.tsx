'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Minus, Sparkles } from 'lucide-react';
import { EDITION_TIERS } from '@/data/vrData';
import { Reveal } from './Reveal';

type Edition = 'prism-standard' | 'prism-pro';

interface Row {
  label: string;
  standard: string | null;
  pro: string | null;
}

// Every value below comes from the existing edition data and spec copy on this site.
const ROWS: Row[] = [
  { label: 'Display', standard: 'Dual 4K micro-OLED, 3840 × 3552 per eye @ 120Hz', pro: 'Dual 4K micro-OLED, 3840 × 3552 per eye @ 120Hz' },
  { label: 'Passthrough', standard: '12ms full-color stereo', pro: '12ms full-color stereo' },
  { label: 'Weight', standard: '380g balanced halo strap', pro: '380g balanced halo strap' },
  { label: 'Storage', standard: '256 GB NVMe', pro: '512 GB NVMe' },
  { label: 'Wireless link', standard: null, pro: 'Dedicated Wi-Fi 7 low-latency bridge' },
  { label: 'In the box', standard: null, pro: 'Hard-shell studio travel case and spare magnetic face cushion' },
  { label: 'Software', standard: null, pro: '1-year MetaLeaf Enterprise MDM and OpenXR Studio Seat' },
];

interface ProductComparisonProps {
  onOpenOrder: (edition?: Edition) => void;
}

export function ProductComparison({ onOpenOrder }: ProductComparisonProps) {
  const [diffOnly, setDiffOnly] = useState(false);
  const [hovered, setHovered] = useState<Edition | null>(null);
  const rows = diffOnly ? ROWS.filter((r) => r.standard !== r.pro) : ROWS;

  return (
    <section id="compare" className="scroll-mt-20 relative border-t border-[#ff7a26]/15 bg-[#070302]/92 py-20 lg:py-28">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-10">
        <Reveal className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#ff7a26]">Configure</p>
            <h2 className="font-display mt-3 text-4xl font-medium tracking-tight text-[#faf4ee] sm:text-5xl">Choose your Prism</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#c8afa2]">Same optics and same weight. Pro Studio adds the link, the kit and the software seat.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={diffOnly}
            onClick={() => setDiffOnly((v) => !v)}
            className="touch-target-btn inline-flex w-fit items-center gap-3 rounded-full border border-[#ff7a26]/30 bg-[#120805]/80 px-4 py-2.5 text-xs font-medium text-[#faf4ee] transition-colors hover:border-[#ff7a26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb36b] cursor-pointer"
          >
            <span className={`relative h-5 w-9 rounded-full transition-colors ${diffOnly ? 'bg-[#ff7a26]' : 'bg-white/15'}`}>
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-[#fff1e0] transition-all ${diffOnly ? 'left-[18px]' : 'left-0.5'}`} />
            </span>
            Show differences only
          </button>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {EDITION_TIERS.map((tier, i) => {
            const isPro = tier.id === 'prism-pro';
            const dim = hovered && hovered !== tier.id;
            return (
              <Reveal key={tier.id} delay={i * 90}>
                <article
                  onMouseEnter={() => setHovered(tier.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocusCapture={() => setHovered(tier.id)}
                  onBlurCapture={() => setHovered(null)}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 sm:p-8 ${
                    isPro
                      ? 'border-[#ff7a26]/55 bg-gradient-to-b from-[#2a1006]/90 to-[#120805]/90 shadow-[0_0_60px_rgba(255,122,38,0.12)]'
                      : 'border-[#ff7a26]/20 bg-[#120805]/85'
                  } ${dim ? 'scale-[0.985] opacity-70' : 'hover:-translate-y-1 hover:border-[#ff7a26]/70'}`}
                >
                  <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#ff7a26]/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-60" />
                  <div className="relative flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-[#faf4ee]">{tier.name}</h3>
                    {tier.recommended && (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ff7a26] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#070302]">
                        <Sparkles className="h-3 w-3" aria-hidden="true" /> Recommended
                      </span>
                    )}
                  </div>
                  <p className="relative mt-2 text-sm leading-relaxed text-[#c8afa2]">{tier.tagline}</p>
                  <p className="relative mt-6 flex items-baseline gap-1">
                    <span className="font-display text-5xl font-medium tracking-tight text-[#faf4ee]">${tier.price}</span>
                    <span className="text-xs text-[#93786a]">concept price</span>
                  </p>

                  <dl className="relative mt-6 flex-1 divide-y divide-white/8 border-y border-white/8">
                    {rows.map((r) => {
                      const v = isPro ? r.pro : r.standard;
                      return (
                        <div key={r.label} className="grid grid-cols-[96px_1fr] items-start gap-3 py-3 text-[13px] sm:grid-cols-[110px_1fr]">
                          <dt className="text-[#93786a]">{r.label}</dt>
                          <dd className={`flex items-start gap-2 ${v ? 'text-[#faf4ee]' : 'text-[#6e5a50]'}`}>
                            {v ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff7a26]" aria-hidden="true" /> : <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                            <span>{v ?? 'Not included'}</span>
                          </dd>
                        </div>
                      );
                    })}
                  </dl>

                  <button
                    type="button"
                    data-magnetic
                    onClick={() => onOpenOrder(tier.id)}
                    className={`touch-target-btn relative mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb36b] cursor-pointer ${
                      isPro ? 'bg-[#ff7a26] text-[#070302] hover:bg-[#ffb36b]' : 'border border-[#ff7a26]/50 text-[#faf4ee] hover:bg-[#ff7a26] hover:text-[#070302]'
                    }`}
                  >
                    Configure {tier.name}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
