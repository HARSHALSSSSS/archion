import React from 'react';

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: 'Competition Engine',
    description: 'AI-assisted briefs, submission management, and evaluation — from entry to award',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: 'Smart Matching',
    description: 'Intelligent pairing of architect capabilities with competition briefs and project requirements',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Commission Pipeline',
    description: 'Seamless transition from competition winner to commissioned project with milestone tracking',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
    title: 'Market Intelligence',
    description: 'Real-time analytics on competitions, trends, and architect performance benchmarks',
  },
];

const InfrastructureSection = () => {
  return (
    <section className="relative w-full bg-[#0c0c0c] px-4 sm:px-8 lg:px-12 py-24 sm:py-32">
      {/* Heading */}
      <div className="mx-auto max-w-[800px] text-center mb-16 sm:mb-20">
        <p className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase mb-5">Platform Capabilities</p>
        <h2
          className="font-serif text-white leading-[1.08] tracking-[-0.035em]"
          style={{ fontSize: 'clamp(1.9rem, 4vw, 3.2rem)', fontStyle: 'italic', fontWeight: 300 }}
        >
          End-to-End Platform for Competing, Connecting, and Commissioning
        </h2>
      </div>

      {/* Feature Cards */}
      <div className="mx-auto max-w-[1280px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="group relative flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-[#141414] px-5 py-6 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#1a1a1a]"
          >
            {/* Icon */}
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04] text-white/60">
              {feature.icon}
            </div>

            {/* Title + Arrow */}
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] font-medium text-[#9580FF] tracking-[-0.01em]">
                {feature.title}
              </span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                className="text-[#9580FF] opacity-70 transition-transform duration-300 group-hover:translate-x-0.5"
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

            {/* Description */}
            <p className="text-[13px] leading-[1.55] text-white/40 font-light">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfrastructureSection;
