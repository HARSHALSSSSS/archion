'use client';

import React from 'react';

/* ═══════════════════════════════════════════════════
   HOSTING CARDS DATA
═══════════════════════════════════════════════════ */
const HOSTING_CARDS = [
  {
    title: 'For Architects',
    description:
      'Build your portfolio, discover competitions matched to your expertise, and submit entries through a streamlined workflow. Receive AI-powered feedback on every submission, track your performance analytics, and connect directly with clients post-competition. Free tier available — upgrade to Pro for unlimited entries and priority matching.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500&h=700&fit=crop&q=85',
  },
  {
    title: 'For Clients',
    description:
      'Launch competitions in days, not months. AI-assisted brief generation, automated submission management, and intelligent jury calibration tools. Manage the full pipeline from competition to commission — contract templates, milestone tracking, and payment escrow built in. Run a world-class design competition at a fraction of the traditional cost.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=700&fit=crop&q=85',
  },
];

/* ═══════════════════════════════════════════════════
   STATS DATA
═══════════════════════════════════════════════════ */
const STATS = [
  {
    value: '10,000+ Architects',
    sub: 'registered on the Archion platform',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    value: 'Under 48 Hours',
    sub: 'to launch a competition',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    value: '120+ Countries',
    sub: 'global architect representation',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    value: '60% Lower Cost',
    sub: 'than traditional competition management',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

/* ═══════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════ */
const GpuInfrastructure = () => {
  return (
    <section className="relative w-full bg-[#080808] border-t border-white/[0.06]">

      {/* ══════════════════════════════════════════
          PART 1: Two hosting cards — image LEFT, text RIGHT
      ══════════════════════════════════════════ */}
      <div className="px-5 sm:px-10 lg:px-14 pt-20 sm:pt-28 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1280px] mx-auto">
          {HOSTING_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-row flex-nowrap items-start gap-4 sm:gap-6"
            >
              {/* LEFT: image (portrait card, ~45% width) */}
              <div
                className="shrink-0 w-[45%] sm:w-[46%] min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden bg-[#0a0a0a]"
                style={{
                  border: '1px solid rgba(139, 92, 246, 0.35)',
                  boxShadow:
                    '0 0 25px rgba(139, 92, 246, 0.06), inset 0 0 25px rgba(139, 92, 246, 0.04)',
                }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* RIGHT: title + body */}
              <div className="min-w-0 flex-1 flex flex-col gap-3 pt-0.5">
                <h3 className="text-[22px] sm:text-[28px] text-white font-serif tracking-[-0.03em] leading-[1.1]" style={{ fontStyle: 'italic', fontWeight: 300 }}>
                  {card.title}
                </h3>
                <p className="text-[12px] sm:text-[13px] leading-[1.75] text-white/35 font-light">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          PART 2: High-Performance Infrastructure
      ══════════════════════════════════════════ */}
      <div className="px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
        <div className="flex flex-col lg:flex-row gap-6 max-w-[1280px] mx-auto">

          {/* Left — image placeholder with text overlay */}
          <div
            className="relative w-full lg:w-[50%] rounded-2xl overflow-hidden bg-[#0a0a0a]"
            style={{
              minHeight: 500,
              border: '1px solid rgba(139, 92, 246, 0.25)',
              boxShadow: '0 0 40px rgba(139, 92, 246, 0.06)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=600&fit=crop&q=85"
              alt="Global Competition Infrastructure"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

            {/* Bottom text overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
              <p className="font-mono text-[9px] tracking-[0.3em] text-white/40 uppercase mb-3">Infrastructure</p>
              <h3
                className="font-serif text-white leading-[1.08] tracking-[-0.03em] mb-6"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 300, fontStyle: 'italic' }}
              >
                Global Competition<br />Infrastructure
              </h3>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-white text-black text-[11px] tracking-[0.1em] uppercase font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:bg-[#EBFA13]"
              >
                Explore Platform
              </a>
            </div>
          </div>

          {/* Right — stat cards */}
          <div className="w-full lg:w-[50%] flex flex-col gap-3">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="flex items-center rounded-xl bg-[#0e0e0e] px-6 py-5"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div className="flex-1 flex flex-col gap-1">
                  <span className="text-[18px] sm:text-[20px] font-medium text-[#9580FF] tracking-[-0.01em] leading-[1.2]">
                    {stat.value}
                  </span>
                  <span className="text-[12px] text-white/30 font-light">{stat.sub}</span>
                  <div className="mt-3 h-px w-full bg-white/[0.05]" />
                </div>
                <div className="shrink-0 ml-4 h-14 w-14 rounded-lg bg-[#111] border border-white/[0.06] flex items-center justify-center text-white/40">
                  {stat.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GpuInfrastructure;
