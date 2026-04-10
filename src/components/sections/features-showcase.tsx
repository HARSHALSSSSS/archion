'use client';

import React from 'react';

/* ── Corner dot decoration for cards ── */
const CornerDots = () => (
  <>
    <span className="absolute top-3 left-3 h-[5px] w-[5px] rounded-sm bg-white/25" />
    <span className="absolute top-3 right-3 h-[5px] w-[5px] rounded-sm bg-white/25" />
    <span className="absolute bottom-3 left-3 h-[5px] w-[5px] rounded-sm bg-white/25" />
    <span className="absolute bottom-3 right-3 h-[5px] w-[5px] rounded-sm bg-white/25" />
  </>
);

/* ── Half-white separator line ── */
const SeparatorLine = () => (
  <div className="w-full px-5 sm:px-10 lg:px-14">
    <div className="w-full h-[3px] bg-gradient-to-r from-white via-white/60 to-transparent" />
  </div>
);

/* ═══════════════════════════════════════════════════
   CARD 1: Model Variety — 3×3 model grid
═══════════════════════════════════════════════════ */
const MODEL_GRID = [
  [
    { icon: 'I', type: 'Ideas',        name: 'Conceptual Design' },
    { icon: 'S', type: 'Student',      name: 'Emerging Talent' },
    { icon: 'R', type: 'Realization',  name: 'Built Projects' },
  ],
  [
    { icon: 'V', type: 'Invited',      name: 'Curated Shortlist' },
    { icon: 'M', type: 'Masterplan',   name: 'Urban Scale' },
    { icon: 'L', type: 'Landscape',    name: 'Public Space' },
  ],
  [
    { icon: 'C', type: 'Cultural',     name: 'Museums & Galleries' },
    { icon: 'H', type: 'Housing',      name: 'Residential Design' },
    { icon: 'P', type: 'Pavilion',     name: 'Temporary Structures' },
  ],
];

