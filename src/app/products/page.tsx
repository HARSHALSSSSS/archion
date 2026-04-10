'use client';

import React, { useRef, useEffect } from 'react';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ─── Product data ─────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 'compete',
    name: 'Compete',
    label: '01 / DISCOVERY',
    tagline: 'Find your next competition. Submit with confidence.',
    description:
      'Browse architecture competitions worldwide — ideas, realization, student, invited. AI-generated briefs, automated compliance checking, intelligent deadline management, and structured submission workflows that let you focus on design.',
    stats: [
      { value: '200+', label: 'Active competitions' },
      { value: '9', label: 'Competition typologies' },
      { value: '120+', label: 'Countries represented' },
    ],
    accent: '#EBFA13',
  },
  {
    id: 'connect',
    name: 'Connect',
    label: '02 / INTELLIGENCE',
    tagline: 'The right architect for every brief.',
    description:
      'AI-powered portfolio parsing extracts your strengths — typology, scale, materials, climate context, design language. Smart matching pairs you with competitions where you have the highest probability of impact. Clients find the talent they need without the guesswork.',
    stats: [
      { value: '10K+', label: 'Architect profiles' },
      { value: '94%', label: 'Match relevance accuracy' },
      { value: '3x', label: 'Faster shortlisting' },
    ],
    accent: '#ffffff',
  },
  {
    id: 'commission',
    name: 'Commission',
    label: '03 / REALIZATION',
    tagline: 'From winning design to built project.',
    description:
      'The bridge no other platform builds. Contract templates by jurisdiction, milestone tracking from concept through construction administration, payment escrow, and a structured communication hub. Competitions that end in commissions — not just prizes.',
    stats: [
      { value: '60%', label: 'Commission conversion rate' },
      { value: '$0', label: 'Lost to payment disputes' },
      { value: '100%', label: 'IP protection compliance' },
    ],
    accent: '#EBFA13',
  },
];

