'use client';

import Image from 'next/image';
import { useEffect, useState, type FormEvent } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { EDITION_TIERS, HERO_IMAGES } from '@/data/vrData';

interface OrderDrawerProps {
  open: boolean;
  initialEdition: 'prism-standard' | 'prism-pro';
  onClose: () => void;
}

export function OrderDrawer({ open, initialEdition, onClose }: OrderDrawerProps) {
  const [editionId, setEditionId] = useState<'prism-standard' | 'prism-pro'>(initialEdition);
  const [storage, setStorage] = useState<'256GB' | '512GB'>(
    initialEdition === 'prism-pro' ? '512GB' : '256GB'
  );
  const [fit, setFit] = useState<'Standard' | 'Wide'>('Standard');
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activeTier = EDITION_TIERS.find((t) => t.id === editionId) ?? EDITION_TIERS[0];
  const storageUpgrade = editionId === 'prism-standard' && storage === '512GB' ? 100 : 0;
  const unitPrice = activeTier.price + storageUpgrade;
  const totalPrice = unitPrice * quantity;

  const handleReserve = (e: FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Enter a valid email address for your reservation receipt.');
      return;
    }
    setError('');
    const code = `ML-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(code);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Configure MetaLeaf Prism VR"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#ff7a26]/25 bg-[#0e0604] p-6 sm:p-8 text-[#faf4ee]"
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#ff7a26]/15 pb-5">
            <div>
              <p className="text-xs text-[#ffb36b]">Hardware Configurator</p>
              <h2 className="font-display text-xl font-semibold text-[#faf4ee]">
                Reserve MetaLeaf Prism
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order configurator"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#c8afa2] hover:bg-[#ff7a26]/15 hover:text-[#faf4ee] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {orderRef ? (
            <div className="mt-10 rounded-2xl border border-[#ff7a26]/30 bg-[#070302]/80 p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ff7a26] text-[#070302]">
                <Check className="h-5 w-5" />
              </span>
              <p className="font-mono-tech mt-4 text-xs text-[#ffb36b]">Reservation {orderRef}</p>
              <h3 className="font-display mt-1 text-xl font-semibold text-[#faf4ee]">
                Your {activeTier.name} is reserved
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#c8afa2]">
                Confirmation details for {quantity}× {activeTier.name} ({storage}, {fit} fit) have
                been queued for <span className="text-[#faf4ee]">{email}</span>.
              </p>
              <p className="font-mono-tech mt-5 text-2xl font-semibold text-[#faf4ee]">
                ${totalPrice.toLocaleString()}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderRef(null);
                  onClose();
                }}
                className="touch-target-btn mt-6 w-full rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-2.5 text-xs font-semibold text-[#070302] hover:opacity-95 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleReserve} className="mt-6 space-y-6">
              {/* Product Thumbnail Header */}
              <div className="flex items-center gap-4 rounded-xl border border-[#ff7a26]/20 bg-[#070302]/85 p-3.5">
                <Image
                  src={
                    editionId === 'prism-pro'
                      ? HERO_IMAGES.ultramodernVisor
                      : HERO_IMAGES.prismStrap
                  }
                  alt={activeTier.name}
                  width={128}
                  height={72}
                  className="h-16 w-22 rounded-lg object-cover"
                />
                <div>
                  <p className="font-display text-sm font-semibold text-[#faf4ee]">
                    {activeTier.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#c8afa2]">Ships within 5 business days</p>
                </div>
              </div>

              {/* Edition Selector */}
              <div>
                <p className="text-xs font-medium text-[#e0cabe]">Edition</p>
                <div className="mt-2 grid grid-cols-1 gap-2.5">
                  {EDITION_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setEditionId(tier.id);
                        if (tier.id === 'prism-pro') setStorage('512GB');
                      }}
                      className={`touch-target-btn flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                        editionId === tier.id
                          ? 'border-[#ff7a26] bg-[#ff7a26]/10'
                          : 'border-[#ff7a26]/20 bg-[#070302] hover:border-[#ff7a26]/45'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#faf4ee]">{tier.name}</p>
                        <p className="text-[11px] text-[#c8afa2]">{tier.storageDefault}</p>
                      </div>
                      <span className="font-mono-tech text-sm font-semibold text-[#ffb36b]">
                        ${tier.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Storage Selector */}
              <div>
                <p className="text-xs font-medium text-[#e0cabe]">Onboard Storage</p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(['256GB', '512GB'] as const).map((cap) => {
                    const disabled = editionId === 'prism-pro' && cap === '256GB';
                    const active = storage === cap;
                    return (
                      <button
                        key={cap}
                        type="button"
                        disabled={disabled}
                        onClick={() => setStorage(cap)}
                        className={`touch-target-btn rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                          active
                            ? 'border-[#ff7a26] bg-[#ff7a26] text-[#070302]'
                            : 'border-[#ff7a26]/20 bg-[#070302] text-[#e0cabe] hover:border-[#ff7a26]/45'
                        }`}
                      >
                        <span className="font-mono-tech">{cap}</span>
                        {editionId === 'prism-standard' && cap === '512GB' && ' (+$100)'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Facial Interface Fit */}
              <div>
                <p className="text-xs font-medium text-[#e0cabe]">Facial Interface Fit</p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  {(['Standard', 'Wide'] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFit(option)}
                      className={`touch-target-btn rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                        fit === option
                          ? 'border-[#ff7a26] bg-[#ff7a26] text-[#070302]'
                          : 'border-[#ff7a26]/20 bg-[#070302] text-[#e0cabe] hover:border-[#ff7a26]/45'
                      }`}
                    >
                      {option} Cushion
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between rounded-xl border border-[#ff7a26]/20 bg-[#070302] px-4 py-2.5">
                <span className="text-xs font-medium text-[#e0cabe]">Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#e0cabe] hover:bg-[#ff7a26]/15 cursor-pointer"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="font-mono-tech w-5 text-center text-sm font-semibold text-[#faf4ee]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ff7a26]/25 text-[#e0cabe] hover:bg-[#ff7a26]/15 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="order-email" className="block text-xs font-medium text-[#e0cabe]">
                  Confirmation Email
                </label>
                <input
                  id="order-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302] px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                />
                {error && (
                  <p role="alert" className="mt-1.5 text-xs text-[#ffb36b]">
                    {error}
                  </p>
                )}
              </div>

              <div className="border-t border-[#ff7a26]/15 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-[#c8afa2]">Total Due on Dispatch</span>
                  <span className="font-mono-tech text-2xl font-semibold text-[#faf4ee]">
                    ${totalPrice.toLocaleString()}
                  </span>
                </div>
                <button
                  type="submit"
                  className="touch-target-btn mt-4 w-full rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-3 text-xs font-semibold text-[#070302] shadow-[0_10px_28px_rgba(255,122,38,0.3)] transition-opacity hover:opacity-95 cursor-pointer"
                >
                  Complete Reservation
                </button>
              </div>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
}
