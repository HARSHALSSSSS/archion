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

interface JuryData {
  competitions: Competition[];
  stats: {
    assignedCompetitions: number;
    pendingReviews: number;
    completedReviews: number;
    totalSubmissions: number;
  };
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function IconArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 7h8m0 0L8 4m3 3L8 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1.5" y="2.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1" />
      <path d="M1.5 5.5h11M4.5 1v2M9.5 1v2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   SKELETON
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function JuryCompetitionsPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<JuryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetch(`/api/jury?userId=${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load competitions');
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
          <p className="text-white/40 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="text-[#EBFA13] text-sm hover:underline">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8 space-y-8">

      {/* ─── HEADER ─── */}
      <header className="space-y-1">
        {isLoading ? (
          <>
            <Skeleton className="h-7 w-64" />
            <Skeleton className="h-4 w-40 mt-2" />
          </>
        ) : (
          <>
            <h1 className="text-[24px] font-light text-white tracking-[-0.02em]">
              Assigned Competitions
            </h1>
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/25 uppercase">
              {data?.competitions?.length ?? 0} competition{(data?.competitions?.length ?? 0) !== 1 ? 's' : ''} assigned to you
            </p>
          </>
        )}
      </header>

      {/* ─── COMPETITION CARDS ─── */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 space-y-4">
              <Skeleton className="h-5 w-48" />
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-9 w-32" />
            </div>
          ))}
        </div>
      ) : data?.competitions?.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.competitions.map((comp) => {
            const total = comp.submissionCount || 1;
            const scored = comp.scoredCount || 0;
            const pending = comp.pendingCount || 0;
            const pct = Math.round((scored / total) * 100);
            const deadline = new Date(comp.submissionDeadline);
            const daysLeft = Math.max(0, Math.ceil((deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
            const isCompleted = pct === 100;

            return (
              <div
                key={comp.id}
                className={`bg-[#111111] border rounded-xl p-6 transition-colors ${
                  isCompleted ? 'border-[#EBFA13]/20' : 'border-white/[0.06] hover:border-white/[0.12]'
                }`}
              >
                {/* Type badge + Deadline */}
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block rounded-full bg-white/[0.06] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white/40">
                    {comp.type}
                  </span>
                  <div className="flex items-center gap-1.5 text-white/25">
                    <IconCalendar />
                    <span className="font-mono text-[10px]">
                      {daysLeft > 0 ? `${daysLeft}d left` : 'Closed'}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[16px] font-medium text-white mb-4 leading-snug">
                  {comp.title}
                </h3>

                {/* Stats row */}
                <div className="flex items-center gap-4 mb-4">
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/20 mb-0.5">Total</p>
                    <p className="text-[16px] font-light text-white">{total}</p>
                  </div>
                  <div className="h-8 w-px bg-white/[0.06]" />
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/20 mb-0.5">Scored</p>
                    <p className="text-[16px] font-light text-[#EBFA13]">{scored}</p>
                  </div>
                  <div className="h-8 w-px bg-white/[0.06]" />
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-amber-400/40 mb-0.5">Pending</p>
                    <p className="text-[16px] font-light text-amber-400">{pending}</p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5 mb-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-white/25">Progress</span>
                    <span className="font-mono text-[10px] text-white/25">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: isCompleted ? '#EBFA13' : '#f59e0b',
                      }}
                    />
                  </div>
                </div>

                {/* Action button */}
                {isCompleted ? (
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#EBFA13]/10 px-4 py-2.5 text-[12px] font-semibold text-[#EBFA13]">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M4.5 7l1.8 1.8L9.5 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Completed
                  </div>
                ) : (
                  <a
                    href="/jury/scoring"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-4 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-[#d9e812]"
                  >
                    Start Scoring
                    <IconArrowRight />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-12 text-center">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-white/[0.06]">
            <path d="M12 8h16v8a8 8 0 01-16 0V8z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M20 22v6M14 32h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <p className="text-[15px] text-white/30 mb-1">No competitions assigned</p>
          <p className="text-[12px] text-white/15">You will be notified when competitions are assigned to you for review.</p>
        </div>
      )}
    </div>
  );
}
