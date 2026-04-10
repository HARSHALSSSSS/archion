'use client';

import React, { useRef, useEffect } from 'react';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ─── AI tracking overlay data ──────────────────────────────
   Positions are % of viewport (left, top).
   Matches the Figma biometric-scan aesthetic.
─────────────────────────────────────────────────────────── */
const DOTS = [
  { x: 46, y:  8, r: 4,   delay: '0s',    dur: '3.2s' },
  { x: 43, y: 19, r: 5.5, delay: '0.6s',  dur: '4.1s' },
  { x: 57, y: 27, r: 4.5, delay: '1.1s',  dur: '3.7s' },
  { x: 63, y: 43, r: 5,   delay: '0.3s',  dur: '2.9s' },
  { x: 71, y: 57, r: 4,   delay: '1.8s',  dur: '3.5s' },
  { x: 73, y: 80, r: 3.5, delay: '0.9s',  dur: '4.4s' },
  { x: 38, y: 62, r: 4,   delay: '2.2s',  dur: '3.0s' },
  { x: 50, y: 88, r: 3,   delay: '1.4s',  dur: '3.8s' },
];

const BOXES = [
  { x: 54, y: 14, w: 32, h: 28, delay: '0.4s',  dur: '5s'   },
  { x: 28, y: 50, w: 26, h: 22, delay: '1.2s',  dur: '4.5s' },
  { x: 66, y: 59, w: 30, h: 26, delay: '0.8s',  dur: '5.2s' },
  { x: 53, y: 70, w: 24, h: 20, delay: '2.0s',  dur: '4.8s' },
  { x: 71, y: 86, w: 22, h: 18, delay: '1.6s',  dur: '5.5s' },
];

/* ─── SVG illustrations — one per value card ───────────────
   All drawn on a 280×190 canvas. Pure geometric, no AI.
─────────────────────────────────────────────────────────── */

/** Transparency — geometric iris / eye */
const EyeSVG = () => (
  <svg viewBox="0 0 280 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* outer ellipse (eyelid form) */}
    <ellipse cx="140" cy="95" rx="88" ry="46" stroke="white" strokeWidth="1.2" strokeOpacity="0.25"/>
    {/* iris rings */}
    <circle cx="140" cy="95" r="38" stroke="white" strokeWidth="1.1" strokeOpacity="0.55"/>
    <circle cx="140" cy="95" r="28" stroke="white" strokeWidth="0.7" strokeOpacity="0.35"/>
    {/* pupil */}
    <circle cx="140" cy="95" r="13" fill="white" fillOpacity="0.12" stroke="white" strokeWidth="1.4" strokeOpacity="0.9"/>
    <circle cx="140" cy="95" r="4"  fill="white" fillOpacity="0.85"/>
    {/* 12 iris radial spokes */}
    {Array.from({length:12},(_,i)=>{
      const a=i*(Math.PI*2/12); const r1=14,r2=26;
      return <line key={i}
        x1={140+Math.cos(a)*r1} y1={95+Math.sin(a)*r1}
        x2={140+Math.cos(a)*r2} y2={95+Math.sin(a)*r2}
        stroke="white" strokeWidth="0.7" strokeOpacity="0.4"/>;
    })}
    {/* 4 compass tick marks on outer iris */}
    {[0,90,180,270].map((deg,i)=>{
      const a=deg*Math.PI/180;
      return <line key={i}
        x1={140+Math.cos(a)*38} y1={95+Math.sin(a)*38}
        x2={140+Math.cos(a)*46} y2={95+Math.sin(a)*46}
        stroke="white" strokeWidth="1.2" strokeOpacity="0.6"/>;
    })}
    {/* highlight glint */}
    <circle cx="149" cy="87" r="3.5" fill="white" fillOpacity="0.45"/>
    {/* corner label */}
    <text x="12" y="180" fill="white" fillOpacity="0.18" fontSize="8" fontFamily="monospace">TRANSPARENCY · AR</text>
  </svg>
);

