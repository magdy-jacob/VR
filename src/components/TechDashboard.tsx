'use client';

import { useEffect, useRef, useState } from 'react';
import { CORE_SOLUTION_MODES } from '@/data/vrData';
import { Reveal } from './Reveal';

interface Stat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  note: string;
}

// All figures are taken from the existing site copy.
const STATS: Stat[] = [
  { value: 3840, suffix: ' px', label: 'Resolution per eye', note: '3840 × 3552 on twin 4K micro-OLED panels.' },
  { value: 120, suffix: ' Hz', label: 'Refresh rate', note: 'Foveated rendering keeps 120Hz across complex scenes.' },
  { value: 110, suffix: '°', label: 'Field of view', note: 'Diagonal, through custom pancake glass optics.' },
  { value: 12, suffix: ' ms', label: 'Passthrough latency', note: 'Full-color stereo passthrough from RGB depth cameras.' },
  { value: 380, suffix: ' g', label: 'Weight', note: 'Counter-weighted halo strap balances the visor.' },
  { value: 0.2, decimals: 1, suffix: ' mm', label: 'Hand tracking', note: 'Sub-millimeter tracking precision.' },
];

type NodeId = 'optics' | 'sensing' | 'compute' | 'link' | 'comfort';
const NODES: { id: NodeId; title: string; points: string[]; x: number; y: number }[] = [
  { id: 'optics', title: 'Optics', x: 50, y: 14, points: ['Twin 4K micro-OLED panels', 'Custom pancake glass optics', '110° diagonal field of view'] },
  { id: 'sensing', title: 'Sensing', x: 14, y: 52, points: ['Low-latency RGB depth cameras', 'Auto-IPD infrared eye tracking', 'Sub-millimeter 0.2mm hand tracking'] },
  { id: 'compute', title: 'Compute', x: 86, y: 52, points: ['Standalone GPU throughput', 'Magnesium vapor chamber cooling', 'Foveated rendering at 120Hz'] },
  { id: 'link', title: 'Link & software', x: 30, y: 88, points: ['OpenXR spatial runtime', 'Wi-Fi 7 wireless tethering', '256 GB or 512 GB NVMe storage'] },
  { id: 'comfort', title: 'Comfort', x: 70, y: 88, points: ['380g balanced chassis', 'Micro-ratchet rear tension dial', 'Breathable memory-knit cushion'] },
];

function Counter({ stat, run }: { stat: Stat; run: boolean }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(stat.value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setShown(stat.value * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, stat.value]);
  const text = stat.decimals ? shown.toFixed(stat.decimals) : Math.round(shown).toLocaleString('en-US');
  return (
    <span className="font-mono-tech" aria-label={`${stat.value}${stat.suffix}`}>
      <span aria-hidden="true">
        {text}
        {stat.suffix}
      </span>
    </span>
  );
}

