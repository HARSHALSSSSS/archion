'use client';
import React, { useRef, useEffect, useState } from 'react';

const VIDEO_SRC = 'https://res.cloudinary.com/draxyhehv/video/upload/w_auto,f_auto,q_auto:best/hero_section_blzoyx.mp4';

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // GPU-composited layer — prevents jank during playback
    video.style.willChange = 'transform';
    video.style.transform = 'translateZ(0)';
    video.muted = true;

    const tryPlay = () => {
      video.play().catch(() => {
        // Retry once after a short delay (handles some mobile autoplay blocks)
        setTimeout(() => video.play().catch(() => {}), 300);
      });
    };

    const onCanPlay = () => {
      setReady(true);
      tryPlay();
    };

    // If already buffered enough, play immediately
    if (video.readyState >= 3) {
      onCanPlay();
    } else {
      video.addEventListener('canplaythrough', onCanPlay, { once: true });
    }

    // Recover from stalls (network hiccup mid-play)
    const onStalled = () => tryPlay();
    video.addEventListener('stalled', onStalled);
    video.addEventListener('suspend', onStalled);

    return () => {
      video.removeEventListener('canplaythrough', onCanPlay);
      video.removeEventListener('stalled', onStalled);
      video.removeEventListener('suspend', onStalled);
    };
  }, []);

  return (
    <section id="section-0" className="relative min-h-[600px] w-full overflow-hidden bg-black text-white" style={{ height: '115vh' }}>
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          className={`h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        {/* Black bg shows while video loads, fades out when ready */}
        <div className={`absolute inset-0 bg-black transition-opacity duration-700 ${ready ? 'opacity-0 pointer-events-none' : 'opacity-100'}`} />
        {/* Subtle overlay for legibility */}
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Bottom gradient to anchor bottom text block */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>

      {/* Grid/Layout Layer */}
      <div className="relative z-20 flex h-full flex-col px-4 sm:px-8 lg:px-12">
        {/* Main Headline Container */}
        <div className="flex flex-grow items-center">
          <div className="max-w-[1280px] w-full mx-auto">
            <h1 className="hero-heading font-serif text-white max-w-5xl">
              <span className="block">Where Design</span>
              <span className="block">Competes To Be Built</span>
            </h1>
          </div>
        </div>

        {/* Bottom Right Information Block */}
        <div className="absolute bottom-[60px] right-4 sm:right-12 lg:right-24 w-full max-w-[270px]">
          <div className="border-t border-white/60 pt-3 flex flex-col space-y-[60px] sm:space-y-[80px]">
            {/* Tagline */}
            <div>
              <p className="font-sans text-[11px] leading-tight tracking-[0.25em] text-white m-0 uppercase font-semibold drop-shadow-[0_0_10px_rgba(255,255,255,0.6)]">
                From Competition <br />
                To Commission
              </p>
            </div>

            {/* Description Paragraph */}
            <div>
              <p className="font-sans text-[12px] leading-[1.7] tracking-[0.01em] text-white/75 m-0 font-light drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                ARCHION connects visionary architects with landmark projects through AI-powered competitions.
                The platform where great design gets built.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Dither Overlay as per High Level Design System */}
      <div className="absolute inset-0 z-10 pointer-events-none opacity-20 overflow-hidden">
        <div className="h-full w-full bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4px_4px]"></div>
      </div>
    </section>
  );
};

export default HeroSection;