/** Precision — technical scope / crosshair */
const CrosshairSVG = () => (
  <svg viewBox="0 0 280 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    {/* three concentric rings */}
    <circle cx="140" cy="95" r="68" stroke="white" strokeWidth="0.6" strokeOpacity="0.18"/>
    <circle cx="140" cy="95" r="48" stroke="white" strokeWidth="0.9" strokeOpacity="0.35"/>
    <circle cx="140" cy="95" r="26" stroke="white" strokeWidth="1.1" strokeOpacity="0.6"/>
    {/* crosshair lines with center gap */}
    <line x1="72" y1="95" x2="114" y2="95" stroke="white" strokeWidth="1.1" strokeOpacity="0.8"/>
    <line x1="166" y1="95" x2="208" y2="95" stroke="white" strokeWidth="1.1" strokeOpacity="0.8"/>
    <line x1="140" y1="27" x2="140" y2="69" stroke="white" strokeWidth="1.1" strokeOpacity="0.8"/>
    <line x1="140" y1="121" x2="140" y2="163" stroke="white" strokeWidth="1.1" strokeOpacity="0.8"/>
    {/* center diamond */}
    <polygon points="140,88 147,95 140,102 133,95"
      stroke="white" strokeWidth="1.2" strokeOpacity="0.9" fill="white" fillOpacity="0.1"/>
    <circle cx="140" cy="95" r="2.5" fill="white" fillOpacity="0.9"/>
    {/* degree ticks on outer ring */}
    {Array.from({length:36},(_,i)=>{
      const a=i*(Math.PI*2/36); const big=i%9===0;
      return <line key={i}
        x1={140+Math.cos(a)*68} y1={95+Math.sin(a)*68}
        x2={140+Math.cos(a)*(big?60:64)} y2={95+Math.sin(a)*(big?60:64)}
        stroke="white" strokeWidth={big?1.2:0.5} strokeOpacity={big?0.7:0.25}/>;
    })}
    {/* readout box */}
    <rect x="154" y="72" width="42" height="16" rx="2"
      stroke="white" strokeWidth="0.6" strokeOpacity="0.3" fill="white" fillOpacity="0.04"/>
    <text x="158" y="83" fill="white" fillOpacity="0.5" fontSize="7" fontFamily="monospace">0.000° ± 0</text>
    <text x="12" y="180" fill="white" fillOpacity="0.18" fontSize="8" fontFamily="monospace">PRECISION · AR</text>
  </svg>
);

/** Persistence — continuous circuit loop with nodes */
const LoopSVG = () => {
  const nodes = [
    {x:140,y:27},{x:210,y:60},{x:222,y:130},{x:170,y:168},
    {x:110,y:168},{x:58,y:130},{x:70,y:60},
  ];
  const d = nodes.map((n,i)=>`${i===0?'M':'L'}${n.x},${n.y}`).join(' ')+'Z';
  return (
    <svg viewBox="0 0 280 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* polygon path */}
      <path d={d} stroke="white" strokeWidth="1.1" strokeOpacity="0.3" strokeDasharray="4 3"/>
      {/* animated dash that runs the loop */}
      <path d={d} stroke="white" strokeWidth="1.6" strokeOpacity="0.8"
        strokeDasharray="30 200"
        style={{animation:'vx-loop-dash 3s linear infinite'}}/>
      {/* nodes */}
      {nodes.map((n,i)=>(
        <g key={i}>
          <rect x={n.x-5} y={n.y-5} width="10" height="10" rx="1"
            stroke="white" strokeWidth="1" strokeOpacity="0.7"
            fill="white" fillOpacity="0.08"/>
          <circle cx={n.x} cy={n.y} r="2" fill="white" fillOpacity="0.85"/>
        </g>
      ))}
      {/* arrow tip */}
      <polygon points="140,22 136,32 144,32" fill="white" fillOpacity="0.7"/>
      {/* center label */}
      <text x="118" y="102" fill="white" fillOpacity="0.55" fontSize="9" fontFamily="monospace">∞ ACTIVE</text>
      <text x="12" y="180" fill="white" fillOpacity="0.18" fontSize="8" fontFamily="monospace">PERSISTENCE · AR</text>
    </svg>
  );
};