/* ─── Products Page ─────────────────────────────────────────── */
export default function ProductsPage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Inject a <link rel="preload"> so the browser fetches the video
  // at the highest priority before anything else kicks in
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.href = 'https://res.cloudinary.com/draxyhehv/video/upload/w_auto,f_auto,q_auto:best/clip_4_pltf_1_ms0ggt.mp4';
    link.setAttribute('type', 'video/mp4');
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    v.playbackRate = 1.0;

    const tryPlay = () => {
      v.play().catch(() => {/* autoplay blocked — fine */});
    };

    // Play as soon as enough data is buffered to avoid stuttering
    if (v.readyState >= 3) {
      tryPlay();
    } else {
      v.addEventListener('canplaythrough', tryPlay, { once: true });
    }

    return () => {
      v.removeEventListener('canplaythrough', tryPlay);
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      {/* ── Navbar ────────────────────────────────────────── */}
      <Navbar />

      {/* ══════════════════════════════════════════════════
          HERO  —  full-viewport video background
      ══════════════════════════════════════════════════ */}
      <section className="relative h-screen w-full overflow-hidden">

        {/* Video fills the full hero */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster=""
          disablePictureInPicture
          disableRemotePlayback
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: 'transform', transform: 'translateZ(0)' }}
        >
          {/* WebM first — smaller file, faster decode on modern browsers */}
          <source src="https://res.cloudinary.com/draxyhehv/video/upload/w_auto,f_auto,q_auto:best/clip_4_pltf_1_ms0ggt.mp4" type="video/mp4" />
        </video>

        {/* Minimal overlay — just enough to keep text readable */}
        <div className="absolute inset-0 bg-black/10" />
        <div className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 70%, rgba(0,0,0,0.25) 100%)' }} />

        {/* ── CONTENT OVERLAY ── */}
        <div className="absolute inset-0 z-20">

          {/* LEFT — exact vertical centre, flush left */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-8 lg:left-12">
            <p
              className="text-white font-sans font-normal whitespace-nowrap"
              style={{
                fontSize: 'clamp(1.6rem, 2.8vw, 2.6rem)',
                letterSpacing: '-0.02em',
                lineHeight: 1,
                textShadow: '0 0 1px rgba(255,255,255,0.3)',
              }}
            >
              Others Host Competitions.
            </p>
          </div>

          {/* RIGHT — exact vertical centre, flush right */}
          <div className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-8 lg:right-12">
            <p
              className="text-white font-sans font-normal text-right"
              style={{
                fontSize: 'clamp(1.6rem, 2.8vw, 2.6rem)',
                letterSpacing: '-0.02em',
                lineHeight: 1.08,
                textShadow: '0 0 1px rgba(255,255,255,0.3)',
              }}
            >
              Archion Builds<br />Careers From Them.
            </p>
          </div>

          {/* META BLOCK — independently placed, bottom-right */}
          <div className="absolute right-4 sm:right-8 lg:right-12 flex flex-col items-end gap-[10px]"
            style={{ bottom: '26%' }}>
            {/* short rule */}
            <div className="w-[200px] h-px bg-white/30" />
            {/* body copy */}
            <p
              className="text-white text-right font-sans"
              style={{ fontSize: '12px', lineHeight: 1.5, opacity: 0.85 }}
            >
              These aren&apos;t just tools.<br />
              They&apos;re career catalysts.
            </p>
            {/* CTA */}
            <a
              href="#products"
              className="flex items-center gap-[6px] text-white/50 hover:text-white/90 transition-colors duration-300 font-sans uppercase"
              style={{ fontSize: '10px', letterSpacing: '0.14em', marginTop: '4px' }}
            >
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6l5 5 5-5"
                  stroke="currentColor" strokeWidth="1.5"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Take a closer look
            </a>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          PROBLEM / SOLUTION — editorial split
      ══════════════════════════════════════════════════ */}
      <section className="relative w-full bg-[#0c0c0c] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <p className="font-mono text-[10px] tracking-[0.28em] text-white/25 uppercase mb-6">The Problem</p>
              <h3 className="font-serif text-white/80 text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.02em] mb-6" style={{ fontStyle: 'italic' }}>
                The competition pipeline is broken at both ends.
              </h3>
              <div className="space-y-4">
                {[
                  { stat: '$150K+', desc: 'Average cost to run a traditional architecture competition through consultancies' },
                  { stat: '6–9 mo', desc: 'Typical timeline from brief to winner announcement' },
                  { stat: '~3%', desc: 'Of competition-winning designs that actually get built' },
                ].map(item => (
                  <div key={item.stat} className="flex gap-4 items-start">
                    <span className="shrink-0 font-mono text-[18px] font-light text-red-400/80 w-[80px]">{item.stat}</span>
                    <p className="text-[13px] text-white/40 leading-[1.7] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#EBFA13]/60 uppercase mb-6">The Archion Solution</p>
              <h3 className="font-serif text-white text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.02em] mb-6" style={{ fontStyle: 'italic' }}>
                AI-powered. End-to-end. Built to realize.
              </h3>
              <div className="space-y-4">
                {[
                  { stat: '60%', desc: 'Lower cost through AI-assisted brief generation and automated management' },
                  { stat: '<48hrs', desc: 'To launch a competition — from brief to live on platform' },
                  { stat: '60%', desc: 'Competition-to-commission conversion rate on realization projects' },
                ].map(item => (
                  <div key={item.stat} className="flex gap-4 items-start">
                    <span className="shrink-0 font-mono text-[18px] font-light text-[#EBFA13] w-[80px]">{item.stat}</span>
                    <p className="text-[13px] text-white/40 leading-[1.7] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          THREE PILLARS — with visual cards
      ══════════════════════════════════════════════════ */}
      <main id="products" className="w-full bg-black">
        {PRODUCTS.map((p, i) => (
          <article
            key={p.id}
            className="relative w-full border-t border-white/[0.06]"
          >
            <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                {/* Left — number + name */}
                <div className={`lg:col-span-5 flex flex-col gap-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg text-[12px] font-bold" style={{ backgroundColor: p.accent + '15', color: p.accent }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-white/30 uppercase">{p.label}</span>
                  </div>
                  <h2 className="font-sans font-semibold leading-[0.9] tracking-[-0.04em]" style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', color: p.accent }}>
                    {p.name}
                  </h2>
                  <h3 className="font-serif text-white leading-[1.15] tracking-[-0.02em] max-w-[440px]" style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)', fontStyle: 'italic' }}>
                    {p.tagline}
                  </h3>
                  <p className="text-white/40 text-[13px] leading-[1.8] font-light max-w-[420px]">
                    {p.description}
                  </p>
                  <a href="/auth/signin" className="inline-flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase font-semibold transition-colors duration-300 w-fit mt-2" style={{ color: p.accent }}>
                    Get Started
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </div>

                {/* Right — stats card + visual */}
                <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="rounded-2xl border border-white/[0.06] bg-[#0a0a0a] overflow-hidden">
                    {/* Image header */}
                    <div className="relative h-[240px] overflow-hidden">
                      <img
                        src={[
                          'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=400&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop&q=80',
                          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=400&fit=crop&q=80',
                        ][i]}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm" style={{ backgroundColor: p.accent + '20', color: p.accent }}>
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.accent }} />
                          {p.label.split(' / ')[1]}
                        </span>
                      </div>
                    </div>

                    {/* Stats grid */}
                    <div className="grid grid-cols-3 divide-x divide-white/[0.04]">
                      {p.stats.map(s => (
                        <div key={s.label} className="px-5 py-5 flex flex-col gap-1">
                          <span className="font-mono text-[22px] sm:text-[26px] font-light tracking-[-0.03em]" style={{ color: p.accent }}>{s.value}</span>
                          <span className="font-mono text-[8px] sm:text-[9px] text-white/25 uppercase tracking-[0.12em]">{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* ══════════════════════════════════════════════════
            HOW IT WORKS — step flow
        ══════════════════════════════════════════════════ */}
        <section className="border-t border-white/[0.06] bg-[#0a0a0a]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
            <div className="text-center mb-16">
              <p className="font-mono text-[10px] tracking-[0.28em] text-white/25 uppercase mb-4">How It Works</p>
              <h3 className="font-serif text-white text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.02em]" style={{ fontStyle: 'italic' }}>
                From brief to built — in four steps
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Create or Discover', desc: 'Clients launch competitions with AI-assisted briefs. Architects browse and get matched to opportunities that fit their expertise.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg> },
                { step: '02', title: 'Submit & Compete', desc: 'Upload designs through a streamlined submission flow. AI pre-screens for compliance. Anonymous judging ensures fairness.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15h6"/></svg> },
                { step: '03', title: 'Evaluate & Award', desc: 'Expert jury scores with calibrated rubrics. AI detects bias and normalizes scores. Winners are announced on platform.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> },
                { step: '04', title: 'Commission & Build', desc: 'Winning design transitions to a real commission. Contract templates, milestone tracking, and payment escrow — all on Archion.', icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg> },
              ].map((item, idx) => (
                <div key={item.step} className="relative flex flex-col gap-4 rounded-2xl border border-white/[0.06] bg-[#111111] p-6 hover:border-white/[0.12] transition-all duration-300 group">
                  {/* Connector line */}
                  {idx < 3 && <div className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-white/[0.08]" />}
                  <div className="flex items-center justify-between">
                    <span className="text-white/20 group-hover:text-[#EBFA13] transition-colors">{item.icon}</span>
                    <span className="font-mono text-[32px] font-light text-white/[0.06] leading-none">{item.step}</span>
                  </div>
                  <h4 className="text-[15px] font-semibold text-white tracking-[-0.01em]">{item.title}</h4>
                  <p className="text-[12px] text-white/35 leading-[1.7] font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            TRUSTED BY — social proof
        ══════════════════════════════════════════════════ */}
        <section className="border-t border-white/[0.06] bg-black">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-16 lg:py-20">
            <p className="font-mono text-[10px] tracking-[0.28em] text-white/20 uppercase text-center mb-10">Aggregating competitions from</p>
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {['Buildner', 'Malcolm Reading', 'RIBA', 'ArchDaily', 'Bustler', 'eVolo', 'WAC'].map(name => (
                <span key={name} className="text-[16px] sm:text-[18px] font-serif text-white/15 tracking-tight" style={{ fontStyle: 'italic' }}>{name}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            WHO IT'S FOR — audience cards
        ══════════════════════════════════════════════════ */}
        <section className="border-t border-white/[0.06] bg-[#0a0a0a]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
            <div className="text-center mb-14">
              <p className="font-mono text-[10px] tracking-[0.28em] text-white/25 uppercase mb-4">Built For</p>
              <h3 className="font-serif text-white text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.02em]" style={{ fontStyle: 'italic' }}>
                Every stakeholder in the competition lifecycle
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { role: 'Architects', desc: 'Discover competitions matched to your strengths. Submit entries, track scores, build your portfolio, and get commissioned.', color: '#22d3ee', link: '/auth/signin', features: ['AI-matched opportunities', 'Portfolio builder', 'Performance analytics'] },
                { role: 'Clients', desc: 'Launch competitions in days. AI builds your brief, manages submissions, and bridges you from competition winner to commission.', color: '#a78bfa', link: '/auth/signin', features: ['AI brief generation', '$15K vs $150K+ traditional', 'Commission pipeline'] },
                { role: 'Jury Members', desc: 'Score submissions with calibrated rubrics. AI detects bias in your scoring patterns and helps normalize across the panel.', color: '#f59e0b', link: '/auth/signin', features: ['Structured scoring', 'Bias detection', 'Calibration tools'] },
                { role: 'Institutions', desc: 'Run world-class design competitions for public buildings, cultural projects, and urban development at a fraction of the cost.', color: '#10b981', link: '/contact', features: ['Government compliant', 'Global architect reach', 'Full transparency'] },
              ].map(item => (
                <div key={item.role} className="flex flex-col rounded-2xl border border-white/[0.06] bg-[#111111] overflow-hidden hover:border-white/[0.12] transition-all duration-300">
                  <div className="p-6 flex-1 flex flex-col gap-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[14px] font-semibold text-white">{item.role}</span>
                    </div>
                    <p className="text-[12px] text-white/35 leading-[1.7] font-light">{item.desc}</p>
                    <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-white/[0.04]">
                      {item.features.map(f => (
                        <div key={f} className="flex items-center gap-2">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke={item.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          <span className="text-[11px] text-white/40">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <a href={item.link} className="flex items-center justify-center gap-2 border-t border-white/[0.04] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors hover:bg-white/[0.03]" style={{ color: item.color }}>
                    Get Started
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════
            BOTTOM CTA
        ══════════════════════════════════════════════════ */}
        <div className="border-t border-white/[0.06] bg-black px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
          <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-10">
            <div className="flex flex-col gap-4">
              <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase">
                Ready to compete?
              </p>
              <h4 className="font-serif text-white leading-[1.12] tracking-[-0.03em]" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)' }}>
                Start discovering competitions<br className="hidden sm:block" /> and building your career today.
              </h4>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a href="/auth/signin" className="inline-flex items-center gap-3 bg-[#EBFA13] hover:bg-white text-black text-[11px] tracking-[0.18em] uppercase font-semibold px-8 py-4 rounded-full transition-all duration-300">
                Sign In
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a href="/contact" className="inline-flex items-center justify-center gap-3 border border-white/[0.18] hover:border-white/[0.5] text-white/50 hover:text-white text-[11px] tracking-[0.18em] uppercase px-8 py-4 rounded-full transition-all duration-300">
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
