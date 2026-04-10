'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';
import Link from 'next/link';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface Competition {
  id: string;
  slug: string;
  title: string;
  type: string;
  status: string;
  prizeTotal: number | null;
  prizeCurrency: string;
  submissionDeadline: string;
  submissionCount: number;
  createdAt: string;
  description: string;
  location: string | null;
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

const SearchIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/25">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
  </svg>
);

const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ClockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/30 shrink-0">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);

const UsersIcon = () => (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="5" cy="4.5" r="2" stroke="currentColor" strokeWidth="1.1"/>
    <path d="M1 11c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
    <circle cx="10.5" cy="5" r="1.5" stroke="currentColor" strokeWidth="0.9"/>
    <path d="M11 8c1.3 0 2.5 1 2.5 2.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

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
    case 'realization': return 'bg-[#EBFA13]/15 text-[#EBFA13] border-[#EBFA13]/30';
    case 'ideas': return 'bg-[#22d3ee]/15 text-[#22d3ee] border-[#22d3ee]/30';
    case 'student': return 'bg-[#a78bfa]/15 text-[#a78bfa] border-[#a78bfa]/30';
    case 'invited': return 'bg-amber-400/15 text-amber-400 border-amber-400/30';
    default: return 'bg-white/10 text-white/50 border-white/20';
  }
}

const statusStyles: Record<string, string> = {
  draft: 'bg-white/10 text-white/40',
  open: 'bg-[#EBFA13]/20 text-[#EBFA13]',
  judging: 'bg-amber-500/20 text-amber-400',
  closed: 'bg-white/10 text-white/30',
  completed: 'bg-blue-500/20 text-blue-400',
};

function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status] ?? statusStyles.draft;
  const label = status.replace(/_/g, ' ');
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${style}`}>
      {label}
    </span>
  );
}

/* ═══════════════════════════════════════════════════
   FILTER CONFIG
   ═══════════════════════════════════════════════════ */

const FILTER_TABS = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Draft' },
  { value: 'open', label: 'Open' },
  { value: 'judging', label: 'Judging' },
  { value: 'completed', label: 'Completed' },
];

/* ═══════════════════════════════════════════════════
   SKELETON
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

function CardSkeleton() {
  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-3 animate-pulse">
      <div className="flex gap-2">
        <Skeleton className="h-4 w-16 rounded-full" />
        <Skeleton className="h-4 w-16 rounded-full" />
      </div>
      <Skeleton className="h-5 w-3/4" />
      <div className="flex gap-4">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-20" />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function ClientCompetitionsPage() {
  const { user } = useAuth();
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!user) return;
    fetch(`/api/client?userId=${user.id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load competitions');
        return res.json();
      })
      .then(data => {
        setCompetitions(Array.isArray(data.competitions) ? data.competitions : []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  /* Filter logic */
  let filtered = competitions;
  if (activeFilter !== 'all') {
    filtered = filtered.filter(c => c.status === activeFilter);
  }
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q)) ||
      (c.location && c.location.toLowerCase().includes(q))
    );
  }

  /* Count per filter */
  const countForFilter = (status: string) => {
    if (status === 'all') return competitions.length;
    return competitions.filter(c => c.status === status).length;
  };

  if (error) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="text-[#EBFA13] text-sm hover:underline">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 sm:p-8 lg:p-10">
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase mb-2">
              Competition Management
            </p>
            <h1 className="text-[22px] sm:text-[26px] font-semibold text-white tracking-[-0.02em]">
              My Competitions
            </h1>
          </div>
          <Link
            href="/client/competitions/new"
            className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-5 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-[#d9e812] shrink-0"
          >
            <PlusIcon />
            Create Competition
          </Link>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
          {/* Status filter pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {FILTER_TABS.map(t => (
              <button
                key={t.value}
                onClick={() => setActiveFilter(t.value)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-200 border ${
                  activeFilter === t.value
                    ? 'bg-[#EBFA13] text-black border-[#EBFA13]'
                    : 'bg-transparent text-white/40 border-white/[0.08] hover:border-white/[0.2] hover:text-white/70'
                }`}
              >
                {t.label}
                <span className="ml-1.5 text-[9px] opacity-60">
                  {countForFilter(t.value)}
                </span>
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
              className="w-full bg-[#141414] border border-white/[0.08] rounded-lg pl-9 pr-3 py-2 text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:border-white/[0.2] transition-colors"
            />
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <div className="flex items-center gap-2 mb-6">
            <span className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase">
              {filtered.length} Competition{filtered.length !== 1 ? 's' : ''}
            </span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Competition list */}
        {!loading && filtered.length > 0 && (
          <div className="space-y-3">
            {filtered.map(comp => (
              <div
                key={comp.id}
                className="group bg-[#111111] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.14] transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Left content */}
                  <div className="flex-1 min-w-0 space-y-2.5">
                    {/* Badges */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${typeColor(comp.type)}`}>
                        {comp.type}
                      </span>
                      <StatusBadge status={comp.status} />
                    </div>

                    {/* Title */}
                    <h3 className="text-[15px] font-semibold text-white leading-snug tracking-[-0.01em]">
                      {comp.title}
                    </h3>

                    {/* Meta row */}
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="flex items-center gap-1.5 text-white/30">
                        <UsersIcon />
                        <span className="text-[11px]">{comp.submissionCount} submission{comp.submissionCount !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/30">
                        <ClockIcon />
                        <span className="text-[11px]">{daysUntil(comp.submissionDeadline)}</span>
                      </div>
                      {comp.prizeTotal && (
                        <span className="text-[11px] font-medium text-[#EBFA13]/80 font-mono">
                          {formatCurrency(comp.prizeTotal, comp.prizeCurrency)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0 sm:pt-1">
                    <Link
                      href={`/competitions/${comp.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] text-white/60 hover:text-white/90 text-[11px] font-medium px-3.5 py-2 transition-all duration-200"
                    >
                      View
                    </Link>
                    {comp.status === 'draft' && (
                      <Link
                        href={`/client/competitions/new?edit=${comp.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBFA13] hover:bg-[#d9e812] text-black text-[11px] font-semibold px-3.5 py-2 transition-all duration-200"
                      >
                        Edit Draft
                        <ArrowRightIcon />
                      </Link>
                    )}
                    {comp.status === 'open' && (
                      <Link
                        href={`/competitions/${comp.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBFA13] hover:bg-[#d9e812] text-black text-[11px] font-semibold px-3.5 py-2 transition-all duration-200"
                      >
                        Manage
                        <ArrowRightIcon />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-14 w-14 rounded-full border border-white/[0.08] flex items-center justify-center mb-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/20">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22" />
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22" />
                <path d="M4 22h16" />
              </svg>
            </div>
            <p className="text-white/50 text-[14px] font-medium mb-1">No competitions found</p>
            <p className="text-white/25 text-[12px] font-light mb-6">
              {activeFilter !== 'all' ? 'Try adjusting your filters' : 'Create your first competition to get started'}
            </p>
            {activeFilter === 'all' && (
              <Link
                href="/client/competitions/new"
                className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-5 py-2.5 text-[12px] font-semibold text-black transition-all hover:bg-[#d9e812]"
              >
                <PlusIcon />
                Create Competition
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
