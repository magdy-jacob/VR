'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenOrder: () => void;
}

const NAV_LINKS = [
  { label: 'Technology', href: '#technology' },
  { label: 'Explore', href: '#explore' },
  { label: 'Experiences', href: '#experiences' },
  { label: '3D', href: '#viewer' },
  { label: 'Compare', href: '#compare' },
  { label: 'About Us', href: '#about' },
];

export function Navbar({ onOpenOrder }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#ff7a26]/15 bg-[#070302]/82 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
          : 'bg-gradient-to-b from-[#070302]/85 via-[#070302]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-4 py-4 sm:px-6 md:px-10">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#faf4ee] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] rounded-md"
        >
          <span className="relative flex h-5 w-5 items-center justify-center rounded-[5px] border-2 border-[#ff7a26] transition-transform duration-200 group-hover:scale-105 shadow-[0_0_12px_rgba(255,122,38,0.35)]">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-[#fff1e0]" />
          </span>
          <span className="font-display text-base font-semibold tracking-tight">MetaLeaf</span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#c8afa2]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#faf4ee] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#ff7a26] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#faf4ee]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            className="touch-target-btn hidden sm:inline-flex items-center justify-center rounded-full border border-[#ff7a26]/45 bg-[#1a0a04]/70 px-5 py-2 text-xs font-medium text-[#faf4ee] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#ff7a26] hover:bg-[#ff7a26] hover:text-[#070302] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a26] cursor-pointer"
          >
            Get Started
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#ff7a26]/30 bg-[#140905]/80 text-[#faf4ee] transition-colors hover:bg-[#ff7a26]/20 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#ff7a26]/20 bg-[#0a0402]/95 px-6 py-5 backdrop-blur-2xl">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#e0cabe] transition-colors hover:text-[#ffb36b]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrder();
              }}
              className="touch-target-btn mt-3 w-full rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-3 text-xs font-semibold text-[#070302] transition-opacity hover:opacity-95 cursor-pointer"
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