export function TechDashboard() {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [run, setRun] = useState(false);
  const [node, setNode] = useState<NodeId>('optics');
  const [mode, setMode] = useState(CORE_SOLUTION_MODES[0].id);
  const active = NODES.find((n) => n.id === node) ?? NODES[0];
  const activeMode = CORE_SOLUTION_MODES.find((m) => m.id === mode) ?? CORE_SOLUTION_MODES[0];

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRun(true);
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="specs" className="scroll-mt-20 relative border-t border-[#ff7a26]/15 bg-[#070302]/92 py-20 lg:py-28">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-10">
        <Reveal className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#ff7a26]">Engineering</p>
          <h2 className="font-display mt-3 text-4xl font-medium tracking-tight text-[#faf4ee] sm:text-5xl">The numbers behind Prism</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#c8afa2]">Every figure on this dashboard comes from the Prism specification. Hover or focus a card or a part of the diagram for more.</p>
        </Reveal>

        <div ref={gridRef} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 60}>
              <div tabIndex={0} className="group relative h-full overflow-hidden rounded-2xl border border-[#ff7a26]/20 bg-[#120805]/85 p-4 outline-none transition-all duration-300 hover:-translate-y-1 hover:border-[#ff7a26]/60 focus-visible:border-[#ff7a26] focus-visible:ring-2 focus-visible:ring-[#ffb36b] sm:p-6">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#93786a]">{s.label}</p>
                <p className="font-display mt-3 text-3xl font-medium tracking-tight text-[#faf4ee] sm:text-4xl lg:text-[2.6rem]">
                  <Counter stat={s} run={run} />
                </p>
                <p className="mt-3 max-h-0 overflow-hidden text-xs leading-relaxed text-[#c8afa2] opacity-0 transition-all duration-300 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:max-h-24 group-focus-visible:opacity-100 max-sm:max-h-24 max-sm:opacity-100">{s.note}</p>
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#ff7a26] to-[#fff1e0] transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-5">
          {/* Architecture diagram */}
          <Reveal className="lg:col-span-3">
            <div className="h-full rounded-3xl border border-[#ff7a26]/20 bg-[#120805]/85 p-5 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-[#faf4ee]">Hardware architecture</h3>
              <div className="relative mx-auto mt-4 aspect-[16/11] w-full max-w-[640px]">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  {NODES.map((n) => (
                    <line key={n.id} x1="50" y1="50" x2={n.x} y2={n.y} stroke={n.id === node ? '#ff7a26' : 'rgba(255,122,38,0.22)'} strokeWidth={n.id === node ? 0.7 : 0.35} strokeDasharray={n.id === node ? '0' : '1.5 1.5'} vectorEffect="non-scaling-stroke" style={{ transition: 'stroke 0.3s' }} />
                  ))}
                </svg>
                <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-[#ff7a26] bg-[#1a0a04] shadow-[0_0_40px_rgba(255,122,38,0.35)] sm:h-20 sm:w-20">
                  <span className="font-display text-[11px] font-semibold uppercase tracking-[0.1em] text-[#fff1e0]">Prism</span>
                </div>
                {NODES.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onMouseEnter={() => setNode(n.id)}
                    onFocus={() => setNode(n.id)}
                    onClick={() => setNode(n.id)}
                    aria-pressed={n.id === node}
                    style={{ left: `${n.x}%`, top: `${n.y}%` }}
                    className={`touch-target-btn absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[11px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb36b] cursor-pointer sm:px-4 sm:text-xs ${
                      n.id === node ? 'border-[#ff7a26] bg-[#ff7a26] text-[#070302]' : 'border-[#ff7a26]/35 bg-[#120805] text-[#faf4ee] hover:border-[#ff7a26]'
                    }`}
                  >
                    {n.title}
                  </button>
                ))}
              </div>
              <div aria-live="polite" className="mt-5 rounded-2xl border border-white/8 bg-[#0c0503] p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#ff7a26]">{active.title}</p>
                <ul className="mt-2 grid gap-1.5 text-[13px] text-[#c8afa2] sm:grid-cols-3">
                  {active.points.map((p) => (
                    <li key={p} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#ff7a26]" />{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Progress indicators */}
          <Reveal className="lg:col-span-2" delay={90}>
            <div className="h-full rounded-3xl border border-[#ff7a26]/20 bg-[#120805]/85 p-5 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-[#faf4ee]">Performance profile</h3>
              <div role="tablist" aria-label="Performance area" className="mt-4 flex flex-wrap gap-2">
                {CORE_SOLUTION_MODES.map((m) => (
                  <button key={m.id} role="tab" type="button" aria-selected={m.id === mode} onClick={() => setMode(m.id)} className={`touch-target-btn rounded-full border px-3.5 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb36b] cursor-pointer ${m.id === mode ? 'border-[#ff7a26] bg-[#ff7a26] text-[#070302]' : 'border-[#ff7a26]/30 text-[#c8afa2] hover:text-[#faf4ee]'}`}>
                    {m.pillLabel}
                  </button>
                ))}
              </div>
              <div role="tabpanel" className="mt-6">
                <div className="flex items-end justify-between">
                  <p className="font-display text-xl text-[#faf4ee]">{activeMode.cardTitle}</p>
                  <p className="font-display text-4xl font-medium text-[#ffb36b]">{activeMode.percent}<span className="text-lg">%</span></p>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={activeMode.percent} aria-valuemin={0} aria-valuemax={100} aria-label={activeMode.cardTitle}>
                  <div className="h-full origin-left rounded-full bg-gradient-to-r from-[#ff7a26] to-[#fff1e0] transition-transform duration-700 ease-out" style={{ transform: `scaleX(${run ? activeMode.percent / 100 : 0})` }} />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#c8afa2]">{activeMode.cardDescription}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#93786a]">{activeMode.metricDetail}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