/** Integrity — hexagonal shield + lock */
const ShieldSVG = () => {
  const hex = (cx:number,cy:number,r:number) =>
    Array.from({length:6},(_,i)=>{
      const a=i*(Math.PI/3)-Math.PI/6;
      return `${i===0?'M':'L'}${(cx+Math.cos(a)*r).toFixed(1)},${(cy+Math.sin(a)*r).toFixed(1)}`;
    }).join(' ')+'Z';
  return (
    <svg viewBox="0 0 280 190" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* outer hex rings */}
      <path d={hex(140,95,72)} stroke="white" strokeWidth="0.5" strokeOpacity="0.12"/>
      <path d={hex(140,95,56)} stroke="white" strokeWidth="0.7" strokeOpacity="0.22"/>
      <path d={hex(140,95,40)} stroke="white" strokeWidth="1.1" strokeOpacity="0.5" fill="white" fillOpacity="0.04"/>
      {/* shield chevron inside hex */}
      <path d="M140 62 L162 72 L162 95 C162 110 151 120 140 128 C129 120 118 110 118 95 L118 72 Z"
        stroke="white" strokeWidth="1.3" strokeOpacity="0.75" fill="white" fillOpacity="0.06"/>
      {/* lock shackle */}
      <path d="M132 95 L132 88 A8 8 0 0 1 148 88 L148 95"
        stroke="white" strokeWidth="1.4" strokeOpacity="0.8" strokeLinecap="round"/>
      {/* lock body */}
      <rect x="128" y="94" width="24" height="18" rx="3"
        stroke="white" strokeWidth="1.2" strokeOpacity="0.8" fill="white" fillOpacity="0.1"/>
      {/* keyhole */}
      <circle cx="140" cy="102" r="3.5" fill="white" fillOpacity="0.7"/>
      <line x1="140" y1="105.5" x2="140" y2="110" stroke="white" strokeWidth="1.2" strokeOpacity="0.7" strokeLinecap="round"/>
      {/* hex grid pattern (subtle) */}
      {[-22,0,22].map(dx=>[-18,0,18].map(dy=>(
        <path key={`${dx}${dy}`} d={hex(140+dx,95+dy,7)}
          stroke="white" strokeWidth="0.3" strokeOpacity="0.07"/>
      )))}
      <text x="12" y="180" fill="white" fillOpacity="0.18" fontSize="8" fontFamily="monospace">INTEGRITY · AR</text>
    </svg>
  );
};

/* ─── Value pillars ─────────────────────────────────────── */
const VALUES = [
  {
    n: '01',
    title: 'Transparency',
    body: 'Every competition on our platform operates with clear criteria, open evaluation, and honest feedback. Architects deserve to know why — not just whether — they won.',
    Illus: EyeSVG,
    spinDur: '14s',
  },
  {
    n: '02',
    title: 'Precision',
    body: 'Our AI matches architects to opportunities with surgical accuracy. Every recommendation, every score, every brief is calibrated to eliminate noise and surface what matters.',
    Illus: CrosshairSVG,
    spinDur: '9s',
  },
  {
    n: '03',
    title: 'Persistence',
    body: 'Great design does not end at the award ceremony. We follow through — from competition to contract, from concept to construction. The full lifecycle, every time.',
    Illus: LoopSVG,
    spinDur: '11s',
  },
  {
    n: '04',
    title: 'Integrity',
    body: 'We protect intellectual property, ensure anonymous judging, and handle payments with escrow-grade security. Trust is the foundation of every transaction on our platform.',
    Illus: ShieldSVG,
    spinDur: '18s',
  },
];

