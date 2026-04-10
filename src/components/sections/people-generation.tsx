'use client';
import React, { useRef, useEffect } from 'react';

const PeopleGeneration = () => {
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
      id="section-2" 
      className="relative flex min-h-screen flex-col-reverse items-center overflow-hidden bg-[#BABABA] lg:flex-row"
    >
      {/* Left Column: Video and Visualization */}
      <div className="z-0 h-[28rem] sm:h-[36rem] lg:h-[60rem] lg:w-full relative overflow-hidden">
        <video 
          ref={videoRef}
          className="h-full w-full object-cover object-top filter contrast-125 transition-opacity duration-700"
          autoPlay 
          muted 
          loop 
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-label="Running visualization video"
        >
          {/* Original aaru.com source — replace with your Cloudinary URL once uploaded */}
          <source src="https://aaru.com/assets/main/running.webm" type="video/webm" />
          <source src="https://aaru.com/assets/main/running.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay to ensure the background blends with the section bg */}
        <div className="absolute inset-0 bg-[#BABABA]/10 pointer-events-none" />
      </div>

      {/* Right Column: Content */}
      <div className="relative z-10 mt-8 flex w-full items-center bg-[#BABABA] px-8 py-6 sm:px-6 sm:py-8 lg:ml-auto lg:mt-0 lg:px-8 lg:py-0">
        <div className="max-w-[454px]">
          <div className="text-left">
            {/* Horizontal Line and Headline */}
            <div className="mb-[80px] lg:mb-[200px]">
              <div className="w-[100%] border-t-2 border-black mb-2" />
              <h2 className="font-sans text-[30px] leading-[1.1] tracking-[-0.01em] text-[#18181B] font-normal">
                Harness the power of ARCHION to model thousands of attack scenarios at once. Stress-test your defenses with real-world precision.
              </h2>
            </div>

            {/* Subtext */}
            <p className="mb-6 text-[13px] font-sans tracking-tight text-[#18181B] font-normal">
              Use ARCHION to fortify your digital infrastructure.
            </p>

            {/* Contact Link */}
            <div>
              <a 
                className="flex w-fit items-center gap-x-2 pb-1 transition-all duration-300 hover:opacity-70 group" 
                href="/contact"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-black transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  <path
                    d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[10px] sm:text-[11px] font-sans font-medium uppercase tracking-[0.05em] text-[#18181B]">
                  Contact Us
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PeopleGeneration;