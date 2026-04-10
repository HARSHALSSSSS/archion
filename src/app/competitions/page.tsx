'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ─── Types ─── */
interface Competition {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  status: string;
  visibility: string;
  source: string;
  prizeTotal: number | null;
  prizeCurrency: string;
  entryFee: number;
  submissionDeadline: string;
  location: string | null;
  discipline: string;
  featured: boolean;
  tags: string | null;
  thumbnailUrl: string | null;
  organizerName: string | null;
}

/* ─── Filter config ─── */
const TYPES = [
  { value: 'all', label: 'All Types' },
  { value: 'ideas', label: 'Ideas' },
  { value: 'realization', label: 'Realization' },
  { value: 'student', label: 'Student' },
  { value: 'invited', label: 'Invited' },
];

const SORT_OPTIONS = [
  { value: 'deadline', label: 'Deadline' },
  { value: 'prize', label: 'Prize Amount' },
  { value: 'newest', label: 'Newest First' },
];

/* ─── Helpers ─── */
function formatCurrency(amount: number | null, currency: string) {
  if (!amount) return 'TBD';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

function daysUntil(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return 'Closed';
  if (days === 0) return 'Today';
  if (days === 1) return '1 day left';
  return `${days} days left`;
}

function daysUntilRaw(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function deadlineColor(dateStr: string) {
  const days = daysUntilRaw(dateStr);
  if (days < 0) return 'text-white/30';
  if (days <= 7) return 'text-red-400';
  if (days <= 30) return 'text-amber-400';
  return 'text-white/50';
}

function typeColor(type: string) {
  switch (type) {
    case 'realization': return 'border-[#EBFA13]/40 text-[#EBFA13]';
    case 'ideas': return 'border-[#22d3ee]/40 text-[#22d3ee]';
    case 'student': return 'border-[#a78bfa]/40 text-[#a78bfa]';
    case 'invited': return 'border-white/30 text-white/60';
    default: return 'border-white/20 text-white/40';
  }
}

/* ═══════════════════════════════════════════════════
   SHIMMER SKELETON
═══════════════════════════════════════════════════ */
const ShimmerBlock = ({ className }: { className?: string }) => (
  <div className={`relative overflow-hidden bg-white/[0.04] ${className || ''}`}>
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 40%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 60%, transparent 100%)',
        animation: 'shimmer 2s ease-in-out infinite',
      }}
    />
  </div>
);