const MILESTONES = [
  { year: '2024', text: 'Archion founded with the mission to bridge the gap between architecture competitions and built projects.' },
  { year: 'Q3 2024', text: 'AI-powered Competition Engine prototype validated with 5 partner architecture schools across 3 continents.' },
  { year: 'Q4 2024', text: 'Seed round closed. Smart Matching algorithm achieves 94% relevance accuracy in blind architect-brief pairing.' },
  { year: 'Q1 2025', text: 'Platform beta launched with 15 ideas competitions and 2,000+ registered architects from 80+ countries.' },
  { year: 'Q2 2025', text: 'First realization competition completed — winning design commissioned by a major cultural institution.' },
  { year: 'Q4 2025', text: 'Commission Pipeline goes live: contract templates, milestone tracking, and payment escrow for all realization competitions.' },
  { year: '2026', text: 'Series A — global expansion. 10,000+ architects, 80+ competitions per year, and partnerships with Buildner, Malcolm Reading, and leading institutions.' },
];

/* ─── About Page ─────────────────────────────────────────── */
export default function AboutPage() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    const tryPlay = () => v.play().catch(() => {});
    if (v.readyState >= 3) {
      tryPlay();
    } else {
      v.addEventListener('canplaythrough', tryPlay, { once: true });
    }
    return () => v.removeEventListener('canplaythrough', tryPlay);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      <Navbar />

      {/* ════════════════════════════════════════════════════
          HERO  —  full-viewport video + AI scan overlay
      ════════════════════════════════════════════════════ */}
      <section className="relative h-screen w-full overflow-hidden">

        {/* Background video */}
        <video
          ref={videoRef}
          autoPlay loop muted playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: 'transform', transform: 'translateZ(0)' }}
        >
          {/* WebM — smaller file, faster decode on modern browsers */}
          <source src="https://res.cloudinary.com/draxyhehv/video/upload/w_auto,f_auto,q_auto:best/Clip_3_1_xbqsfj.mp4" type="video/mp4" />
        </video>

        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-black/[0.03]" />
        <div className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, transparent 80%, rgba(0,0,0,0.12) 100%)' }} />

        {/* Dither grain */}
        <div className="pointer-events-none absolute inset-0 z-10 opacity-[0.15]">
          <div className="h-full w-full bg-[radial-gradient(circle,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:4px_4px]" />
        </div>

        {/* ── AI SCAN OVERLAY ── */}
        <div className="pointer-events-none absolute inset-0 z-20">

          {/* Animated tracking dots */}
          {DOTS.map((d, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                left: `${d.x}%`,
                top:  `${d.y}%`,
                width:  d.r * 2,
                height: d.r * 2,
                marginLeft: -d.r,
                marginTop:  -d.r,
                opacity: 0,
                animation: `about-dot-pulse ${d.dur} ease-in-out ${d.delay} infinite`,
              }}
            />
          ))}

          {/* Hollow detection boxes */}
          {BOXES.map((b, i) => (
            <span
              key={i}
              className="absolute border border-white/50"
              style={{
                left:   `${b.x}%`,
                top:    `${b.y}%`,
                width:  b.w,
                height: b.h,
                marginLeft: -b.w / 2,
                marginTop:  -b.h / 2,
                opacity: 0,
                animation: `about-box-pulse ${b.dur} ease-in-out ${b.delay} infinite`,
              }}
            />
          ))}
        </div>

        {/* ── HERO TEXT — bottom-left ── */}
        <div className="absolute bottom-[38%] left-5 sm:left-10 lg:left-14 z-30 max-w-[640px]">
          <h1
            className="text-white font-serif leading-[1.0] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)', fontWeight: 300, fontStyle: 'italic' }}
          >
            Designing A More<br />Connected Future.
          </h1>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          MISSION STATEMENT  —  white background
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-white border-b border-black/[0.07] px-5 sm:px-10 lg:px-14 py-20 lg:py-32 flex flex-col items-center text-center">
        <p className="font-mono text-[9px] tracking-[0.3em] text-black/25 uppercase mb-10">
          Our Purpose
        </p>
        <p
          className="font-serif text-black leading-[1.22] tracking-[-0.035em] max-w-[760px]"
          style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.8rem)', fontWeight: 300, fontStyle: 'italic' }}
        >
          Archion exists to ensure the world&apos;s best architecture gets built — not buried in
          competition archives. We believe every visionary design deserves a path from concept
          to commission, and we are building the platform to make that inevitable.
        </p>
      </section>

      {/* ════════════════════════════════════════════════════
          VALUES  —  SVG-illustrated cards, auto-scroll left
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#0a0a0a] border-b border-white/[0.07] py-20 lg:py-28 overflow-hidden">
        {/* Section label — padded */}
        <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase mb-12 px-5 sm:px-10 lg:px-14">
          What We Believe In
        </p>

        {/* Marquee track — hover pauses, double set for seamless loop */}
        <div
          className="flex gap-6 group"
          style={{ animation: 'vx-scroll-left 22s linear infinite', width: 'max-content' }}
          onMouseEnter={e => (e.currentTarget.style.animationPlayState = 'paused')}
          onMouseLeave={e => (e.currentTarget.style.animationPlayState = 'running')}
        >
          {/* Render twice for infinite seamless loop */}
          {[...VALUES, ...VALUES].map((v, i) => (
            <article
              key={i}
              className="relative flex-shrink-0 w-[300px] rounded-2xl border border-white/[0.09] bg-[#111111] overflow-hidden cursor-default"
              style={{
                transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-14px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 28px 60px rgba(0,0,0,0.6)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              {/* Illustration area */}
              <div className="w-full h-[190px] border-b border-white/[0.07] bg-[#0d0d0d] flex items-center justify-center p-4">
                <v.Illus />
              </div>

              {/* Text area */}
              <div className="p-6 flex flex-col gap-[10px]">
                <span className="font-mono text-[10px] text-white/30 tracking-[0.22em] uppercase">{v.n}</span>
                <h3 className="font-sans font-semibold text-white text-[1.05rem] tracking-[-0.02em] leading-[1.2] mt-1">
                  {v.title}
                </h3>
                <p className="text-white/50 text-[12px] leading-[1.75] font-light tracking-[0.005em]">{v.body}</p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-6 right-6 h-px bg-white/[0.05]" />
            </article>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          TIMELINE
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#0c0c0c] border-b border-white/[0.06] px-5 sm:px-10 lg:px-14 py-20 lg:py-28">
        <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase mb-14">
          Our Journey
        </p>
        <div className="flex flex-col">
          {MILESTONES.map((m) => (
            <div
              key={m.year}
              className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-0 border-t border-white/[0.06] py-6"
            >
              <span className="sm:w-[160px] shrink-0 font-mono text-[13px] font-medium tracking-[0.06em]"
                style={{ color: '#EBFA13' }}>
                {m.year}
              </span>
              <p className="text-white text-[14px] leading-[1.75] max-w-[580px] font-light tracking-[0.01em]">
                {m.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          CLOSING CTA
      ════════════════════════════════════════════════════ */}
      <section className="w-full bg-black px-5 sm:px-10 lg:px-14 py-20 lg:py-28 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-12">
        <div className="flex flex-col gap-5">
          <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase">
            Join the movement
          </p>
          <h4
            className="font-serif text-white leading-[1.08] tracking-[-0.04em]"
            style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic' }}
          >
            Help us redefine how<br className="hidden sm:block" /> architecture gets built.
          </h4>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <a href="/careers"
            className="inline-flex items-center gap-3 bg-[#EBFA13] hover:bg-white text-black text-[11px] tracking-[0.18em] uppercase font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300">
            View Open Roles
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="/contact"
            className="inline-flex items-center justify-center gap-3 border border-white/[0.18] hover:border-white/[0.55] text-white/50 hover:text-white text-[11px] tracking-[0.18em] uppercase font-sans px-8 py-4 rounded-full transition-all duration-300">
            Contact Us
          </a>
        </div>
      </section>

      {/* CSS keyframes */}
      <style>{`
        @keyframes about-dot-pulse {
          0%,100% { opacity: 0; transform: scale(0.6); }
          40%,60%  { opacity: 1; transform: scale(1);   }
        }
        @keyframes about-box-pulse {
          0%,100% { opacity: 0; }
          30%,70%  { opacity: 1; }
        }
        @keyframes vx-scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes vx-loop-dash {
          0%   { stroke-dashoffset: 0; }
          100% { stroke-dashoffset: -230; }
        }
        @keyframes vx-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

      <Footer />
    </div>
  );
}
