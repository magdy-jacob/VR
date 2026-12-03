'use client';

import { useEffect, useState } from 'react';
import { preloadAllSequenceImages } from '@/lib/imagePreloader';

export function VrPreloader() {
  const [loaded, setLoaded] = useState(0);
  const [total, setTotal] = useState(365);
  const [isDone, setIsDone] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    let active = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    preloadAllSequenceImages((currentLoaded, currentTotal) => {
      if (!active) return;
      setLoaded(currentLoaded);
      setTotal(currentTotal);
    }).then(() => {
      if (!active) return;
      setIsDone(true);
      document.body.style.overflow = prevOverflow;
    });

    return () => {
      active = false;
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (!isDone) return;
    const timer = window.setTimeout(() => {
      setIsUnmounted(true);
    }, 750);
    return () => window.clearTimeout(timer);
  }, [isDone]);

  if (isUnmounted) return null;

  const percent = total > 0 ? Math.min(100, Math.round((loaded / total) * 100)) : 0;

  return (
    <div
      aria-live="polite"
      aria-label="Loading MetaLeaf Prism VR experience"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070302] text-[#faf4ee] transition-opacity duration-700 ease-out ${
        isDone ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Ambient molten-amber radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e89c5b]/12 blur-[120px]" />
        <div className="absolute left-1/2 top-1/2 h-[220px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffaa5a]/15 blur-[70px] animate-pulse" />
      </div>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6">
        {/* VR Headset SVG */}
        <div className="relative mb-8 flex items-center justify-center">
          <svg
            viewBox="0 0 260 130"
            className="h-28 w-56 drop-shadow-[0_0_28px_rgba(232,156,91,0.35)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="vrVisorGrad" x1="24" y1="24" x2="236" y2="106" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1e130d" />
                <stop offset="50%" stopColor="#2c1910" />
                <stop offset="100%" stopColor="#140b07" />
              </linearGradient>
              <linearGradient id="vrAmberRim" x1="20" y1="20" x2="240" y2="110" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffaa5a" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#e89c5b" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ffaa5a" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="vrLensGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffaa5a" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#e89c5b" stopOpacity="0.15" />
              </linearGradient>
              <clipPath id="visorClip">
                <path d="M36 42C36 30.9543 44.9543 22 56 22H204C215.046 22 224 30.9543 224 42V76C224 91.464 211.464 104 196 104H162.5C154.5 104 148 98 142 91.5C137.5 86.6 134 84 130 84C126 84 122.5 86.6 118 91.5C112 98 105.5 104 97.5 104H64C48.536 104 36 91.464 36 76V42Z" />
              </clipPath>
            </defs>

            {/* Side strap arms */}
            <path
              d="M36 52H18C12.4772 52 8 56.4772 8 62V68C8 73.5228 12.4772 78 18 78H36"
              stroke="#e89c5b"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M224 52H242C247.523 52 252 56.4772 252 62V68C252 73.5228 247.523 78 242 78H224"
              stroke="#e89c5b"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Main visor shell */}
            <path
              d="M36 42C36 30.9543 44.9543 22 56 22H204C215.046 22 224 30.9543 224 42V76C224 91.464 211.464 104 196 104H162.5C154.5 104 148 98 142 91.5C137.5 86.6 134 84 130 84C126 84 122.5 86.6 118 91.5C112 98 105.5 104 97.5 104H64C48.536 104 36 91.464 36 76V42Z"
              fill="url(#vrVisorGrad)"
              stroke="url(#vrAmberRim)"
              strokeWidth="2.5"
            />

            {/* Inner glowing optical lenses */}
            <g clipPath="url(#visorClip)">
              <rect
                x="52"
                y="40"
                width="62"
                height="40"
                rx="16"
                fill="url(#vrLensGlow)"
                fillOpacity="0.22"
                stroke="#ffaa5a"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <rect
                x="146"
                y="40"
                width="62"
                height="40"
                rx="16"
                fill="url(#vrLensGlow)"
                fillOpacity="0.22"
                stroke="#ffaa5a"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />

              {/* Animated light sweep across the visor */}
              <rect
                x="-60"
                y="10"
                width="46"
                height="110"
                fill="#ffaa5a"
                fillOpacity="0.14"
                transform="skewX(-20)"
              >
                <animate
                  attributeName="x"
                  from="-70"
                  to="290"
                  dur="2.2s"
                  repeatCount="indefinite"
                />
              </rect>
            </g>

            {/* Center bridge sensor dot */}
            <circle cx="130" cy="34" r="2.5" fill="#ffaa5a">
              <animate
                attributeName="opacity"
                values="0.35;1;0.35"
                dur="1.6s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>

        {/* Brand & status */}
        <div className="mb-5 text-center">
          <p className="font-mono text-[11px] tracking-[0.32em] text-[#e89c5b] uppercase">
            MetaLeaf · Prism VR
          </p>
          <h2 className="mt-1.5 text-lg font-medium tracking-tight text-[#faf4ee]">
            Calibrating Spatial Optics
          </h2>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-xs">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#faf4ee]/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#e89c5b] to-[#ffaa5a] transition-[width] duration-150 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-xs text-[#faf4ee]/65">
            <span>
              {loaded} / {total} frames
            </span>
            <span className="text-[#ffaa5a] font-semibold">{percent}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
