'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface Competition {
  id: string;
  title: string;
  type: string;
  submissionDeadline: string;
  submissionCount: number;
  pendingCount: number;
  scoredCount: number;
}

interface Submission {
  id: string;
  title: string;
  anonymousCode: string;
  status: string;
  competition: { title: string };
}

interface Stats {
  assignedCompetitions: number;
  pendingReviews: number;
  completedReviews: number;
  totalSubmissions: number;
}

interface JuryData {
  competitions: Competition[];
  submissions: Submission[];
  stats: Stats;
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function IconCompetitions() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3h8v5a4 4 0 01-8 0V3z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 5H3a1 1 0 00-1 1v1a2 2 0 002 2h1M13 5h2a1 1 0 011 1v1a2 2 0 01-2 2h-1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 12v2h4v-2M6 16h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconPending() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9 5.5v4l2.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCompleted() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 9l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconTotal() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 6h6M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 7h8m0 0L8 4m3 3L8 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   SKELETON COMPONENTS
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

function StatCardSkeleton() {
  return (
    <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-3">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-8 w-16" />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   STATUS BADGE
   ═══════════════════════════════════════════════════ */

const statusStyles: Record<string, string> = {
  submitted: 'bg-blue-500/20 text-blue-400',
  under_review: 'bg-amber-500/20 text-amber-400',
  scored: 'bg-[#FFFFFF]/20 text-[#FFFFFF]',
};

function StatusBadge({ status }: { status: string }) {
  const style = statusStyles[status] ?? 'bg-white/10 text-white/60';
  const label = status.replace(/_/g, ' ');
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${style}`}>
      {label}
    </span>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function JuryHomePage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<JuryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetch(`/api/jury?userId=${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load jury data');
        return res.json();
      })
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [user]);

  const isLoading = authLoading || loading;

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/60 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="text-[#FFFFFF] text-sm hover:underline">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8 space-y-8">

      {/* ─── WELCOME HEADER ─── */}
      <header className="space-y-1">
        {isLoading ? (
          <>
            <Skeleton className="h-7 w-64" />
            <Skeleton className="h-4 w-40 mt-2" />
          </>
        ) : (
          <>
            <h1 className="text-[24px] font-light text-white tracking-[-0.02em]">
              Jury Dashboard
            </h1>
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/45 uppercase">
              Welcome back, {user?.name ?? 'Jury Member'}
            </p>
          </>
        )}
      </header>

      {/* ─── STATS ROW ─── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconCompetitions />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Assigned Competitions</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.assignedCompetitions ?? 0}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-amber-400/60">
                <IconPending />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Pending Reviews</span>
              </div>
              <p className="text-[28px] font-light text-amber-400 leading-none">
                {data?.stats.pendingReviews ?? 0}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconCompleted />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Completed Reviews</span>
              </div>
              <p className="text-[28px] font-light text-[#FFFFFF] leading-none">
                {data?.stats.completedReviews ?? 0}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconTotal />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Total Submissions</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalSubmissions ?? 0}
              </p>
            </div>
          </>
        )}
      </section>

      {/* ─── TWO-COLUMN LAYOUT ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.67fr] gap-6">

        {/* LEFT: Active Competitions */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-white">Active Competitions</h2>
            <a
              href="/jury/competitions"
              className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/50 hover:text-[#FFFFFF] transition-colors flex items-center gap-1"
            >
              View all <IconArrowRight />
            </a>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-3">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-32" />
                  <Skeleton className="h-2 w-full" />
                </div>
              ))}
            </div>
          ) : data?.competitions?.length ? (
            <div className="space-y-3">
              {data.competitions.slice(0, 5).map((comp) => {
                const total = comp.submissionCount || 1;
                const scored = comp.scoredCount || 0;
                const pct = Math.round((scored / total) * 100);
                const deadline = new Date(comp.submissionDeadline);
                const daysLeft = Math.max(0, Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

                return (
                  <div
                    key={comp.id}
                    className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 hover:border-white/[0.12] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="min-w-0">
                        <p className="text-[14px] text-white font-medium truncate">{comp.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="inline-block rounded-full bg-white/[0.06] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white/60">
                            {comp.type}
                          </span>
                          <span className="font-mono text-[10px] text-white/40">
                            {daysLeft > 0 ? `${daysLeft}d left` : 'Closed'}
                          </span>
                        </div>
                      </div>
                      <a
                        href="/jury/scoring"
                        className="flex-shrink-0 rounded-lg bg-[#FFFFFF]/10 px-3 py-1.5 text-[11px] font-semibold text-[#FFFFFF] hover:bg-[#FFFFFF]/20 transition-colors"
                      >
                        Score
                      </a>
                    </div>

                    {/* Progress bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-white/45">
                          {scored} / {total} scored
                        </span>
                        <span className="font-mono text-[10px] text-white/45">{pct}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#FFFFFF] transition-all duration-700 ease-out"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-8 text-center">
              <p className="text-white/40 text-sm">No active competitions assigned.</p>
            </div>
          )}
        </section>

        {/* RIGHT: Pending Review Queue */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-white">Pending Reviews</h2>
            <a
              href="/jury/scoring"
              className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/50 hover:text-[#FFFFFF] transition-colors flex items-center gap-1"
            >
              Start scoring <IconArrowRight />
            </a>
          </div>

          {isLoading ? (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 py-2.5 border-b border-white/[0.12] last:border-0">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-32 flex-1" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              ))}
            </div>
          ) : data?.submissions?.length ? (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl overflow-hidden">
              {/* Header */}
              <div className="grid grid-cols-[80px_1fr_90px] gap-2 px-4 py-3 border-b border-white/[0.12]">
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Code</span>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Competition</span>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 text-right">Status</span>
              </div>

              {data.submissions.slice(0, 8).map((sub) => (
                <div
                  key={sub.id}
                  className="grid grid-cols-[80px_1fr_90px] gap-2 px-4 py-3 border-b border-white/[0.12] last:border-0 hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-mono text-[12px] text-[#FFFFFF] truncate">
                    {sub.anonymousCode || sub.id.slice(0, 8).toUpperCase()}
                  </span>
                  <span className="text-[12px] text-white/70 truncate">
                    {sub.competition?.title || 'Unknown'}
                  </span>
                  <span className="text-right">
                    <StatusBadge status={sub.status} />
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-8 text-center">
              <p className="text-white/40 text-sm">No submissions pending review.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
