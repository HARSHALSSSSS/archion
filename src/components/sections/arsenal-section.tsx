'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const TICKER_ROWS = [
  {
    speed: 32,
    dir: 'left' as const,
    items: [
      { text: 'COMPETITIONS LIVE', hi: true },
      { text: 'BUILDNER SYNCED', hi: false },
      { text: 'AI MATCHING ACTIVE', hi: true },
      { text: '2,400+ SUBMISSIONS THIS WEEK', hi: false },
      { text: 'COMMISSION PIPELINE', hi: true },
      { text: 'SMART BRIEF GENERATED', hi: false },
      { text: 'JURY CALIBRATION ON', hi: false },
      { text: 'REALIZATION TRACKED', hi: false },
    ],
  },
  {
    speed: 50,
    dir: 'right' as const,
    items: [
      { text: '60% LOWER COST', hi: true },
      { text: '120+ COUNTRIES REPRESENTED', hi: false },
      { text: '10,000+ ARCHITECTS', hi: true },
      { text: '$2B+ PROJECT VALUE UNLOCKED', hi: false },
      { text: '80+ COMPETITIONS / YEAR', hi: false },
      { text: 'AI-POWERED EVALUATION', hi: false },
      { text: 'ALWAYS ACCEPTING ENTRIES', hi: false },
    ],
  },
  {
    speed: 20,
    dir: 'left' as const,
    items: [
      { text: 'COMPETE', hi: false },
      { text: 'ARCHION', hi: true },
      { text: 'CONNECT', hi: false },
      { text: 'DESIGN', hi: true },
      { text: 'COMMISSION', hi: false },
      { text: 'BUILD', hi: true },
      { text: 'COMPETE', hi: false },
      { text: 'ARCHION', hi: true },
      { text: 'CONNECT', hi: false },
      { text: 'DESIGN', hi: true },
    ],
  },
];

const PRODUCTS = [
  {
    id: '01',
    name: 'COMPETE',
    tagline: 'Competition Engine',
    description:
      'Browse, enter, and submit to architecture competitions worldwide. AI-generated briefs, automated compliance checking, and intelligent submission management — from registration to award announcement.',
    stats: [
      { value: '200+', label: 'Active competitions' },
      { value: '50–200', label: 'Avg. submissions per competition' },
    ],
    layer: 'DISCOVERY LAYER',
    bg: '#18181B',
    borderAccent: '#EBFA13',
  },
  {
    id: '02',
    name: 'CONNECT',
    tagline: 'Intelligence Engine',
    description:
      'AI-powered matching between architect capabilities and competition briefs. Portfolio parsing, quality scoring, and smart recommendations that grow more precise with every interaction on the platform.',
    stats: [
      { value: '10K+', label: 'Architect profiles' },
      { value: '120+', label: 'Countries represented' },
    ],
    layer: 'MATCHING LAYER',
    bg: '#131316',
    borderAccent: '#EBFA13',
  },
  {
    id: '03',
    name: 'COMMISSION',
    tagline: 'Deal Pipeline',
    description:
      'The bridge from winning design to built project. Contract templates, milestone tracking, payment escrow, and structured communication — turning competition results into commissioned architecture.',
    stats: [
      { value: '60%', label: 'Competition-to-commission rate' },
      { value: '$0', label: 'Lost to payment disputes' },
    ],
    layer: 'REALIZATION LAYER',
    bg: '#0E0E11',
    borderAccent: '#EBFA13',
  },
];

/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */

const ArsenalSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Only apply horizontal scroll pin on screens ≥ 768 px
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getDistance = () => track.scrollWidth - window.innerWidth;

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        scrub: 1.2,
        start: 'top top',
        end: () => `+=${getDistance()}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(track, {
            x: -getDistance() * self.progress,
          });
        },
      });

      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <>
      {/* Keyframes injected once — no external stylesheet needed */}
      <style>{`
        @keyframes vx-left  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
        @keyframes vx-right { from { transform: translateX(-50%); } to { transform: translateX(0); }    }
        .vx-ticker-left  { animation: vx-left  linear infinite; will-change: transform; }
        .vx-ticker-right { animation: vx-right linear infinite; will-change: transform; }
        .vx-ticker-row:hover .vx-ticker-left,
        .vx-ticker-row:hover .vx-ticker-right { animation-play-state: paused; }
      `}</style>

      <section
        ref={sectionRef}
        id="arsenal"
        className="relative flex h-screen w-full flex-col overflow-hidden bg-[#18181B] text-white"
      >
        {/* ── Section header ── */}
        <div className="flex shrink-0 items-end justify-between border-b border-white/10 px-6 pb-5 pt-12 sm:px-12">
          <div>
            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.28em] text-white/20">
              Platform Suite
            </p>
            <h2 className="font-serif text-[22px] font-light leading-none tracking-[-0.03em] text-white sm:text-[30px]" style={{ fontStyle: 'italic' }}>
              The Platform
            </h2>
          </div>
          <div className="hidden items-center gap-2.5 sm:flex">
            <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-white/30">
              Scroll to explore
            </span>
            <svg
              width="11"
              height="11"
              viewBox="0 0 12 12"
              fill="none"
              className="text-white/30"
            >
              <path
                d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* ── Platform activity ticker ── */}
        <div className="shrink-0 overflow-hidden border-b border-white/10">
          {TICKER_ROWS.map((row, ri) => (
            <div
              key={ri}
              className="vx-ticker-row overflow-hidden border-b border-white/[0.04] last:border-b-0"
              style={{ height: 36 }}
            >
              <div
                className={`flex h-full items-center whitespace-nowrap ${
                  row.dir === 'left' ? 'vx-ticker-left' : 'vx-ticker-right'
                }`}
                style={{ animationDuration: `${row.speed}s` }}
              >
                {/* Doubled for seamless loop */}
                {[...row.items, ...row.items].map((item, i) => (
                  <span key={i} className="inline-flex items-center">
                    <span
                      className={`text-[8.5px] font-semibold uppercase tracking-[0.13em] ${
                        item.hi ? 'text-[#EBFA13]' : 'text-white/20'
                      }`}
                    >
                      {item.text}
                    </span>
                    <span className="mx-5 text-white/10 sm:mx-7">·</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Horizontal scroll track ── */}
        <div className="min-h-0 flex-1 overflow-hidden">
          <div
            ref={trackRef}
            className="flex h-full"
            style={{ width: `${PRODUCTS.length * 100}vw` }}
          >
            {PRODUCTS.map((product, idx) => (
              <article
                key={product.id}
                className="relative flex h-full shrink-0 flex-col border-r border-white/[0.07] last:border-r-0 md:flex-row"
                style={{ width: '100vw', backgroundColor: product.bg }}
              >
                {/* Left column: index + layer + stats */}
                <div className="flex shrink-0 flex-col justify-between border-b border-white/[0.07] p-7 sm:p-10 md:w-72 md:border-b-0 md:border-r lg:w-80">
                  <div>
                    {/* Layer badge */}
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#EBFA13]" />
                      <span className="text-[8.5px] font-semibold uppercase tracking-[0.14em] text-white/30">
                        {product.layer}
                      </span>
                    </div>

                    {/* Giant ghost index */}
                    <div
                      className="select-none font-sans font-light leading-none text-white/[0.04]"
                      style={{ fontSize: 'clamp(80px, 12vw, 140px)' }}
                    >
                      {product.id}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-8 md:flex-col md:gap-5">
                    {product.stats.map((s, si) => (
                      <div key={si}>
                        <div className="mb-0.5 font-sans text-[22px] font-light leading-none tracking-tight text-white sm:text-[26px]">
                          {s.value}
                        </div>
                        <div className="text-[9px] font-medium uppercase tracking-[0.1em] text-white/30">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right column: name + description + CTA */}
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-10">
                  <div>
                    <div className="mb-6 h-px w-full bg-white/[0.07]" />

                    {/* Product name */}
                    <h3
                      className="font-sans font-light leading-none tracking-[-0.03em] text-white"
                      style={{ fontSize: 'clamp(44px, 7vw, 96px)' }}
                    >
                      {product.name}
                    </h3>

                    {/* Tagline */}
                    <p className="mt-3 mb-8 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EBFA13]">
                      {product.tagline}
                    </p>

                    {/* Description */}
                    <p className="max-w-[480px] text-[13px] leading-[1.75] text-white/50 sm:text-[14px]">
                      {product.description}
                    </p>
                  </div>

                  {/* CTA */}
                  <div className="mt-8 md:mt-0">
                    <a
                      href={`/${product.name.toLowerCase()}`}
                      className="group inline-flex items-center gap-3 border-b border-white/20 pb-1 transition-all duration-300 hover:border-white/60"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60 transition-colors duration-300 group-hover:text-white">
                        Explore {product.name}
                      </span>
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 12 12"
                        fill="none"
                        className="text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-white"
                      >
                        <path
                          d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Accent top bar */}
                <div className="absolute left-0 top-0 h-[2px] w-12 bg-[#EBFA13]" />
              </article>
            ))}
          </div>
        </div>

        {/* ── Slide progress dots ── */}
        <div className="absolute bottom-6 right-8 hidden items-center gap-2 md:flex">
          {PRODUCTS.map((_, i) => (
            <div
              key={i}
              className="h-[1px] w-6 rounded-full bg-white/20"
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default ArsenalSection;