const ModelGridCard = () => (
  <div className="relative rounded-2xl bg-[#141414] border border-white/[0.08] p-5 sm:p-6 overflow-hidden">
    <CornerDots />
    <div className="flex flex-col gap-3">
      {MODEL_GRID.map((row, ri) => (
        <div key={ri} className="grid grid-cols-3 gap-3">
          {row.map((model, ci) => (
            <div
              key={ci}
              className="rounded-xl border border-[#1a3a2a] bg-[#0d1a14] px-3 py-3 flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-[#0a2a1a] text-[8px] font-bold text-[#2dd4a0] border border-[#1a4a30]">
                  {model.icon}
                </span>
                <span className="text-[12px] font-medium text-white">{model.type}</span>
              </div>
              <span className="text-[9px] text-white/30 font-mono truncate">{model.name}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   CARD 2: Pricing comparison bars
═══════════════════════════════════════════════════ */
const PRICING_DATA = [
  { name: 'Archion',         input: '$15K setup',  output: '2–5% success',  barInput: 22, barOutput: 18, colorIn: '#22d3ee', colorOut: '#a78bfa' },
  { name: 'Traditional',     input: '$150K+ setup', output: '6–9 mo timeline', barInput: 72, barOutput: 82, colorIn: '#22d3ee', colorOut: '#a78bfa' },
  { name: 'Entry-Fee Only',  input: '$50–150 entry', output: '~0% realization', barInput: 14, barOutput: 92, colorIn: '#22d3ee', colorOut: '#a78bfa' },
];

const PricingCard = () => (
  <div className="relative rounded-2xl bg-[#141414] border border-white/[0.08] p-5 sm:p-6 overflow-hidden">
    <CornerDots />
    <div className="mb-5 rounded-lg bg-[#1c1c1e] border border-white/[0.06] px-4 py-3">
      <span className="text-[14px] text-white/80 font-light">Realization Competition Cost:</span>
    </div>
    <div className="flex flex-col gap-5">
      {PRICING_DATA.map((item) => (
        <div key={item.name} className="flex flex-col gap-2">
          <div className="flex items-end gap-1 h-5">
            <div className="h-full rounded-sm" style={{ width: `${item.barInput}%`, backgroundColor: item.colorIn }} />
            <div className="h-full rounded-sm" style={{ width: `${item.barOutput}%`, backgroundColor: item.colorOut }} />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[12px] text-white/70 font-medium w-[80px]">{item.name}</span>
            <span className="flex items-center gap-1.5 text-[10px] text-white/40 font-mono">
              <span className="h-[6px] w-[6px] rounded-full" style={{ backgroundColor: item.colorIn }} />
              {item.input}
            </span>
            <span className="flex items-center gap-1.5 text-[10px] text-white/40 font-mono">
              <span className="h-[6px] w-[6px] rounded-full" style={{ backgroundColor: item.colorOut }} />
              {item.output}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   CARD 3: Testimonial card
═══════════════════════════════════════════════════ */
const TestimonialCard = () => (
  <div className="relative rounded-2xl bg-[#141414] border border-white/[0.08] p-5 sm:p-6 overflow-hidden">
    <CornerDots />
    <div className="space-y-4">
      {/* Quote card */}
      <div className="rounded-xl border border-[#22c55e]/30 bg-[#0a1a12] p-5">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-amber-400 to-stone-600" />
          <div>
            <span className="text-[11px] text-white font-medium">Sir David Adjaye, </span>
            <span className="text-[10px] text-white/40">OBE | Adjaye Associates</span>
          </div>
        </div>
        <p className="text-[13px] leading-[1.6] text-[#22c55e]/90 font-light">
          &ldquo;Architecture competitions are where the most radical ideas get their chance. A platform that bridges competition to commission changes everything.&rdquo;
        </p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-14 rounded-md bg-gradient-to-br from-stone-400 via-amber-600 to-stone-800 opacity-80" />
            <span className="text-[10px] text-[#22c55e] font-medium flex items-center gap-1">
              Read More
              <svg width="8" height="8" viewBox="0 0 12 12" fill="none"><path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
            </span>
          </div>
          <span className="text-[10px] text-white/25 font-mono">Apr 2026</span>
        </div>
      </div>

      {/* Competition info */}
      <div className="space-y-1.5">
        <p className="text-[10px] text-white/30 font-mono">Realization Competitions</p>
        <p className="text-[11px] text-white/60 font-medium">Competition-to-commission pipeline</p>
        <p className="text-[10px] text-white/25 font-mono">AI-powered matching. Smart evaluation for <span className="text-white/50">60% faster</span></p>
        <div className="flex items-center gap-2 mt-2">
          {['AI', 'Global', 'Realization'].map((tag) => (
            <span key={tag} className="rounded border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 text-[9px] font-mono text-white/40">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   FEATURE BLOCK — reusable left-text + right-card
═══════════════════════════════════════════════════ */
const FEATURES = [
  {
    number: '01',
    title: 'Every competition type',
    description: 'Ideas, realization, student, invited — browse and enter competitions across every typology and scale. One platform, the entire global landscape of architecture competitions.',
    Card: ModelGridCard,
  },
  {
    number: '02',
    title: '60% lower costs than traditional',
    description: 'AI compresses competition management costs from $150K+ to as low as $15K. Transparent pricing for clients, free entry for architects on the standard tier. No hidden fees.',
    Card: PricingCard,
  },
  {
    number: '03',
    title: "The only platform that bridges competition to commission",
    description: "Other platforms stop at the award. Archion manages the full journey — from winning design to signed contract, milestone tracking, and payment escrow. Where competitions become built projects.",
    Card: TestimonialCard,
  },
];

/* ═══════════════════════════════════════════════════
   MAIN SECTION
═══════════════════════════════════════════════════ */
const FeaturesShowcase = () => {
  return (
    <section className="relative w-full bg-[#0c0c0c]">
      {FEATURES.map((feature, idx) => (
        <React.Fragment key={feature.number}>
          {/* Half-white separator line */}
          <SeparatorLine />

          {/* Feature block */}
          <div className="px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
            <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-16 max-w-[1280px] mx-auto">

              {/* Left — number + text */}
              <div className="w-full lg:w-[42%] flex items-start gap-6 lg:gap-8 pt-2">
                {/* Number with dot */}
                <div className="flex items-center gap-2 shrink-0 pt-1">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#7c5cfc]" />
                  <span className="text-[13px] text-white/40 font-mono">{feature.number}</span>
                </div>

                {/* Title + description */}
                <div className="flex flex-col gap-4">
                  <h3
                    className="text-white leading-[1.1] tracking-[-0.03em] font-serif"
                    style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', fontWeight: 400, fontStyle: 'italic' }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.7] text-white/40 font-light max-w-[380px]">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Right — card */}
              <div className="w-full lg:w-[58%]">
                <feature.Card />
              </div>
            </div>
          </div>

          {/* Bottom separator after last item */}
          {idx === FEATURES.length - 1 && <SeparatorLine />}
        </React.Fragment>
      ))}
    </section>
  );
};

export default FeaturesShowcase;
