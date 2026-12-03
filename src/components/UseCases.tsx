'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Reveal } from './Reveal';

const CASES = [
  { id: 'architecture', title: 'Architecture & Interior Design', tag: 'Walk the plan', text: 'Step inside a building before it exists. Review layouts and light at full scale with your client.', img: '/images/usecases/architecture.webp', accent: '#ffb36b' },
  { id: 'gaming', title: 'Gaming & Entertainment', tag: 'Play inside it', text: 'Dual 4K panels at 120Hz put you inside the game, with 12ms passthrough when you need the room back.', img: '/images/usecases/gaming.webp', accent: '#ff7a26' },
  { id: 'industrial', title: 'Industrial Design & Engineering', tag: 'Inspect at 1:1', text: 'Review chassis and parts at full size and check tolerances before anyone cuts metal.', img: '/images/usecases/industrial.webp', accent: '#ffd8b0' },
  { id: 'production', title: 'Virtual Production & Creative Workflows', tag: 'Scout the set', text: 'Walk between real lighting rigs and virtual set extensions without lifting the visor.', img: '/images/usecases/production.webp', accent: '#ff9a4d' },
];

export function UseCases() {
  const [active, setActive] = useState<string>(CASES[0].id);
  return (
    <section id="use-cases" className="scroll-mt-20 relative border-t border-[#ff7a26]/15 bg-[#070302]/92 py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <Reveal className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#ff7a26]">Applications</p>
          <h2 className="font-display mt-3 text-4xl font-medium tracking-tight text-[#faf4ee] sm:text-5xl">One headset, four worlds</h2>
        </Reveal>
        <div className="flex flex-col gap-3 lg:h-[560px] lg:flex-row">
          {CASES.map((c, i) => {
            const open = active === c.id;
            return (
              <Reveal key={c.id} delay={i * 80} className={`min-w-0 transition-[flex] duration-500 ease-out lg:flex ${open ? 'lg:flex-[3.2]' : 'lg:flex-1'}`}>
                <article
                  tabIndex={0}
                  onMouseEnter={() => setActive(c.id)}
                  onFocus={() => setActive(c.id)}
                  onClick={() => setActive(c.id)}
                  aria-label={c.title}
                  className="group relative h-[280px] w-full cursor-pointer overflow-hidden rounded-3xl border border-[#ff7a26]/20 outline-none transition-colors duration-300 hover:border-[#ff7a26]/60 focus-visible:ring-2 focus-visible:ring-[#ffb36b] sm:h-[340px] lg:h-full"
                >
                  <Image src={c.img} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" loading="lazy" className={`object-cover transition-transform duration-700 ease-out ${open ? 'scale-105' : 'scale-100'}`} />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#070302] via-[#070302]/35 to-transparent" />
                  <div aria-hidden="true" className="absolute inset-0 mix-blend-soft-light transition-opacity duration-500" style={{ background: `radial-gradient(circle at 20% 80%, ${c.accent}55, transparent 60%)`, opacity: open ? 1 : 0.4 }} />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <p className="font-mono-tech truncate text-[10px] uppercase tracking-[0.18em]" style={{ color: c.accent }}>0{i + 1} · {c.tag}</p>
                    <h3 className={`font-display mt-2 break-words text-xl font-semibold leading-tight text-[#faf4ee] sm:text-2xl ${open ? "" : "lg:text-lg"}`}>{c.title}</h3>
                    <p className={`mt-2 max-w-md text-sm leading-relaxed text-[#d5bcb0] transition-all duration-500 ${open ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0 lg:max-h-0'} max-lg:max-h-32 max-lg:opacity-100`}>{c.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-[#93786a]">Illustrations are AI-generated concept art.</p>
      </div>
    </section>
  );
}
