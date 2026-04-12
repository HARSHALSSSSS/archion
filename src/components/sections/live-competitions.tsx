'use client';

import React, { useEffect, useState } from 'react';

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

/* ─── Helpers ─── */
function formatCurrency(amount: number | null, currency: string) {
  if (!amount) return 'TBD';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function daysUntil(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return 'Closed';
  if (days === 0) return 'Today';
  if (days === 1) return '1d left';
  return `${days}d left`;
}

function typeBadgeClasses(type: string) {
  switch (type) {
    case 'realization':
      return 'border-[#84cc16]/40 text-[#84cc16] bg-[#84cc16]/10';
    case 'ideas':
      return 'border-[#22d3ee]/40 text-[#22d3ee] bg-[#22d3ee]/10';
    case 'student':
      return 'border-[#a78bfa]/40 text-[#a78bfa] bg-[#a78bfa]/10';
    case 'invited':
      return 'border-white/30 text-white/80 bg-white/5';
    default:
      return 'border-white/20 text-white/60 bg-white/5';
  }
}

/* ─── Featured Card (horizontal scroll) ─── */
function FeaturedCard({ comp }: { comp: Competition }) {
  return (
    <a
      href={`/competitions/${comp.slug}`}
      className="group relative flex-shrink-0 w-[340px] sm:w-[380px] snap-start flex flex-col rounded-2xl border border-white/[0.12] bg-[#111111] overflow-hidden transition-all duration-300 hover:border-white/[0.16] hover:bg-[#151515]"
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#0a0a0a]">
        {comp.thumbnailUrl ? (
          <img
            src={comp.thumbnailUrl}
            alt={comp.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#111] to-[#0a0a0a]">
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.15em]">
              No Image
            </span>
          </div>
        )}

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${typeBadgeClasses(comp.type)}`}
          >
            {comp.type}
          </span>
        </div>

        {/* Featured tag */}
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFFFF] px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-black">
            Featured
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {comp.organizerName && (
          <span className="font-mono text-[9px] text-white/50 uppercase tracking-[0.15em] mb-2">
            {comp.organizerName}
          </span>
        )}

        <h3 className="text-[14px] font-semibold text-white leading-[1.35] tracking-[-0.01em] mb-3 line-clamp-2">
          {comp.title}
        </h3>

        <div className="flex-1" />

        {/* Meta row */}
        <div className="flex items-center justify-between pt-4 border-t border-white/[0.10]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-mono text-white/45 uppercase tracking-[0.1em]">
              Prize
            </span>
            <span className="text-[13px] font-mono font-medium text-[#FFFFFF] tracking-[-0.01em]">
              {formatCurrency(comp.prizeTotal, comp.prizeCurrency)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 items-end">
            <span className="font-mono text-[10px] text-white/50 uppercase tracking-[0.1em]">
              Deadline
            </span>
            <span className="font-mono text-[10px] text-white/50">
              {daysUntil(comp.submissionDeadline)}
            </span>
          </div>
        </div>

        {/* Location */}
        {comp.location && (
          <div className="mt-3 flex items-center gap-1.5">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white/45"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-[11px] text-white/50 font-light">
              {comp.location}
            </span>
          </div>
        )}
      </div>
    </a>
  );
}

/* ─── Grid Card (3x2 grid) ─── */
function GridCard({ comp }: { comp: Competition }) {
  return (
    <a
      href={`/competitions/${comp.slug}`}
      className="group relative flex flex-col rounded-2xl border border-white/[0.12] bg-[#111111] overflow-hidden transition-all duration-300 hover:border-white/[0.16] hover:bg-[#151515]"
    >
      {/* Thumbnail */}
      <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#0a0a0a]">
        {comp.thumbnailUrl ? (
          <img
            src={comp.thumbnailUrl}
            alt={comp.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#111] to-[#0a0a0a]">
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.15em]">
              No Image
            </span>
          </div>
        )}

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${typeBadgeClasses(comp.type)}`}
          >
            {comp.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {comp.organizerName && (
          <span className="font-mono text-[9px] text-white/50 uppercase tracking-[0.15em] mb-2">
            {comp.organizerName}
          </span>
        )}

        <h3 className="text-[14px] font-semibold text-white leading-[1.35] tracking-[-0.01em] mb-3 line-clamp-2">
          {comp.title}
        </h3>

        <div className="flex-1" />

        {/* Meta row */}
        <div className="flex items-center justify-between pt-4 border-t border-white/[0.10]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-mono text-white/45 uppercase tracking-[0.1em]">
              Prize
            </span>
            <span className="text-[13px] font-mono font-medium text-[#FFFFFF] tracking-[-0.01em]">
              {formatCurrency(comp.prizeTotal, comp.prizeCurrency)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 items-end">
            <span className="font-mono text-[10px] text-white/50 uppercase tracking-[0.1em]">
              Deadline
            </span>
            <span className="font-mono text-[10px] text-white/50">
              {daysUntil(comp.submissionDeadline)}
            </span>
          </div>
        </div>

        {/* Location */}
        {comp.location && (
          <div className="mt-3 flex items-center gap-1.5">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white/45"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-[11px] text-white/50 font-light">
              {comp.location}
            </span>
          </div>
        )}
      </div>
    </a>
  );
}

/* ─── Loading skeleton ─── */
function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-[340px] sm:w-[380px] rounded-2xl border border-white/[0.10] bg-[#111111] overflow-hidden animate-pulse">
      <div className="w-full aspect-[3/2] bg-white/[0.04]" />
      <div className="p-5 space-y-3">
        <div className="h-2 bg-white/[0.06] rounded w-1/4" />
        <div className="h-4 bg-white/[0.06] rounded w-full" />
        <div className="h-3 bg-white/[0.04] rounded w-2/3" />
      </div>
    </div>
  );
}

function GridSkeletonCard() {
  return (
    <div className="rounded-2xl border border-white/[0.10] bg-[#111111] overflow-hidden animate-pulse">
      <div className="w-full aspect-[3/2] bg-white/[0.04]" />
      <div className="p-5 space-y-3">
        <div className="h-2 bg-white/[0.06] rounded w-1/4" />
        <div className="h-4 bg-white/[0.06] rounded w-full" />
        <div className="h-3 bg-white/[0.04] rounded w-2/3" />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   LIVE COMPETITIONS SECTION
═══════════════════════════════════════════════════ */
export default function LiveCompetitions() {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/competitions')
      .then((res) => res.json())
      .then((data: Competition[]) => {
        setCompetitions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const openComps = competitions.filter(
    (c) => c.status === 'open' && c.visibility === 'public'
  );
  const featuredComps = openComps.filter((c) => c.featured);
  const nonFeatured = openComps.filter((c) => !c.featured).slice(0, 6);
  const activeCount = openComps.length;

  return (
    <section className="relative w-full bg-[#080808] px-5 sm:px-10 lg:px-14 py-20 sm:py-28 overflow-hidden">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="max-w-[1280px] mx-auto">
        {/* ── Section header ── */}
        <div className="flex flex-col gap-5 mb-14">
          <span className="font-mono text-[10px] tracking-[0.28em] text-white/50 uppercase">
            Live from the platform
          </span>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="flex flex-col gap-4">
              <h2
                className="font-serif text-white leading-[1.08] tracking-[-0.03em]"
                style={{
                  fontSize: 'clamp(1.75rem, 3.6vw, 3rem)',
                  fontStyle: 'italic',
                }}
              >
                Open Competitions
              </h2>
              <p className="text-white/55 text-[14px] leading-[1.7] font-light max-w-[520px]">
                Explore opportunities worldwide — from ideas prizes to fully
                commissioned projects
              </p>
            </div>

            {/* Active count */}
            {!loading && activeCount > 0 && (
              <div className="flex items-baseline gap-2 shrink-0">
                <span className="font-mono text-[28px] sm:text-[32px] font-light text-[#FFFFFF] tracking-[-0.03em] leading-none">
                  {activeCount}
                </span>
                <span className="font-mono text-[9px] text-white/50 uppercase tracking-[0.12em]">
                  Active Competitions
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Featured: horizontal scroll ── */}
        {(loading || featuredComps.length > 0) && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <span className="h-[6px] w-[6px] rounded-full bg-[#FFFFFF]" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">
                Featured
              </span>
              <div className="flex-1 h-px bg-white/[0.06] ml-3" />
            </div>

            <div
              className="hide-scrollbar flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              <style>{`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
              `}</style>
              {loading ? (
                <>
                  <SkeletonCard />
                  <SkeletonCard />
                  <SkeletonCard />
                </>
              ) : (
                featuredComps.map((c) => (
                  <FeaturedCard key={c.id} comp={c} />
                ))
              )}
            </div>
          </div>
        )}

        {/* ── Open competitions: 3x2 grid ── */}
        {(loading || nonFeatured.length > 0) && (
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-8">
              <span className="h-[6px] w-[6px] rounded-full bg-white/40" />
              <span className="font-mono text-[10px] tracking-[0.22em] text-white/55 uppercase">
                More Open Competitions
              </span>
              <div className="flex-1 h-px bg-white/[0.06] ml-3" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <GridSkeletonCard key={i} />
                  ))
                : nonFeatured.map((c) => <GridCard key={c.id} comp={c} />)}
            </div>
          </div>
        )}

        {/* ── CTA ── */}
        <div className="flex justify-center">
          <a
            href="/competitions"
            className="inline-flex items-center gap-3 bg-[#FFFFFF] hover:bg-white text-black text-[11px] tracking-[0.18em] uppercase font-semibold px-8 py-4 rounded-full transition-all duration-300"
          >
            View All Competitions
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
              <path
                d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </section>
  );
}
