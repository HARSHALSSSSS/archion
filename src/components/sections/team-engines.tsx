import React from 'react';
import Image from 'next/image';

const TeamEngines = () => {
  const founders = [
    {
      name: "James Whitfield",
      role: "Co-Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=750&fit=crop&crop=face&q=85",
      linkedin: "#",
      x: "#"
    },
    {
      name: "Sofia Andersen",
      role: "Co-Founder & CTO",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=750&fit=crop&crop=face&q=85",
      linkedin: "#",
      x: "#"
    },
    {
      name: "Ravi Patel",
      role: "Co-Founder & Head of Architecture",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=750&fit=crop&crop=face&q=85",
      linkedin: "#",
      x: "#"
    }
  ];

  return (
    <section className="bg-[#111111] py-[100px] sm:py-[140px] text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8">

        {/* Heading Section */}
        <div className="flex flex-col items-center text-center mb-[80px] sm:mb-[110px]">
          <p className="font-mono text-[9px] tracking-[0.3em] text-white/40 uppercase mb-6">The Team</p>
          <h2 className="max-w-[740px] font-serif text-[26px] sm:text-[34px] leading-[1.12] tracking-[-0.03em] mb-12" style={{ fontStyle: 'italic', fontWeight: 300 }}>
            We are building the platform that fundamentally reshapes how architecture gets commissioned.
          </h2>
          <div className="w-full max-w-[300px] border-t border-white/20 pt-4 flex justify-center">
            <a
              href="/careers"
              className="flex items-center gap-2 text-[10px] sm:text-[12px] uppercase tracking-[0.05em] font-medium hover:opacity-70 transition-opacity duration-300"
            >
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              JOIN THE TEAM
            </a>
          </div>
        </div>

        {/* Founders Grid — middle card staggered down */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-start">
          {founders.map((founder, index) => (
            <div
              key={index}
              className={`relative group ${index === 1 ? 'md:mt-16' : ''}`}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-[#1e1e1e]">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  width={600}
                  height={750}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                {/* Subtle bottom fade so green card sits cleanly */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24
                  bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Green info card — bottom-left, fixed width */}
              <div className="absolute bottom-0 left-0 w-[175px] bg-[#0AE77A] px-4 pt-4 pb-4 text-[#0d0d0d]">
                <h3 className="text-[15px] font-bold leading-tight tracking-[-0.01em]">
                  {founder.name}
                </h3>
                <p className="text-[10px] font-medium uppercase tracking-[0.06em] opacity-60 mt-[3px] mb-3">
                  {founder.role}
                </p>
                {/* Thin rule */}
                <div className="h-px w-full bg-black/15 mb-3" />
                {/* Social icons */}
                <div className="flex items-center gap-3">
                  <a href={founder.linkedin} className="hover:opacity-50 transition-opacity duration-200">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a href={founder.x} className="hover:opacity-50 transition-opacity duration-200">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TeamEngines;
