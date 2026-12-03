"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  Star,
  UserCheck,
} from "lucide-react";
import {
  CORE_SOLUTION_MODES,
  CUSTOMER_REVIEWS,
  EDITION_TIERS,
  ROADMAP_MILESTONES,
} from "@/data/vrData";
import { ScrollSequenceCanvas } from "./ScrollSequenceCanvas";
import { ProductViewer3D } from "./ProductViewer3D";
import { ProductComparison } from "./ProductComparison";
import { TechDashboard } from "./TechDashboard";
import { UseCases } from "./UseCases";
import { Reveal } from "./Reveal";

interface LandingSectionsProps {
  onOpenOrder: (edition?: "prism-standard" | "prism-pro") => void;
}

const VR_FRAME_COUNT = 238;
const getVrFrameUrl = (frameIndex: number) =>
  `/sequences/vr/ezgif-frame-${String(frameIndex).padStart(3, "0")}.jpg`;

export function LandingSections({ onOpenOrder }: LandingSectionsProps) {
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>("m2");
  const [activeCoreModeId, setActiveCoreModeId] = useState<
    "optics" | "tracking" | "compute"
  >("optics");
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoCompany, setDemoCompany] = useState("");
  const [demoTeamSize, setDemoTeamSize] = useState("5–20 headsets");
  const [demoError, setDemoError] = useState("");
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  const lowerWrapperRef = useRef<HTMLDivElement | null>(null);
  const vrFrameReadoutRef = useRef<HTMLSpanElement | null>(null);
  const vrProgressBarRef = useRef<HTMLDivElement | null>(null);
  const lastVrFrameRef = useRef<number>(-1);

  const selectedMilestone =
    ROADMAP_MILESTONES.find((m) => m.id === selectedMilestoneId) ??
    ROADMAP_MILESTONES[0];

  const activeCoreMode =
    CORE_SOLUTION_MODES.find((m) => m.id === activeCoreModeId) ??
    CORE_SOLUTION_MODES[0];

  const handleVrProgress = useCallback(
    (progress: number, frameOneBased: number) => {
      if (vrProgressBarRef.current) {
        vrProgressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress).toFixed(4)})`;
      }
      if (
        vrFrameReadoutRef.current &&
        frameOneBased !== lastVrFrameRef.current
      ) {
        lastVrFrameRef.current = frameOneBased;
        vrFrameReadoutRef.current.textContent = `${String(frameOneBased).padStart(3, "0")} / ${VR_FRAME_COUNT}`;
      }
    },
    [],
  );

  const handleDemoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!demoName.trim()) {
      setDemoError("Please enter your full name.");
      return;
    }
    if (!emailPattern.test(demoEmail.trim())) {
      setDemoError("Please enter a valid work email address.");
      return;
    }
    setDemoError("");
    setDemoSubmitted(true);
  };

  // Circular SVG telemetry gauge math
  const ringRadius = 38;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (activeCoreMode.percent / 100) * ringCircumference;

  return (
    <div ref={lowerWrapperRef} className="relative bg-[#070302] text-[#faf4ee]">
      {/* CONTINUOUS STICKY 238-FRAME VR HEADSET SCROLL CANVAS — ANIMATES ALL THE WAY TO THE BOTTOM OF THE PAGE */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden pointer-events-none z-0">
        <div
          aria-hidden="true"
          className="absolute inset-0 ambient-ember-stage"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <ScrollSequenceCanvas
            frameCount={VR_FRAME_COUNT}
            getFrameUrl={getVrFrameUrl}
            scrollContainerRef={lowerWrapperRef}
            reducedMotionFrame={45}
            fitMode="smart"
            onProgressUpdate={handleVrProgress}
            ariaLabel="360-degree rotating MetaLeaf Prism VR headset animated by page scroll"
            className="h-full w-full vr-backdrop-mask opacity-90 will-change-transform"
          />
        </div>

        {/* Balanced radial vignette keeping center glowing headset clear while giving outer cards high contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_74%_64%_at_50%_50%,rgba(7,3,2,0.12)_0%,rgba(7,3,2,0.72)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070302]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070302]/85 to-transparent"
        />
      </div>

      {/* FOREGROUND SCROLL SECTIONS OVER THE CONTINUOUS VR ANIMATION STAGE */}
      <div className="relative z-10 -mt-[100dvh]">
        {/* SECTION 1 (#technology): PRODUCT DEVELOPMENT ROADMAP */}
        <section
          id="technology"
          className="scroll-mt-20 relative border-t border-[#ff7a26]/15 py-24 lg:py-32 overflow-hidden"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
            {/* Header */}
            <div className="mx-auto max-w-2xl rounded-3xl border border-[#ff7a26]/15 bg-[#0e0604]/65 px-6 py-6 text-center backdrop-blur-md">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#ffb36b]">
                Engineering Timeline
              </p>
              <h2 className="font-display mt-2 text-3xl sm:text-5xl font-medium tracking-tight text-[#faf4ee] [text-wrap:balance]">
                Product{" "}
                <span className="text-[#c8afa2]">Development Roadmap</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#d4bcb0]">
                A structured path to engineering an ultra-light, studio-grade
                spatial platform from optics research to fleet rollout.
              </p>
            </div>

            {/* Desktop 3-Circle Overlapping Orbital Diagram */}
            <div className="relative mx-auto mt-16 max-w-[1060px]">
              <div
                aria-hidden="true"
                className="hidden lg:flex items-center justify-center pointer-events-none"
              >
                {(["Month 1", "Month 2", "Month 3"] as const).map(
                  (monthLabel) => (
                    <div
                      key={monthLabel}
                      className="-mx-8 flex h-[360px] w-[360px] flex-col items-center rounded-full border border-dashed border-[#ff9c42]/30 bg-[#0d0603]/20 pt-12 backdrop-blur-[2px]"
                    >
                      <span className="text-sm font-medium text-[#ffd8b0]">
                        {monthLabel}
                      </span>
                    </div>
                  ),
                )}
              </div>

              {/* Staggered Frosted-Glass Capsule Milestone Bars */}
              <div className="lg:absolute lg:inset-x-0 lg:top-[132px] space-y-4">
                {([1, 2, 3] as const).map((rowNum) => (
                  <div
                    key={rowNum}
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:gap-4"
                  >
                    {ROADMAP_MILESTONES.filter((m) => m.row === rowNum).map(
                      (milestone) => {
                        const active = milestone.id === selectedMilestoneId;
                        return (
                          <button
                            key={milestone.id}
                            type="button"
                            onClick={() => setSelectedMilestoneId(milestone.id)}
                            className={`touch-target-btn ${milestone.colStart} ${milestone.colSpan} flex items-center gap-3 rounded-full border px-5 py-3 text-left backdrop-blur-xl transition-all duration-150 cursor-pointer ${
                              active
                                ? "border-[#ff7a26] bg-[#241008]/90 text-[#fff1e0] shadow-[0_8px_30px_rgba(255,122,38,0.22)]"
                                : "border-[#ff7a26]/22 bg-[#120805]/75 text-[#e4cfc4] hover:border-[#ff9c42]/55 hover:bg-[#1d0d07]/85"
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full shrink-0 transition-colors ${
                                active
                                  ? "bg-[#ff7a26] shadow-[0_0_8px_#ff7a26]"
                                  : "bg-[#ffb36b]/60"
                              }`}
                            />
                            <span className="text-xs font-medium whitespace-nowrap truncate">
                              {milestone.title}
                            </span>
                          </button>
                        );
                      },
                    )}
                  </div>
                ))}
              </div>

              {/* Selected Milestone Detail Strip */}
              <div className="mt-10 lg:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-[#ff7a26]/22 bg-[#100704]/85 px-6 py-4 backdrop-blur-xl">
                <div className="flex items-center gap-3 text-xs text-[#c8afa2]">
                  <span className="font-mono-tech font-medium text-[#ff9c42]">
                    {selectedMilestone.month}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#faf4ee]">
                    {selectedMilestone.title}
                  </span>
                </div>
                <p className="text-xs text-[#d6bfb3]">
                  {selectedMilestone.detail}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 (#explore): CORE SOLUTION — OPEN CENTER SHOWCASE FOR ROTATING VR HEADSET */}
        <section
          id="explore"
          className="scroll-mt-20 relative border-t border-[#ff7a26]/15 py-24 lg:py-32 overflow-hidden"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
            <div className="relative min-h-[480px] sm:min-h-[560px] flex flex-col justify-between">
              {/* Giant Split Display Text across horizontal midline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center select-none overflow-hidden"
              >
                <div className="flex w-full items-center justify-between gap-4 px-2">
                  <span className="font-display text-[clamp(2.75rem,min(12vw,16vh),9.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#ffb36b]/[0.18]">
                    CORE
                  </span>
                  <span className="font-display text-[clamp(2.75rem,min(12vw,16vh),9.5rem)] font-semibold leading-none tracking-[-0.03em] text-[#ffb36b]/[0.18]">
                    SOLUTION
                  </span>
                </div>
              </div>

              {/* Top label */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <p className="rounded-full border border-[#ff7a26]/20 bg-[#100704]/75 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#e0cabe] backdrop-blur-md">
                  01. Core Hardware Architecture
                </p>
                <span className="rounded-full border border-[#ff7a26]/15 bg-[#100704]/75 px-3.5 py-1.5 font-mono-tech text-xs text-[#ffb36b] backdrop-blur-md">
                  {activeCoreMode.metricDetail}
                </span>
              </div>

              {/* Open Center Stage — VR Headset Scroll Sequence Shines Clearly Here */}
              <div className="relative z-20 mx-auto my-8 h-[240px] sm:h-[320px] lg:h-[360px] w-full max-w-[480px]" />

              {/* Bottom-Left Pill Switchers & Right Frosted-Glass Telemetry Card */}
              <div className="relative z-30 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  {CORE_SOLUTION_MODES.map((mode) => {
                    const active = mode.id === activeCoreModeId;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setActiveCoreModeId(mode.id)}
                        className={`touch-target-btn inline-flex items-center gap-3 rounded-full border px-5 py-3 text-xs font-medium backdrop-blur-xl transition-all duration-150 cursor-pointer ${
                          active
                            ? "border-[#ff7a26] bg-[#241008]/90 text-[#fff1e0] shadow-[0_8px_28px_rgba(255,122,38,0.22)]"
                            : "border-[#ff7a26]/22 bg-[#120805]/80 text-[#d8c1b5] hover:border-[#ff9c42]/55 hover:text-[#faf4ee]"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            active
                              ? "bg-[#ff7a26] shadow-[0_0_8px_#ff7a26]"
                              : "bg-[#ffb36b]/50"
                          }`}
                        />
                        <span>{mode.pillLabel}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Floating Frosted-Glass Radial Metric Card */}
                <div className="w-full sm:w-64 rounded-2xl border border-[#ff7a26]/28 bg-[#120805]/85 p-6 text-center backdrop-blur-xl lg:-mt-44 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
                  <h3 className="font-display text-sm font-semibold text-[#faf4ee]">
                    {activeCoreMode.cardTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#c8afa2]">
                    {activeCoreMode.cardDescription}
                  </p>

                  <div className="relative mx-auto mt-5 h-24 w-24">
                    <svg
                      viewBox="0 0 96 96"
                      className="h-full w-full -rotate-90"
                    >
                      <circle
                        cx="48"
                        cy="48"
                        r={ringRadius}
                        stroke="rgba(255, 179, 107, 0.16)"
                        strokeWidth="6"
                        fill="none"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r={ringRadius}
                        stroke="#ff7a26"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        fill="none"
                        className="transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,122,38,0.55)]"
                      />
                    </svg>
                    <span className="font-mono-tech absolute inset-0 flex items-center justify-center text-lg font-semibold text-[#fff1e0]">
                      {activeCoreMode.percent}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 (#experiences): ASYMMETRIC SPLIT HEADLINE + OVERLAPPING FROSTED CARDS */}
        <section
          id="experiences"
          className="scroll-mt-20 relative border-t border-[#ff7a26]/15 py-24 lg:py-32 overflow-hidden"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
            <div className="relative mx-auto max-w-[1120px] min-h-[540px] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[4%] top-[8%] h-72 w-72 rounded-full border border-[#ff7a26]/15"
              />

              {/* Top Row */}
              <div className="relative z-20 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
                <div className="pt-4 lg:pt-14 lg:pl-10">
                  <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.02] tracking-tight text-[#faf4ee] drop-shadow-[0_8px_28px_rgba(7,3,2,0.85)]">
                    Spatial Vision
                  </h2>
                  <p className="font-display mt-2 lg:pl-44 text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.02] tracking-tight bg-gradient-to-r from-[#ffd8b0] to-[#ff7a26]/75 bg-clip-text text-transparent">
                    is Essential
                  </p>
                </div>

                <div className="w-full sm:w-[276px] rounded-2xl border border-[#ff7a26]/25 bg-[#120805]/85 p-6 backdrop-blur-xl shrink-0 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ff7a26] to-[#ffb36b] text-[#070302]">
                    <UserCheck className="h-4 w-4" />
                  </span>
                  <h3 className="font-display mt-5 text-base font-semibold leading-snug text-[#faf4ee]">
                    Instant user
                    <br />
                    access
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#c8afa2]">
                    Auto-IPD iris calibration lets design teams step into shared
                    spatial rooms anytime, anywhere.
                  </p>
                </div>
              </div>

              {/* Bottom Row framing the rotating headset */}
              <div className="relative z-20 mt-10 lg:-mt-8 grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
                <div className="lg:col-span-4">
                  <div className="w-full sm:w-[276px] rounded-2xl border border-[#ff7a26]/25 bg-[#120805]/85 p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#ff7a26] to-[#ffb36b] text-[#070302]">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <h3 className="font-display mt-5 text-base font-semibold leading-snug text-[#faf4ee]">
                      Advanced secure
                      <br />
                      system
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#c8afa2]">
                      On-device spatial encryption and air-gapped CAD streaming
                      keep proprietary models safe and reliable.
                    </p>
                  </div>
                </div>

                {/* Open Center Window */}
                <div className="lg:col-span-4 mx-auto h-[220px] sm:h-[260px] w-full max-w-[300px]" />

                <div className="lg:col-span-4 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenOrder("prism-pro")}
                    className="touch-target-btn inline-flex items-center gap-2 rounded-full border border-[#ff7a26]/45 bg-[#1a0a04]/85 px-6 py-3 text-xs font-medium text-[#faf4ee] backdrop-blur-md transition-all duration-150 hover:bg-[#ff7a26] hover:text-[#070302] cursor-pointer"
                  >
                    <span>Explore Studio Editions</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3.5 (#viewer): INTERACTIVE 3D PRODUCT VIEWER */}
        <section
          id="viewer"
          className="scroll-mt-20 relative border-t border-[#ff7a26]/15 bg-[#070302]/92 py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-10">
            <Reveal className="mb-10 max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#ff7a26]">
                Interactive 3D
              </p>
              <h2 className="font-display mt-3 text-4xl font-medium tracking-tight text-[#faf4ee] sm:text-5xl">
                Hold the Prism in your hands
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#c8afa2]">
                Rotate it, zoom in and tap the numbered hotspots to see what
                each part does.
              </p>
            </Reveal>
            <div data-cursor="Drag">
              <ProductViewer3D />
            </div>
          </div>
        </section>

        <TechDashboard />
        <UseCases />
        <ProductComparison onOpenOrder={onOpenOrder} />

        {/* SECTION 4: HARDWARE EDITIONS & VERIFIED REVIEWS (#reviews / #about) */}
        <section
          id="reviews"
          className="scroll-mt-20 border-t border-[#ff7a26]/15 py-20 lg:py-28"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
            {/* Edition Tiers */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {EDITION_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between backdrop-blur-xl transition-colors ${
                    tier.recommended
                      ? "border-[#ff7a26]/55 bg-[#170b06]/76 shadow-[0_24px_60px_rgba(255,122,38,0.12)]"
                      : "border-[#ff7a26]/20 bg-[#100704]/72"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#ffb36b]">
                          {tier.storageDefault}
                          {tier.recommended ? " · Recommended for Teams" : ""}
                        </p>
                        <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#faf4ee]">
                          {tier.name}
                        </h3>
                      </div>
                      <p className="font-mono-tech text-3xl font-semibold text-[#faf4ee]">
                        ${tier.price}
                      </p>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#c8afa2]">
                      {tier.tagline}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#ff7a26]/15 pt-6">
                      {tier.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm text-[#efe2da]"
                        >
                          <Check className="mt-0.5 h-4 w-4 text-[#ff7a26] shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenOrder(tier.id)}
                    className={`touch-target-btn mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                      tier.recommended
                        ? "bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] text-[#070302] shadow-[0_10px_30px_rgba(255,122,38,0.3)] hover:opacity-95"
                        : "border border-[#ff7a26]/40 bg-transparent text-[#faf4ee] hover:bg-[#ff7a26] hover:text-[#070302]"
                    }`}
                  >
                    <span>Configure {tier.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Verified Reviews Header */}
            <div className="mt-20 flex flex-col gap-4 rounded-2xl border border-[#ff7a26]/15 bg-[#100704]/68 p-6 backdrop-blur-xl sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#ffb36b]">
                  Verified Field Reports
                </p>
                <h2 className="font-display mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#faf4ee]">
                  Rated 4.9 across 750+ studio deployments.
                </h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#d6bfb3]">
                <Star className="h-4 w-4 fill-[#ff7a26] text-[#ff7a26]" />
                <span className="font-mono-tech font-semibold text-[#faf4ee]">
                  4.9 / 5.0
                </span>
                <span aria-hidden="true">·</span>
                <span>750+ verified hardware owners</span>
              </div>
            </div>

            {/* Review Cards */}
            <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="rounded-2xl border border-[#ff7a26]/20 bg-[#100704]/74 p-7 flex flex-col justify-between backdrop-blur-xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1 text-[#ff7a26]">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-[#ff7a26]"
                          />
                        ))}
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#ffb36b]">
                        {review.outcomeMetric}
                      </span>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#efe2da]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3.5 border-t border-[#ff7a26]/15 pt-5">
                    <Image
                      src={review.avatar}
                      alt={review.name}
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border border-[#ff7a26]/30 object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#faf4ee]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#c8afa2]">
                        {review.role} · {review.company}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* About Us & Studio Evaluation Form */}
            <div
              id="about"
              className="scroll-mt-24 mt-16 grid grid-cols-1 gap-8 rounded-2xl border border-[#ff7a26]/22 bg-[#100704]/76 p-7 sm:p-8 lg:grid-cols-12 lg:p-12 backdrop-blur-xl"
            >
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#ffb36b]">
                    About MetaLeaf
                  </p>
                  <h3 className="font-display mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#faf4ee] [text-wrap:balance]">
                    Request a private studio evaluation kit for your team.
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#c8afa2]">
                    MetaLeaf engineers standalone optical hardware in Zurich and
                    San Francisco. Book a 14-day hardware trial with dedicated
                    OpenXR integration support for industrial design,
                    simulation, or spatial software teams.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#ff7a26]/15 pt-6 max-w-md">
                  <div>
                    <p className="font-mono-tech text-xl font-semibold text-[#ffb36b]">
                      14-Day
                    </p>
                    <p className="mt-1 text-xs text-[#c8afa2]">
                      On-site studio trial
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-xl font-semibold text-[#ffb36b]">
                      24h
                    </p>
                    <p className="mt-1 text-xs text-[#c8afa2]">
                      Solutions architect reply
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                {demoSubmitted ? (
                  <div className="flex h-full flex-col justify-center rounded-xl border border-[#ff7a26]/30 bg-[#070302]/80 p-8 text-center">
                    <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#ff7a26] text-[#070302]">
                      <Check className="h-5 w-5" />
                    </span>
                    <h4 className="font-display mt-4 text-xl font-semibold text-[#faf4ee]">
                      Evaluation Request Received
                    </h4>
                    <p className="mt-2 text-sm text-[#c8afa2]">
                      Thank you, {demoName}. Our hardware specialists will reach
                      out to <span className="text-[#faf4ee]">{demoEmail}</span>{" "}
                      within 24 hours regarding your {demoTeamSize} deployment.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoSubmitted(false);
                        setDemoName("");
                        setDemoEmail("");
                        setDemoCompany("");
                      }}
                      className="touch-target-btn mx-auto mt-6 rounded-full border border-[#ff7a26]/40 px-5 py-2 text-xs font-medium text-[#faf4ee] hover:bg-[#ff7a26] hover:text-[#070302] transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleDemoSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-name"
                          className="block text-xs font-medium text-[#e0cabe]"
                        >
                          Full Name
                        </label>
                        <input
                          id="demo-name"
                          type="text"
                          value={demoName}
                          onChange={(e) => setDemoName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="demo-email"
                          className="block text-xs font-medium text-[#e0cabe]"
                        >
                          Work Email
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          value={demoEmail}
                          onChange={(e) => setDemoEmail(e.target.value)}
                          placeholder="alex@studio.com"
                          className="mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="demo-company"
                          className="block text-xs font-medium text-[#e0cabe]"
                        >
                          Company / Studio
                        </label>
                        <input
                          id="demo-company"
                          type="text"
                          value={demoCompany}
                          onChange={(e) => setDemoCompany(e.target.value)}
                          placeholder="Vektor Mobility"
                          className="mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] placeholder:text-[#7c6154] focus:border-[#ff7a26] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="demo-size"
                          className="block text-xs font-medium text-[#e0cabe]"
                        >
                          Deployment Size
                        </label>
                        <select
                          id="demo-size"
                          value={demoTeamSize}
                          onChange={(e) => setDemoTeamSize(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#ff7a26]/22 bg-[#070302]/85 px-4 py-2.5 text-sm text-[#faf4ee] focus:border-[#ff7a26] focus:outline-none"
                        >
                          <option value="1–4 headsets">1–4 headsets</option>
                          <option value="5–20 headsets">5–20 headsets</option>
                          <option value="20–100+ headsets">
                            20–100+ headsets
                          </option>
                        </select>
                      </div>
                    </div>

                    {demoError && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#ffb36b]"
                      >
                        {demoError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="touch-target-btn mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#ff7a26] to-[#ffb36b] py-3 text-xs font-semibold text-[#070302] shadow-[0_10px_28px_rgba(255,122,38,0.28)] transition-opacity hover:opacity-95 cursor-pointer"
                    >
                      Request Studio Evaluation
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* PANORAMIC CLOSING VIEWPORT WINDOW FOR FINAL VR ROTATION + MINIMAL FOOTER */}
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10 pt-10 pb-20 text-center">
          <div className="mx-auto max-w-lg rounded-full border border-[#ff7a26]/20 bg-[#100704]/70 px-6 py-3 backdrop-blur-md">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#ffb36b]">
              Prism VR · Full 360° Orbital Showcase Complete
            </p>
          </div>
        </div>

        <footer className="border-t border-[#ff7a26]/15 bg-[#070302]/85 py-10 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 md:px-10">
            <div className="flex items-center gap-2.5 text-[#faf4ee]">
              <span className="flex h-4 w-4 items-center justify-center rounded-[4px] border border-[#ff7a26]" />
              <span className="font-display text-sm font-semibold">
                MetaLeaf
              </span>
              <span className="text-xs text-[#93786a]">
                · Prism VR Hardware
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#c8afa2]">
              <a
                href="#technology"
                className="hover:text-[#ffb36b] transition-colors"
              >
                Technology
              </a>
              <a
                href="#explore"
                className="hover:text-[#ffb36b] transition-colors"
              >
                Explore
              </a>
              <a
                href="#experiences"
                className="hover:text-[#ffb36b] transition-colors"
              >
                Experiences
              </a>
              <a
                href="#compare"
                className="hover:text-[#ffb36b] transition-colors"
              >
                Compare
              </a>
              <a
                href="#reviews"
                className="hover:text-[#ffb36b] transition-colors"
              >
                Reviews
              </a>
              <span className="text-[#93786a]">
                Concept project, not a real product. Reviews, prices and company
                details are fictional.
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
