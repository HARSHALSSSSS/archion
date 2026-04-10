'use client';

import React, { useRef, useEffect, useState } from 'react';

const OcpiSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const onCanPlay = () => {
      setVideoReady(true);
      video.play().catch(() => {});
    };
    if (video.readyState >= 3) {
      onCanPlay();
    } else {
      video.addEventListener('canplaythrough', onCanPlay, { once: true });
    }
    return () => video.removeEventListener('canplaythrough', onCanPlay);
  }, []);

  return (
    <section className="relative w-full bg-[#0a0a0a] border-t border-white/[0.06]">
      {/* Top heading */}
      <div className="px-5 sm:px-10 lg:px-14 pt-20 sm:pt-28 pb-10 sm:pb-14">
        <p className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase mb-4">Competition Intelligence</p>
        <h2
          className="font-serif text-white leading-[1.05] tracking-[-0.04em] max-w-[520px]"
          style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.2rem)', fontWeight: 300, fontStyle: 'italic' }}
        >
          The ACI. The pulse of<br />
          architecture competitions.
        </h2>
      </div>

      {/* Content panel — single joined unit */}
      <div className="px-5 sm:px-10 lg:px-14 pb-20 sm:pb-28">
        <div className="flex flex-col lg:flex-row rounded-2xl overflow-hidden border border-white/[0.06] bg-[#111111]">

          {/* ── Left — Video placeholder ── */}
          <div className="relative w-full lg:w-[60%]" style={{ minHeight: 420 }}>
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
            >
              <source src="https://res.cloudinary.com/draxyhehv/video/upload/w_auto,f_auto,q_auto:best/clip_2_uezein.mp4" type="video/mp4" />
            </video>

            {/* Fallback placeholder */}
            {!videoReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#0e0e0e]">
                <div className="flex flex-col items-center gap-3 text-white/15">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em]">Video Placeholder</span>
                </div>
              </div>
            )}

            {/* Center overlay text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <span className="font-serif text-black tracking-[-0.04em] drop-shadow-[0_0_40px_rgba(0,0,0,0.3)]" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 4rem)', fontStyle: 'italic', fontWeight: 400 }}>
                Archion
              </span>
            </div>

            {/* Y-axis price labels */}
            <div className="absolute left-4 top-5 bottom-5 flex flex-col justify-between pointer-events-none z-10">
              <span className="font-mono text-[10px] text-white/20 tracking-wide">2.4K</span>
              <span className="font-mono text-[10px] text-white/20 tracking-wide">1.8K</span>
              <span className="font-mono text-[10px] text-white/20 tracking-wide">1.2K</span>
            </div>
          </div>

          {/* ── Right — Index card ── */}
          <div className="w-full lg:w-[40%] border-t lg:border-t-0 lg:border-l border-white/[0.06] px-8 sm:px-10 py-10 sm:py-12 flex flex-col justify-center">

            {/* Thick white rule */}
            <div className="w-full h-[2px] bg-white mb-8" />

            {/* Eyebrow: dot + INDEX */}
            <div className="flex items-center gap-2.5 mb-6">
              <span className="h-[5px] w-[5px] rounded-full bg-white/50" />
              <span
                className="font-mono uppercase tracking-[0.22em] text-white/40"
                style={{ fontSize: '9px', fontWeight: 500 }}
              >
                Live Index
              </span>
            </div>

            {/* Product name — heavy sans-serif */}
            <h3
              className="text-white leading-[0.92] tracking-[-0.035em] mb-10"
              style={{
                fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
                fontWeight: 300,
                letterSpacing: '-0.04em',
              }}
            >
              ACI-Global<br />
              Live
              <sup
                className="inline-flex items-center justify-center ml-2 rounded-full border border-white/25"
                style={{
                  width: 22,
                  height: 22,
                  fontSize: 11,
                  color: 'rgba(255,255,255,0.45)',
                  verticalAlign: 'super',
                  position: 'relative',
                  top: '-0.35em',
                }}
              >
                +
              </sup>
            </h3>

            {/* Description */}
            <p
              className="text-white/40 font-light max-w-[340px]"
              style={{ fontSize: '13.5px', lineHeight: 1.7, letterSpacing: '0.005em' }}
            >
              The ACI tracks live competition activity across the global architecture landscape — open calls, submission volumes, prize pools, and commission rates. The definitive benchmark for architects, clients, and institutions worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OcpiSection;