/* ═══════════════════════════════════════════════════
   COMPETITION CARD
═══════════════════════════════════════════════════ */
const CompetitionCard = ({ comp, blurred = false, featured = false }: { comp: Competition; blurred?: boolean; featured?: boolean }) => (
  <a
    href={blurred ? '#' : `/competitions/${comp.slug}`}
    className={`group relative flex flex-col overflow-hidden transition-all duration-500 ease-out ${
      featured ? 'rounded-2xl' : 'rounded-2xl'
    } border border-white/[0.06] bg-[#0e0e0e] ${
      blurred
        ? 'pointer-events-none'
        : 'hover:border-white/[0.14] hover:shadow-[0_8px_40px_-12px_rgba(235,250,19,0.06)] hover:scale-[1.01]'
    }`}
    style={{ willChange: 'transform' }}
  >
    {/* Thumbnail */}
    <div className={`relative w-full overflow-hidden bg-[#080808] ${featured ? 'aspect-[3/2]' : 'aspect-[3/2]'}`}>
      {comp.thumbnailUrl ? (
        <img
          src={comp.thumbnailUrl}
          alt={comp.title}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${blurred ? 'blur-md' : ''}`}
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="font-mono text-[9px] text-white/10 uppercase tracking-[0.2em]">No Image</span>
        </div>
      )}

      {/* Bottom gradient overlay on thumbnail */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0e0e0e] via-[#0e0e0e]/60 to-transparent pointer-events-none" />

      {/* Type badge — glassmorphism */}
      <div className="absolute top-3 left-3">
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] backdrop-blur-md bg-black/30 ${typeColor(comp.type)}`}>
          {comp.type}
        </span>
      </div>

      {/* Source badge */}
      {comp.source !== 'archion' && (
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center rounded-full bg-black/40 backdrop-blur-md border border-white/[0.06] px-2 py-0.5 text-[8px] font-mono text-white/35 uppercase tracking-[0.1em]">
            {comp.source.replace('_', ' ')}
          </span>
        </div>
      )}

      {/* Featured indicator */}
      {comp.featured && (
        <div className="absolute bottom-3 left-3 z-[2]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EBFA13] px-2.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-black shadow-[0_0_16px_rgba(235,250,19,0.3)]">
            Featured
          </span>
        </div>
      )}
    </div>

    {/* Content */}
    <div className={`flex flex-col flex-1 p-5 ${blurred ? 'blur-sm' : ''}`}>
      {/* Organizer */}
      {comp.organizerName && (
        <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em] mb-2">
          {comp.organizerName}
        </span>
      )}

      {/* Title */}
      <h3 className="text-[15px] font-semibold text-white leading-[1.35] tracking-[-0.01em] mb-3 line-clamp-2 group-hover:text-white/95 transition-colors duration-300">
        {comp.title}
      </h3>

      {/* Description */}
      <p className="text-[12px] text-white/30 leading-[1.65] font-light line-clamp-2 mb-4">
        {comp.description}
      </p>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Meta row */}
      <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
        {/* Prize */}
        <div className="flex flex-col gap-0.5">
          <span className="text-[9px] font-mono text-white/20 uppercase tracking-[0.3em]">Prize</span>
          <span className="text-[13px] font-medium text-[#EBFA13] tracking-[-0.01em] flex items-center gap-1.5">
            {/* Diamond icon */}
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" className="text-[#EBFA13]/60 shrink-0">
              <path d="M8 1L14 6L8 15L2 6L8 1Z" fill="currentColor" />
            </svg>
            {formatCurrency(comp.prizeTotal, comp.prizeCurrency)}
          </span>
        </div>

        {/* Deadline */}
        <div className="flex flex-col gap-0.5 items-end">
          <span className="text-[9px] font-mono text-white/20 uppercase tracking-[0.3em]">Deadline</span>
          <span className={`text-[12px] font-medium tracking-[-0.01em] ${deadlineColor(comp.submissionDeadline)}`}>
            {daysUntil(comp.submissionDeadline)}
          </span>
        </div>
      </div>

      {/* Location */}
      {comp.location && (
        <div className="mt-3 flex items-center gap-1.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/20">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span className="text-[11px] text-white/25 font-light">{comp.location}</span>
        </div>
      )}
    </div>

    {/* Entry fee indicator */}
    {comp.entryFee > 0 && (
      <div className="absolute top-0 right-0 w-0 h-0 border-t-[32px] border-t-white/[0.04] border-l-[32px] border-l-transparent" />
    )}

    {/* Hover arrow — slides in from right */}
    {!blurred && (
      <div className="absolute bottom-5 right-5 translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-400 ease-out">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#EBFA13]/70">
          <path d="M3 8H13M10 4.5L13.5 8L10 11.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    )}
  </a>
);

/* ═══════════════════════════════════════════════════
   BLUR OVERLAY FOR INVITED
═══════════════════════════════════════════════════ */
const InvitedOverlay = () => (
  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl overflow-hidden">
    {/* Refined glass background */}
    <div className="absolute inset-0 bg-black/50 backdrop-blur-md" />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60" />
    <div className="absolute inset-0 border border-white/[0.06] rounded-2xl" />

    <div className="relative z-10 flex flex-col items-center gap-5 max-w-[300px] text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>
      <p className="text-[13px] text-white/50 font-light leading-[1.65]">
        Invitation-only competitions are visible to verified architects.
      </p>
      <a
        href="/auth/signup"
        className="inline-flex items-center gap-2 bg-[#EBFA13] hover:bg-white text-black text-[10px] tracking-[0.16em] uppercase font-semibold px-6 py-2.5 rounded-full transition-all duration-300 shadow-[0_0_24px_rgba(235,250,19,0.2)]"
      >
        Request Access
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════ */
export default function CompetitionsPage() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeType, setActiveType] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/api/competitions')
      .then(res => res.json())
      .then(data => {
        setCompetitions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Separate public and invited
  const publicComps = competitions.filter(c => c.visibility === 'public');
  const invitedComps = competitions.filter(c => c.visibility === 'invited');

  // Filter
  let filtered = publicComps;
  if (activeType !== 'all') {
    filtered = filtered.filter(c => c.type === activeType);
  }
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      (c.location && c.location.toLowerCase().includes(q)) ||
      (c.tags && c.tags.toLowerCase().includes(q))
    );
  }

  // Sort
  filtered.sort((a, b) => {
    if (sortBy === 'deadline') return new Date(a.submissionDeadline).getTime() - new Date(b.submissionDeadline).getTime();
    if (sortBy === 'prize') return (b.prizeTotal || 0) - (a.prizeTotal || 0);
    return new Date(b.submissionDeadline).getTime() - new Date(a.submissionDeadline).getTime();
  });

  const featuredComps = filtered.filter(c => c.featured);
  const regularComps = filtered.filter(c => !c.featured);

  const totalPrizePool = competitions.reduce((sum, c) => sum + (c.prizeTotal || 0), 0);

  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      {/* Shimmer keyframe injection */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>

      <Navbar />

      {/* ── HERO ── */}
      <section className="relative w-full bg-black pt-40 sm:pt-48 pb-16 sm:pb-20 px-5 sm:px-10 lg:px-14 overflow-hidden">
        {/* Background accent element — horizontal line with lime glow */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 pointer-events-none">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#EBFA13]/[0.07] to-transparent" />
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#EBFA13]/[0.04] to-transparent mt-px blur-sm" />
        </div>

        {/* Faint grid pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.015]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        <div className="relative max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="flex flex-col gap-6">
              <p className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                Competition Directory
              </p>
              <h1
                className="font-serif text-white leading-[0.98] tracking-[-0.04em] font-light"
                style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.2rem)', fontStyle: 'italic' }}
              >
                Every Architecture Competition.<br />
                One Platform.
              </h1>

              {/* Thin divider */}
              <div className="w-16 h-px bg-gradient-to-r from-[#EBFA13]/40 to-transparent" />

              <p className="text-white/40 text-[14px] leading-[1.75] font-light max-w-[480px]">
                Browse open competitions worldwide — from conceptual ideas prizes to fully-commissioned realization projects.
                Aggregated from Buildner, Malcolm Reading, RIBA, and more.
              </p>
            </div>

            {/* Live stats — card style */}
            <div className="flex gap-4 lg:gap-5 shrink-0">
              <div className="flex flex-col gap-2 bg-white/[0.02] rounded-xl border border-white/[0.04] px-6 py-4">
                <span className="font-mono text-[28px] sm:text-[34px] font-light text-[#EBFA13] tracking-tight leading-none">
                  {competitions.length}
                </span>
                <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
                  Open
                </span>
              </div>
              <div className="flex flex-col gap-2 bg-white/[0.02] rounded-xl border border-white/[0.04] px-6 py-4">
                <span className="font-mono text-[28px] sm:text-[34px] font-light text-white tracking-tight leading-none">
                  {formatCurrency(totalPrizePool, 'USD')}
                </span>
                <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
                  Prize Pool
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FILTERS ── */}
      <section className="relative w-full bg-black border-b border-white/[0.06] sticky top-0 z-40 backdrop-blur-xl bg-black/80">
        {/* Top border gradient — lime to transparent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#EBFA13]/30 via-[#EBFA13]/10 to-transparent" />

        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0 sm:justify-between">
          <div className="flex items-center gap-4">
            {/* Results count */}
            <span className="hidden sm:inline-block font-mono text-[9px] text-white/20 uppercase tracking-[0.3em] shrink-0">
              Showing {filtered.length} competition{filtered.length !== 1 ? 's' : ''}
            </span>

            <div className="hidden sm:block w-px h-4 bg-white/[0.06]" />

            {/* Type filters */}
            <div className="flex items-center gap-2 overflow-x-auto">
              {TYPES.map(t => (
                <button
                  key={t.value}
                  onClick={() => setActiveType(t.value)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-200 border ${
                    activeType === t.value
                      ? 'bg-[#EBFA13] text-black border-[#EBFA13] shadow-[0_0_12px_rgba(235,250,19,0.25)]'
                      : 'bg-transparent text-white/40 border-white/[0.08] hover:border-white/[0.2] hover:text-white/70'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-[240px]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Search competitions..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-white/[0.02] border border-white/[0.06] rounded-lg pl-9 pr-3 py-2 text-[12px] text-white placeholder:text-white/20 focus:outline-none focus:border-[#EBFA13]/30 focus:shadow-[0_0_0_1px_rgba(235,250,19,0.1)] transition-all duration-200"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-white/[0.02] border border-white/[0.06] rounded-lg px-3 py-2 text-[11px] text-white/50 focus:outline-none focus:border-[#EBFA13]/30 transition-all duration-200 appearance-none cursor-pointer"
            >
              {SORT_OPTIONS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <main className="flex-1 w-full bg-[#070707]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-12 sm:py-16">

          {/* Loading state — shimmer skeletons */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-white/[0.04] bg-[#0e0e0e] overflow-hidden">
                  <ShimmerBlock className="w-full aspect-[3/2] rounded-none" />
                  <div className="p-5 space-y-3">
                    <ShimmerBlock className="h-3 rounded w-1/3" />
                    <ShimmerBlock className="h-4 rounded w-full" />
                    <ShimmerBlock className="h-3 rounded w-2/3" />
                    <div className="pt-4 border-t border-white/[0.04] flex justify-between">
                      <ShimmerBlock className="h-4 rounded w-20" />
                      <ShimmerBlock className="h-4 rounded w-16" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Featured competitions */}
          {!loading && featuredComps.length > 0 && (
            <>
              {/* Lime accent line above featured */}
              <div className="w-full h-px bg-gradient-to-r from-[#EBFA13]/30 via-[#EBFA13]/10 to-transparent mb-8" />

              <div className="flex items-center gap-2 mb-8">
                <span className="h-[6px] w-[6px] rounded-full bg-[#EBFA13] shadow-[0_0_8px_rgba(235,250,19,0.4)]" />
                <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                  Featured Competitions
                </span>
                <div className="flex-1 h-px bg-white/[0.04] ml-3" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-20">
                {featuredComps.map(c => (
                  <CompetitionCard key={c.id} comp={c} featured />
                ))}
              </div>
            </>
          )}

          {/* All competitions */}
          {!loading && regularComps.length > 0 && (
            <>
              <div className="flex items-center gap-2 mb-8">
                <span className="h-[6px] w-[6px] rounded-full bg-white/30" />
                <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                  All Open Competitions
                </span>
                <span className="font-mono text-[10px] text-white/15 ml-2">({regularComps.length})</span>
                <div className="flex-1 h-px bg-white/[0.04] ml-3" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {regularComps.map(c => (
                  <CompetitionCard key={c.id} comp={c} />
                ))}
              </div>
            </>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-28 text-center">
              {/* Archion shield icon */}
              <div className="h-20 w-20 rounded-full border border-white/[0.06] bg-white/[0.02] flex items-center justify-center mb-8">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-white/15">
                  <path d="M16 2L28 8V16C28 23.2 22.8 29.2 16 31C9.2 29.2 4 23.2 4 16V8L16 2Z" stroke="currentColor" strokeWidth="1" />
                  <path d="M16 8L20 12L16 22L12 12L16 8Z" fill="currentColor" opacity="0.4" />
                </svg>
              </div>
              <p className="font-serif italic font-light text-white/50 text-[18px] tracking-[-0.04em] mb-2">No competitions found</p>
              <p className="text-white/20 text-[12px] font-light">Try adjusting your filters or search query</p>
            </div>
          )}

          {/* ── INVITED / BLURRED SECTION ── */}
          {!loading && invitedComps.length > 0 && (
            <>
              <div className="mt-24 mb-10">
                {/* Full-width gradient separator */}
                <div className="w-full h-px bg-gradient-to-r from-white/[0.15] via-white/[0.08] to-transparent mb-10" />

                <div className="flex items-center gap-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/25">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                    Invitation Only
                  </span>
                  <div className="flex-1 h-px bg-white/[0.04] ml-3" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {invitedComps.map(c => (
                  <div key={c.id} className="relative">
                    <CompetitionCard comp={c} blurred />
                    <InvitedOverlay />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {/* ── BOTTOM CTA ── */}
      <section className="relative w-full bg-black border-t border-white/[0.06] px-5 sm:px-10 lg:px-14 py-20 sm:py-24 overflow-hidden">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#EBFA13]/[0.02] blur-[120px]" />
        </div>
        {/* Faint grid pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.01]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="relative max-w-[1280px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-10">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
              For Clients
            </p>
            <h4
              className="font-serif italic font-light text-white leading-[1.08] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
            >
              Want to run your own competition?
            </h4>
            <p className="text-white/40 text-[13px] font-light max-w-[420px] leading-[1.7]">
              Launch an architecture competition in days, not months. AI-assisted briefs, automated management, and global reach.
            </p>
          </div>
          <a
            href="/contact"
            className="shrink-0 inline-flex items-center gap-3 bg-[#EBFA13] hover:bg-white text-black text-[11px] tracking-[0.18em] uppercase font-semibold px-10 py-4.5 rounded-full transition-all duration-300 shadow-[0_0_32px_rgba(235,250,19,0.15)] hover:shadow-[0_0_32px_rgba(255,255,255,0.1)]"
          >
            Launch a Competition
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
