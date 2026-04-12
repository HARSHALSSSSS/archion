'use client';

import React from 'react';

const NEWS_ITEMS = [
  {
    logo: 'Dezeen',
    logoStyle: 'font-sans font-bold text-[26px] text-white/70 tracking-tight',
    headline: 'Archion raises the bar for architecture competitions with AI-powered matching',
    source: 'DEZEEN',
  },
  {
    logo: 'ArchDaily',
    logoStyle: 'font-sans font-bold text-[24px] text-white/70 tracking-tight',
    headline: 'How Archion is bridging the gap between competition and commission',
    source: 'ARCHDAILY',
  },
  {
    logo: 'Bloomberg',
    logoStyle: 'font-serif font-bold text-[24px] text-white/70 tracking-tight',
    headline: 'The architecture competition market gets its first serious technology platform',
    source: 'BLOOMBERG',
  },
  {
    logo: 'Wallpaper*',
    logoStyle: 'font-serif font-normal text-[26px] text-white/70 italic tracking-wide',
    headline: 'Archion wants to be the Bloomberg Terminal of architecture — and it might succeed',
    source: 'WALLPAPER*',
  },
  {
    logo: 'TechCrunch',
    logoStyle: 'font-sans font-bold text-[22px] text-white/70',
    headline: 'AI meets architecture: Archion launches marketplace for design competitions',
    source: 'TECHCRUNCH',
  },
  {
    logo: 'The Architect\u2019s Newspaper',
    logoStyle: 'font-serif font-bold text-[20px] text-white/70 italic',
    headline: 'Can a startup fix the broken architecture competition pipeline? Archion thinks so.',
    source: 'THE ARCHITECT\u2019S NEWSPAPER',
  },
];

const NewsCard = ({ item }: { item: typeof NEWS_ITEMS[0] }) => (
  <div className="flex-shrink-0 w-[360px] flex flex-col gap-4">
    {/* Separator line above card */}
    <div className="w-full h-[2px] bg-gradient-to-r from-white via-white/50 to-transparent" />

    {/* Logo box */}
    <div className="w-full h-[200px] rounded-lg bg-[#141414] border border-white/[0.10] flex items-center justify-center">
      <span className={item.logoStyle}>{item.logo}</span>
    </div>

    {/* Headline + source */}
    <div className="flex flex-col gap-2 px-1">
      <p className="text-[14px] leading-[1.5] text-white/90 font-light">{item.headline}</p>
      <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/45">{item.source}</span>
    </div>
  </div>
);

const NewsSection = () => {
  return (
    <section className="relative w-full bg-[#0a0a0a] border-t border-white/[0.10] py-20 sm:py-28 overflow-hidden">
      {/* Header */}
      <div className="px-5 sm:px-10 lg:px-14 mb-14">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 max-w-[1280px] mx-auto">
          {/* Left eyebrow */}
          <div className="flex items-center gap-2">
            <span className="h-[6px] w-[6px] rounded-full bg-white/40" />
            <span className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">
              Press Releases
            </span>
          </div>

          {/* Center heading */}
          <h2
            className="font-serif text-white leading-[1.05] tracking-[-0.04em] text-center sm:text-center flex-1"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', fontStyle: 'italic', fontWeight: 300 }}
          >
            Archion in the Press
          </h2>

          <div className="hidden sm:block w-[100px]" />
        </div>
      </div>

      {/* Marquee — infinite left scroll */}
      <div className="relative w-full">
        <div
          className="flex gap-8"
          style={{
            animation: 'news-scroll 35s linear infinite',
            width: 'max-content',
          }}
        >
          {/* Double the items for seamless loop */}
          {[...NEWS_ITEMS, ...NEWS_ITEMS].map((item, i) => (
            <NewsCard key={i} item={item} />
          ))}
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes news-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default NewsSection;
