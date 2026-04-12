'use client';

import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="w-full bg-[#0a0a0a] text-white">

      {/* ═══ NEWSLETTER STRIP ═══ */}
      <div className="border-t border-white/[0.12]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <p className="text-white/70 text-[14px] font-light">
              Be the first to know when new competitions are launched
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-0">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-[260px] bg-transparent border border-white/[0.15] border-r-0 px-4 py-2.5 text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:border-white/40 transition-all"
              />
              <button type="submit" className="border border-white/[0.15] bg-transparent hover:bg-white hover:text-black px-5 py-2.5 text-[13px] text-white font-normal transition-all duration-300">
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ═══ MAIN FOOTER ═══ */}
      <div className="border-t border-white/[0.12]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-14 lg:gap-20">

            {/* Left — CTA */}
            <div>
              <h3 className="text-white text-[22px] sm:text-[26px] font-normal leading-[1.25] tracking-[-0.01em] mb-6">
                Do you have a competition<br />idea of your own?
              </h3>
              <a
                href="/contact"
                className="inline-flex items-center border border-white/30 hover:bg-white hover:text-black px-6 py-3 text-[14px] text-white font-normal transition-all duration-300"
              >
                Launch a competition
              </a>
            </div>

            {/* Right — Link columns */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-10">

              {/* ARCHION FOR */}
              <div>
                <h4 className="text-[11px] text-white/60 uppercase tracking-[0.12em] mb-5 font-normal">Archion For</h4>
                <ul className="space-y-3">
                  {[
                    { label: 'Government agencies', href: '/contact' },
                    { label: 'Non-profit organizations', href: '/contact' },
                    { label: 'Real estate developers', href: '/contact' },
                    { label: 'Educational institutions', href: '/contact' },
                    { label: 'Hospitality industries', href: '/contact' },
                    { label: 'Cultural institutions', href: '/contact' },
                    { label: 'Construction product brands', href: '/contact' },
                  ].map(link => (
                    <li key={link.label}>
                      <a href={link.href} className="text-[14px] text-white/90 hover:text-white underline decoration-white/20 hover:decoration-white/60 underline-offset-[3px] transition-all duration-200 font-light">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* COMPETITIONS */}
              <div>
                <h4 className="text-[11px] text-white/60 uppercase tracking-[0.12em] mb-5 font-normal">Competitions</h4>
                <ul className="space-y-3">
                  {[
                    { label: 'All open competitions', href: '/competitions' },
                    { label: 'Ideas competitions', href: '/competitions' },
                    { label: 'Realization projects', href: '/competitions' },
                    { label: 'Student competitions', href: '/competitions' },
                    { label: 'Invited competitions', href: '/competitions' },
                    { label: 'Competition results', href: '/competitions' },
                    { label: 'Guest jury', href: '/about' },
                  ].map(link => (
                    <li key={link.label}>
                      <a href={link.href} className="text-[14px] text-white/90 hover:text-white underline decoration-white/20 hover:decoration-white/60 underline-offset-[3px] transition-all duration-200 font-light">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* RESOURCES */}
              <div>
                <h4 className="text-[11px] text-white/60 uppercase tracking-[0.12em] mb-5 font-normal">Resources</h4>
                <ul className="space-y-3">
                  {[
                    { label: 'News & Insights', href: '/news' },
                    { label: 'Architect directory', href: '/architects' },
                    { label: 'Pricing', href: '/pricing' },
                    { label: 'Platform guide', href: '/products' },
                  ].map(link => (
                    <li key={link.label}>
                      <a href={link.href} className="text-[14px] text-white/90 hover:text-white underline decoration-white/20 hover:decoration-white/60 underline-offset-[3px] transition-all duration-200 font-light">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <h4 className="text-[11px] text-white/60 uppercase tracking-[0.12em] mt-8 mb-5 font-normal">Get Inspired</h4>
                <ul className="space-y-3">
                  {[
                    { label: 'Design projects archive', href: '/competitions' },
                    { label: 'Video lectures', href: '#' },
                    { label: 'Book store', href: '#' },
                  ].map(link => (
                    <li key={link.label}>
                      <a href={link.href} className="text-[14px] text-white/90 hover:text-white underline decoration-white/20 hover:decoration-white/60 underline-offset-[3px] transition-all duration-200 font-light">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ABOUT */}
              <div>
                <h4 className="text-[11px] text-white/60 uppercase tracking-[0.12em] mb-5 font-normal">About</h4>
                <ul className="space-y-3">
                  {[
                    { label: 'About us', href: '/about' },
                    { label: 'Competition integrity', href: '/about' },
                    { label: 'Contact us', href: '/contact' },
                    { label: 'Privacy policy', href: '/privacy' },
                    { label: 'Terms of service', href: '/terms' },
                  ].map(link => (
                    <li key={link.label}>
                      <a href={link.href} className="text-[14px] text-white/90 hover:text-white underline decoration-white/20 hover:decoration-white/60 underline-offset-[3px] transition-all duration-200 font-light">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ BOTTOM BAR ═══ */}
      <div className="border-t border-white/[0.12]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-6 flex flex-col-reverse sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <svg width="16" height="18" viewBox="0 0 20 22" fill="none">
              <path d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z" stroke="white" strokeOpacity="0.4" strokeWidth="1" strokeLinejoin="round" />
              <path d="M6.5 11l2.8 2.8L14 8" stroke="white" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-[12px] text-white/50 font-light tracking-wide">ARCHION</span>
            <span className="text-[12px] text-white/30 mx-2">|</span>
            <span className="text-[12px] text-white/40 font-light">&copy; 2026</span>
          </div>

          <div className="flex items-center gap-5">
            {[
              { label: 'LinkedIn', href: 'https://linkedin.com/company/archion', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> },
              { label: 'Instagram', href: 'https://instagram.com/archion_hq', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg> },
              { label: 'X', href: 'https://x.com/archion_hq', icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
              { label: 'YouTube', href: 'https://youtube.com/@archion', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
            ].map(social => (
              <a key={social.label} href={social.href} className="text-white/45 hover:text-white/80 transition-colors" aria-label={social.label} target="_blank" rel="noopener">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
