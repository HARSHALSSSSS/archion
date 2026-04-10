'use client';
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

/**
 * SimulationIntro Section
 * 
 * This component clones the light grey section containing introductory text about multi-agent simulation
 * and a "View Products" link, followed by a large dashboard-style interface with floating glassmorphism 
 * statistics cards over a liquid simulation background.
 */
export default function SimulationIntro() {
  const [topCard, setTopCard] = useState<'stats' | 'edu'>('stats');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const p = video.play();
    if (p !== undefined) p.catch(() => {});
  }, []);

  return (
    <section 
      id="section-1" 
      className="relative flex flex-col items-center overflow-x-hidden bg-[#C6C4C2] text-[#18181B] sm:px-8"
    >
      {/* Text Content Grid */}
      <div className="mx-auto mt-[100px] flex max-w-6xl flex-col items-start justify-between gap-x-12 gap-y-12 px-4 sm:mt-32 sm:flex-row sm:gap-x-24">
        <div className="w-full space-y-6 sm:w-1/2">
          <h2 className="text-[24px] font-normal leading-[28.8px] tracking-[-0.01em] text-[#18181B] font-sans">
            We&apos;re building threat intelligence software <br /> that maps the digital landscape using <br /> a neural graph approach.
          </h2>
        </div>
        <div className="w-full space-y-8 sm:w-1/2">
          <p className="text-[13px] font-normal tracking-tight text-[#18181B] leading-tight sm:max-w-md">
            Anticipate adversarial moves before they strike. Model attack vectors with hypothetical breach scenarios to measure the impact of threats that haven&apos;t yet materialized.
          </p>
          <div>
            <div className="group flex cursor-pointer items-center">
              <a 
                className="flex items-center text-[10px] font-medium uppercase tracking-[0.05em] transition-all duration-300 hover:opacity-70" 
                href="/products"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2"
                >
                  <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>View Solutions</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Large Dashboard-Style Interface */}
      <div className="mx-auto w-full px-4 sm:px-0">
        {/* overflow: visible so gauge card can float above the top edge */}
        <div className="relative mx-auto mt-16 h-[460px] w-full max-w-screen-2xl rounded-t-[40px] bg-black p-2 pb-0 sm:mt-32 sm:h-[680px] sm:p-4 sm:pb-0 shadow-2xl" style={{ overflow: 'visible' }}>
          <div className="flex h-full w-full flex-col">
            {/* Dashboard Mock Header */}
            <nav className="flex w-full items-center justify-between rounded-xl bg-black px-8 pb-4 pt-2 text-white relative z-10">
              <div className="flex items-center gap-2">
                <svg width="16" height="18" viewBox="0 0 20 22" fill="none" overflow="visible" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z"
                    stroke="white" strokeWidth="1.4" strokeLinejoin="round"/>
                  <path d="M6.5 11l2.8 2.8L14 8"
                    stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.15em' }}
                  className="text-white text-[10px] font-semibold uppercase">
                  Archion
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider">
                <div className="mr-6 hidden sm:flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full border border-gray-600 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-accent-lime"></div>
                  </div>
                </div>
                <Image 
                  alt="Avatar" 
                  width={24} 
                  height={24} 
                  className="hidden rounded-full sm:block grayscale" 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/5f0012d0-3c60-4469-bf41-98ed2f76c496-aaru-com/assets/images/images_1.png" 
                />
                <span>Alex</span>
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
            </nav>

            {/* Video Background Section — clipped independently */}
            <div className="relative h-full w-full overflow-hidden rounded-t-2xl">
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="https://res.cloudinary.com/draxyhehv/video/upload/so_0,q_auto,f_jpg/snow_eo5cxg.jpg"
                disablePictureInPicture
                className="absolute inset-0 h-full w-full object-cover"
                aria-label="Liquid simulation video"
              >
                {/* WebM first — smaller file, faster decode on modern browsers */}
                <source src="https://res.cloudinary.com/draxyhehv/video/upload/q_auto,f_webm/snow_eo5cxg.webm" type="video/webm" />
                {/* MP4 / H.264 fallback for Safari and older browsers */}
                <source src="https://res.cloudinary.com/draxyhehv/video/upload/q_auto,f_mp4,vc_h264/snow_eo5cxg.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          {/* ── Floating Cards — positioned relative to the full black container ── */}
          <div className="absolute inset-0 pointer-events-none hidden sm:block" style={{ overflow: 'visible' }}>

            {/* ── Card 2: Gauge — extends above the black container ── */}
            <div className="absolute pointer-events-auto rounded-2xl text-center transition-transform duration-300 hover:scale-[1.03]"
              style={{
                width: 345,
                left: '28%',
                top: -45,
                zIndex: 30,
                padding: '32px 32px 28px',
                background: 'rgba(255,255,255,0.62)',
                backdropFilter: 'blur(28px) saturate(1.4)',
                WebkitBackdropFilter: 'blur(28px) saturate(1.4)',
                border: '1px solid rgba(255,255,255,0.45)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.06), 0 0 0 1px rgba(255,255,255,0.12)',
              }}>
              <div className="relative mx-auto flex items-center justify-center" style={{ width: 262, height: 262 }}>
                <svg viewBox="0 0 262 262" width="262" height="262" fill="none">
                  {Array.from({ length: 60 }, (_, i) => {
                    const angle = (i / 60) * 360;
                    const rad   = (angle - 90) * (Math.PI / 180);
                    const big   = i % 5 === 0;
                    const r1    = big ? 105 : 108;
                    const r2    = 118;
                    const cx = 131, cy = 131;
                    return (
                      <line key={i}
                        x1={cx + Math.cos(rad) * r1} y1={cy + Math.sin(rad) * r1}
                        x2={cx + Math.cos(rad) * r2} y2={cy + Math.sin(rad) * r2}
                        stroke={i / 60 <= 0.6 ? '#1a5c35' : 'rgba(0,0,0,0.10)'}
                        strokeWidth={big ? 2.4 : 1.2}
                        strokeLinecap="round"
                      />
                    );
                  })}
                  <circle cx="131" cy="131" r="88" stroke="rgba(0,0,0,0.04)" strokeWidth="1" />
                  <circle cx="131" cy="131" r="88"
                    stroke="#0AE77A" strokeWidth="3"
                    strokeDasharray={`${2 * Math.PI * 88 * 0.6} ${2 * Math.PI * 88}`}
                    strokeLinecap="round"
                    transform="rotate(-90 131 131)"
                  />
                </svg>
                <span className="absolute text-[50px] font-light tracking-tight text-black">60%</span>
              </div>
              <div className="mt-5 flex justify-around text-center">
                <div>
                  <p className="text-[17px] font-semibold text-black leading-none">27K</p>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.07em] text-black/38 mt-2">Alt Statistics</p>
                </div>
                <div className="w-px bg-black/8" />
                <div>
                  <p className="text-[17px] font-semibold text-black leading-none">100%</p>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.07em] text-black/38 mt-2">Accuracy</p>
                </div>
              </div>
            </div>

            {/* ── Card 1: 55.24% — lower-left, glassmorphic ── */}
            <div className="absolute pointer-events-auto rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
              style={{
                width: 345,
                left: -10,
                top: '32%',
                zIndex: 20,
                height: 345,
                background: 'rgba(255,255,255,0.48)',
                backdropFilter: 'blur(32px) saturate(1.5)',
                WebkitBackdropFilter: 'blur(32px) saturate(1.5)',
                border: '1px solid rgba(255,255,255,0.35)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.05)',
              }}>

              <div className="relative w-full h-full">
                {/* Right column — striped top (40%), green bottom (60%) */}
                <div className="absolute right-0 top-0 bottom-0 flex flex-col" style={{ width: '52%' }}>
                  <div style={{
                    height: '38%',
                    backgroundImage: 'repeating-linear-gradient(135deg, transparent, transparent 7px, rgba(0,0,0,0.055) 7px, rgba(0,0,0,0.055) 8px)',
                    backgroundColor: 'rgba(240,242,244,0.85)',
                  }} />
                  <div style={{
                    flex: 1,
                    background: '#1a7a42',
                  }} />
                </div>

                {/* Stat label — left side, top aligned with stripe/green line */}
                <div className="absolute z-10" style={{ left: 20, top: '32%' }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.75)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    border: '1px solid rgba(255,255,255,0.5)',
                    borderRadius: 10,
                    padding: '14px 18px',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                  }}>
                    <p style={{ fontSize: 22, fontWeight: 600, color: '#0f172a', lineHeight: 1, letterSpacing: '-0.02em', margin: 0 }}>55.24%</p>
                    <p style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(0,0,0,0.42)', textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: 7 }}>200 Prefer Statement A</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Card 3: Statistics — extends slightly above, overlaps blue card ── */}
            <div
              className="absolute pointer-events-auto rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.03]"
              style={{
                width: 310,
                right: 296,
                top: '8%',
                zIndex: topCard === 'stats' ? 30 : 18,
                padding: '22px 22px 18px',
                background: 'rgba(255,255,255,0.62)',
                backdropFilter: 'blur(28px) saturate(1.4)',
                WebkitBackdropFilter: 'blur(28px) saturate(1.4)',
                border: '1px solid rgba(255,255,255,0.45)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.06), 0 0 0 1px rgba(255,255,255,0.12)',
              }}
              onMouseEnter={() => setTopCard('stats')}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <p style={{ fontSize: 9, letterSpacing: '0.1em', fontWeight: 700, color: 'rgba(0,0,0,0.35)', textTransform: 'uppercase' }}>
                  Statistics
                </p>
                <span style={{
                  background: '#0AE77A', borderRadius: 3,
                  padding: '3px 8px', fontSize: 7, fontWeight: 700,
                  letterSpacing: '0.08em', textTransform: 'uppercase', color: '#000',
                }}>
                  Peak in 2022
                </span>
              </div>

              {/* Bar chart */}
              <div className="relative flex items-end" style={{ height: 160, gap: 3 }}>
                {/* Subtle horizontal grid */}
                {[0,25,50,75,100].map(p => (
                  <div key={p} className="absolute w-full" style={{ bottom: `${p}%`, height: 1, background: 'rgba(0,0,0,0.05)' }} />
                ))}
                {[12,20,14,28,22,38,26,58,44,30,22,16,40,100,42,28,18,24].map((h, i) => (
                  <div key={i} style={{
                    flex: 1,
                    height: `${h}%`,
                    borderRadius: '2px 2px 1px 1px',
                    backgroundColor: i === 13 ? '#0AE77A' : 'rgba(0,0,0,0.13)',
                    transition: 'height 0.3s ease',
                  }} />
                ))}
              </div>

              {/* Bottom axis labels */}
              <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 7.5, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.22)' }}>
                <span>Age</span><span>Edu</span>
              </div>
            </div>

            {/* ── Card 4: Education / Ethnicity / Residence — flush right, extends beyond ── */}
            <div
              className="absolute pointer-events-auto cursor-pointer transition-all duration-300 overflow-hidden hover:scale-[1.03]"
              style={{
                right: -16,
                top: '20%',
                zIndex: topCard === 'edu' ? 30 : 20,
                borderRadius: '16px 0 0 16px',
                background: 'rgba(255,255,255,0.62)',
                backdropFilter: 'blur(28px) saturate(1.4)',
                WebkitBackdropFilter: 'blur(28px) saturate(1.4)',
                border: '1px solid rgba(255,255,255,0.45)',
                borderRight: 'none',
                boxShadow: '0 8px 40px rgba(0,0,0,0.06), 0 0 0 1px rgba(255,255,255,0.12)',
              }}
              onMouseEnter={() => setTopCard('edu')}
            >
              <div className="flex" style={{ height: 420 }}>
                {[
                  { label: 'Education',  cols: ['#DBEAFE','#93C5FD','#3B82F6','#1D4ED8','#1E3A8A'] },
                  { label: 'Ethnicity',  cols: ['#BFDBFE','#60A5FA','#2563EB','#1E40AF','#172554'] },
                  { label: 'Residence',  cols: ['#EFF6FF','#BFDBFE','#3B82F6','#1D4ED8','#1E3A8A'] },
                ].map(({ label, cols }) => (
                  <div key={label} className="relative flex flex-col overflow-hidden"
                    style={{ width: 148, borderRight: '1px solid rgba(0,0,0,0.05)' }}>
                    {/* Label at top on dark bg */}
                    <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 2 }}>
                      <p style={{ fontSize: 8, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(0,0,0,0.65)' }}>
                        {label}
                      </p>
                    </div>
                    {/* Stacked colour blocks — fills column top to bottom */}
                    <div style={{ flex: 1, background: '#EFF6FF' }} />
                    <div style={{ height: '18%', background: cols[1] }} />
                    <div style={{ height: '22%', background: cols[2] }} />
                    <div style={{ height: '26%', background: cols[3] }} />
                    <div style={{ height: '22%', background: cols[4] }} />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}