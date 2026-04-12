'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';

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
  { value: 'all', label: 'All' },
  { value: 'ideas', label: 'Ideas' },
  { value: 'realization', label: 'Realization' },
  { value: 'student', label: 'Student' },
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
  return `${days}d left`;
}

function typeColor(type: string) {
  switch (type) {
    case 'realization': return 'bg-[#FFFFFF]/15 text-[#FFFFFF] border-[#FFFFFF]/30';
    case 'ideas': return 'bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/30';
    case 'student': return 'bg-[#a78bfa]/15 text-[#a78bfa] border-[#a78bfa]/30';
    default: return 'bg-white/10 text-white/70 border-white/20';
  }
}

/* ─── Icons (inline SVG) ─── */
const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/45">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
  </svg>
);

const LocationIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50 shrink-0">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ClockIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50 shrink-0">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
    <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrophyIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#FFFFFF]/60 shrink-0">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

/* ─── Skeleton ─── */
const CardSkeleton = () => (
  <div className="rounded-xl border border-white/[0.10] bg-[#111111] overflow-hidden animate-pulse">
    <div className="w-full aspect-[16/9] bg-white/[0.04]" />
    <div className="p-4 space-y-2.5">
      <div className="flex items-center gap-2">
        <div className="h-4 w-14 bg-white/[0.06] rounded-full" />
        <div className="h-3 w-20 bg-white/[0.04] rounded" />
      </div>
      <div className="h-4 bg-white/[0.06] rounded w-full" />
      <div className="h-3 bg-white/[0.04] rounded w-2/3" />
      <div className="flex justify-between pt-3 border-t border-white/[0.12]">
        <div className="h-4 w-16 bg-white/[0.06] rounded" />
        <div className="h-4 w-20 bg-white/[0.04] rounded" />
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   COMPETITION CARD (compact dashboard variant)
═══════════════════════════════════════════════════ */
const CompetitionCard = ({ comp }: { comp: Competition }) => (
  <div className="group relative flex flex-col rounded-xl border border-white/[0.10] bg-[#111111] overflow-hidden transition-all duration-300 hover:border-white/[0.14] hover:bg-[#141414]">
    {/* Thumbnail */}
    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0a0a0a]">
      {comp.thumbnailUrl ? (
        <img
          src={comp.thumbnailUrl}
          alt={comp.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.15em]">No Image</span>
        </div>
      )}
      {/* Type badge */}
      <div className="absolute top-2.5 left-2.5">
        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm bg-black/50 ${typeColor(comp.type)}`}>
          {comp.type}
        </span>
      </div>
      {/* Deadline overlay */}
      <div className="absolute bottom-2.5 right-2.5">
        <span className="inline-flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-sm px-2 py-1 text-[9px] font-mono text-white/85">
          <ClockIcon />
          {daysUntil(comp.submissionDeadline)}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="flex flex-col flex-1 p-4">
      <h3 className="text-[15px] font-semibold text-white leading-[1.3] tracking-[-0.01em] mb-1.5 line-clamp-2">
        {comp.title}
      </h3>

      {/* Meta */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-1">
          <TrophyIcon />
          <span className="text-[11px] font-medium text-[#FFFFFF]/80">
            {formatCurrency(comp.prizeTotal, comp.prizeCurrency)}
          </span>
        </div>
        {comp.location && (
          <div className="flex items-center gap-1">
            <LocationIcon />
            <span className="text-[11px] text-white/55 font-light truncate max-w-[120px]">{comp.location}</span>
          </div>
        )}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-white/[0.10]">
        <a
          href={`/competitions/${comp.slug}`}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white/80 hover:text-white/90 text-[11px] font-medium py-2 transition-all duration-200"
        >
          View Details
        </a>
        <a
          href={`/dashboard/competitions/${comp.id}/submit`}
          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#d4e211] text-black text-[11px] font-semibold py-2 transition-all duration-200"
        >
          Start Submission
          <ArrowRightIcon />
        </a>
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════ */
export default function DashboardCompetitionsPage() {
  const { user } = useAuth();
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeType, setActiveType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetch('/api/competitions')
      .then(res => res.json())
      .then(data => {
        setCompetitions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter
  let filtered = competitions.filter(c => c.visibility === 'public' && c.status === 'open');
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

  // Sort by deadline ascending
  filtered.sort((a, b) => new Date(a.submissionDeadline).getTime() - new Date(b.submissionDeadline).getTime());

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 sm:p-8 lg:p-10">
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase mb-2">
            Competition Directory
          </p>
          <h1 className="text-[22px] sm:text-[26px] font-semibold text-white tracking-[-0.02em] mb-1">
            Competitions
          </h1>
          <p className="text-[13px] text-white/55 font-light">
            Find your next opportunity
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
          {/* Type pills */}
          <div className="flex items-center gap-1.5">
            {TYPES.map(t => (
              <button
                key={t.value}
                onClick={() => setActiveType(t.value)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-200 border ${
                  activeType === t.value
                    ? 'bg-[#FFFFFF] text-black border-[#FFFFFF]'
                    : 'bg-transparent text-white/60 border-white/[0.12] hover:border-white/[0.2] hover:text-white/85'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 w-full sm:max-w-[280px] sm:ml-auto">
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Search competitions..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#141414] border border-white/[0.12] rounded-lg pl-9 pr-3 py-2 text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:border-white/[0.2] transition-colors"
            />
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <div className="flex items-center gap-2 mb-6">
            <span className="font-mono text-[9px] tracking-[0.22em] text-white/45 uppercase">
              {filtered.length} Competition{filtered.length !== 1 ? 's' : ''} Found
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Competition grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(c => (
              <CompetitionCard key={c.id} comp={c} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-14 w-14 rounded-full border border-white/[0.12] flex items-center justify-center mb-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/40">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <p className="text-white/70 text-[14px] font-medium mb-1">No competitions found</p>
            <p className="text-white/45 text-[12px] font-light">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  );
}
