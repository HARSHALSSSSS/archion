'use client';

import { useState, useEffect, useMemo } from 'react';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface ArchitectProfile {
  userId: string;
  firmName: string | null;
  city: string | null;
  country: string | null;
  specializations: string | null;
  qualityScore: number;
  totalSubmissions: number;
  totalWins: number;
  bio: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
    subscriptionTier: string;
  };
}

/* ═══════════════════════════════════════════════════
   SVG ICONS (inline, no lucide-react)
   ═══════════════════════════════════════════════════ */

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/45">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
  </svg>
);

const LocationIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50 shrink-0">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const TrophyIcon = () => (
  <svg width="11" height="11" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 3h8v5a4 4 0 01-8 0V3z" stroke="currentColor" strokeWidth="1.1" />
    <path d="M7 12v2h4v-2M6 16h6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
    <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ═══════════════════════════════════════════════════
   SPECIALIZATION CONFIG
   ═══════════════════════════════════════════════════ */

const SPECIALIZATIONS = [
  'All',
  'Residential',
  'Commercial',
  'Cultural',
  'Healthcare',
  'Educational',
  'Sustainable Design',
  'Urban Design',
  'Interior Design',
  'Landscape',
  'Adaptive Reuse',
];

/* ═══════════════════════════════════════════════════
   SKELETON
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

function CardSkeleton() {
  return (
    <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-6 space-y-4 animate-pulse">
      <div className="flex items-center gap-3">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-3/4" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function ArchitectDirectoryPage() {
  const [architects, setArchitects] = useState<ArchitectProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSpec, setActiveSpec] = useState('All');

  useEffect(() => {
    fetch('/api/architects')
      .then(res => res.json())
      .then(data => {
        setArchitects(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* Filter logic */
  const filtered = useMemo(() => {
    let result = architects;

    if (activeSpec !== 'All') {
      result = result.filter(a =>
        a.specializations && a.specializations.toLowerCase().includes(activeSpec.toLowerCase())
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.user.name.toLowerCase().includes(q) ||
        (a.firmName && a.firmName.toLowerCase().includes(q)) ||
        (a.city && a.city.toLowerCase().includes(q)) ||
        (a.country && a.country.toLowerCase().includes(q)) ||
        (a.specializations && a.specializations.toLowerCase().includes(q))
      );
    }

    return result;
  }, [architects, activeSpec, searchQuery]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black">

        {/* ═══════════════════════════════════════════
            HERO
            ═══════════════════════════════════════════ */}
        <section className="pt-36 sm:pt-44 pb-10 sm:pb-14 px-4">
          <div className="max-w-[1200px] mx-auto">
            <p className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase mb-3">
              Discover Talent
            </p>
            <h1 className="text-[32px] sm:text-[44px] font-semibold text-white tracking-[-0.03em] leading-[1.1] mb-4">
              Architect Directory
            </h1>
            <p className="text-[15px] text-white/55 font-light max-w-[520px]">
              Explore top architectural talent from around the world. Filter by specialization, search by name or location.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SEARCH + FILTERS
            ═══════════════════════════════════════════ */}
        <section className="pb-6 px-4">
          <div className="max-w-[1200px] mx-auto space-y-4">

            {/* Search bar */}
            <div className="relative max-w-[440px]">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                <SearchIcon />
              </div>
              <input
                type="text"
                placeholder="Search by name, firm, location, or specialty..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-[#111111] border border-white/[0.12] rounded-lg pl-10 pr-4 py-3 text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:border-white/[0.2] transition-colors"
              />
            </div>

            {/* Specialization pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
              {SPECIALIZATIONS.map(spec => (
                <button
                  key={spec}
                  onClick={() => setActiveSpec(spec)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-200 border ${
                    activeSpec === spec
                      ? 'bg-[#FFFFFF] text-black border-[#FFFFFF]'
                      : 'bg-transparent text-white/60 border-white/[0.12] hover:border-white/[0.2] hover:text-white/85'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            RESULTS
            ═══════════════════════════════════════════ */}
        <section className="pb-20 sm:pb-28 px-4">
          <div className="max-w-[1200px] mx-auto">

            {/* Results count */}
            {!loading && (
              <div className="flex items-center gap-2 mb-6">
                <span className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase">
                  {filtered.length} Architect{filtered.length !== 1 ? 's' : ''} Found
                </span>
                <div className="flex-1 h-px bg-white/[0.06]" />
              </div>
            )}

            {/* Loading */}
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))}
              </div>
            )}

            {/* Architect grid */}
            {!loading && filtered.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map(architect => {
                  const specs = architect.specializations
                    ? architect.specializations.split(',').map(s => s.trim()).filter(Boolean)
                    : [];
                  const initial = architect.user.name ? architect.user.name.charAt(0).toUpperCase() : '?';
                  const locationStr = [architect.city, architect.country].filter(Boolean).join(', ');
                  const winRate = architect.totalSubmissions > 0
                    ? Math.round((architect.totalWins / architect.totalSubmissions) * 100)
                    : 0;

                  return (
                    <div
                      key={architect.userId}
                      className="group bg-[#111111] border border-white/[0.10] rounded-xl p-6 hover:border-white/[0.14] transition-all duration-200"
                    >
                      {/* Avatar + Name */}
                      <div className="flex items-center gap-3.5 mb-4">
                        {architect.user.avatarUrl ? (
                          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/[0.12]">
                            <img
                              src={architect.user.avatarUrl}
                              alt={architect.user.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.06]">
                            <span className="text-[16px] font-semibold text-white/60">{initial}</span>
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="text-[14px] font-semibold text-white truncate">
                            {architect.user.name}
                          </h3>
                          {architect.firmName && (
                            <p className="text-[11px] text-white/55 truncate">{architect.firmName}</p>
                          )}
                          {locationStr && (
                            <div className="flex items-center gap-1 mt-0.5">
                              <LocationIcon />
                              <span className="text-[10px] text-white/45 truncate">{locationStr}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Bio excerpt */}
                      {architect.bio && (
                        <p className="text-[11px] leading-[1.6] text-white/50 font-light mb-4 line-clamp-2">
                          {architect.bio}
                        </p>
                      )}

                      {/* Quality score bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/45">
                            Quality Score
                          </span>
                          <span className="font-mono text-[10px] text-white/70">
                            {architect.qualityScore}/100
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${architect.qualityScore}%`,
                              background: architect.qualityScore >= 70 ? '#FFFFFF' : architect.qualityScore >= 40 ? '#f59e0b' : '#ef4444',
                              opacity: 0.8,
                            }}
                          />
                        </div>
                      </div>

                      {/* Stats row */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-1.5 text-white/50">
                          <TrophyIcon />
                          <span className="text-[10px] font-mono">{architect.totalWins} win{architect.totalWins !== 1 ? 's' : ''}</span>
                        </div>
                        <span className="text-[10px] text-white/40 font-mono">
                          {architect.totalSubmissions} submission{architect.totalSubmissions !== 1 ? 's' : ''}
                        </span>
                        {winRate > 0 && (
                          <span className="text-[10px] text-[#FFFFFF]/60 font-mono">
                            {winRate}% win rate
                          </span>
                        )}
                      </div>

                      {/* Specialization pills */}
                      {specs.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {specs.slice(0, 4).map((spec, i) => (
                            <span
                              key={`${spec}-${i}`}
                              className="rounded-full border border-white/[0.10] bg-white/[0.03] px-2.5 py-0.5 text-[9px] text-white/60"
                            >
                              {spec}
                            </span>
                          ))}
                          {specs.length > 4 && (
                            <span className="rounded-full px-2 py-0.5 text-[9px] text-white/40">
                              +{specs.length - 4}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center gap-2 pt-4 border-t border-white/[0.10]">
                        <a
                          href={`/architects/${architect.user.id}`}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white/80 hover:text-white/90 text-[11px] font-medium py-2 transition-all duration-200"
                        >
                          View Profile
                          <ArrowRightIcon />
                        </a>
                        <a
                          href="/auth/signin"
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#E5E5E5] text-black text-[11px] font-semibold py-2 transition-all duration-200"
                        >
                          Invite
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Empty state */}
            {!loading && filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="h-16 w-16 rounded-full border border-white/[0.12] flex items-center justify-center mb-6">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/30">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                  </svg>
                </div>
                <p className="text-white/70 text-[15px] font-medium mb-1">No architects found</p>
                <p className="text-white/45 text-[12px] font-light">Try adjusting your search or specialty filters</p>
              </div>
            )}
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
