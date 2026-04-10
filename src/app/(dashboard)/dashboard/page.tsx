'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect, useMemo } from 'react';
import { formatDistanceToNow, format, differenceInDays } from 'date-fns';
import Link from 'next/link';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface DashboardStats {
  totalSubmissions: number;
  totalWins: number;
  activeSubmissions: number;
  portfolioProjects: number;
  qualityScore: number;
}

interface ActiveSubmission {
  id: string;
  title: string;
  status: string;
  competition: { title: string; submissionDeadline: string };
}

interface DraftSubmission {
  id: string;
  competitionId: string;
  competition: { title: string; slug: string };
}

interface ScoredSubmission {
  id: string;
  title: string;
  finalScore: number;
  finalRank: number;
  competition: { title: string };
}

interface Notification {
  id: string;
  type: string;
  title: string;
  body: string;
  link: string;
  read: boolean;
  createdAt: string;
}

interface RecommendedCompetition {
  id: string;
  slug: string;
  title: string;
  type: string;
  prizeTotal: number;
  prizeCurrency: string;
  submissionDeadline: string;
  thumbnailUrl: string;
  location: string;
}

interface DashboardData {
  profile: { firmName: string; city: string; country: string; qualityScore: number };
  stats: DashboardStats;
  activeSubmissions: ActiveSubmission[];
  draftSubmissions: DraftSubmission[];
  scoredSubmissions: ScoredSubmission[];
  notifications: Notification[];
  recommendedCompetitions: RecommendedCompetition[];
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function IconSubmissions() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 6h6M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconTrophy() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3h8v5a4 4 0 01-8 0V3z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 5H3a1 1 0 00-1 1v1a2 2 0 002 2h1M13 5h2a1 1 0 011 1v1a2 2 0 01-2 2h-1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 12v2h4v-2M6 16h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconActive() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9 5.5v4l2.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconQuality() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 2l2 4 4.5.6-3.25 3.2.8 4.5L9 12.2 4.95 14.3l.8-4.5L2.5 6.6 7 6z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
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

function IconCalendar() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1.5" y="2.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1" />
      <path d="M1.5 5.5h11M4.5 1v2M9.5 1v2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function IconBell() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.5 12a1.5 1.5 0 003 0M7 1a4 4 0 00-4 4c0 2-1 3.5-1.5 4h11C12 8.5 11 7 11 5a4 4 0 00-4-4z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 6.5L5 9l4.5-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconDot() {
  return (
    <svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="3" cy="3" r="3" fill="currentColor" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   STATUS BADGE
   ═══════════════════════════════════════════════════ */

const statusStyles: Record<string, string> = {
  draft: 'bg-white/10 text-white/40',
  submitted: 'bg-blue-500/20 text-blue-400',
  under_review: 'bg-amber-500/20 text-amber-400',
  scored: 'bg-[#EBFA13]/20 text-[#EBFA13]',
  winner: 'bg-amber-400/20 text-amber-300',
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
   SKELETON COMPONENTS
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

function StatCardSkeleton() {
  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-3">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-1.5 w-full" />
    </div>
  );
}

function CompetitionCardSkeleton() {
  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden flex">
      <Skeleton className="w-[120px] h-[90px] rounded-none" />
      <div className="flex-1 p-4 space-y-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
  );
}

function SubmissionRowSkeleton() {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-white/[0.04]">
      <Skeleton className="h-4 w-40 flex-1" />
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-5 w-16 rounded-full" />
    </div>
  );
}

function TimelineSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex gap-3">
          <Skeleton className="w-2 h-2 rounded-full mt-1.5 shrink-0" />
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

function NotificationSkeleton() {
  return (
    <div className="space-y-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex gap-3 py-2">
          <Skeleton className="w-7 h-7 rounded-full shrink-0" />
          <div className="space-y-1.5 flex-1">
            <Skeleton className="h-3 w-40" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   HELPER: format currency
   ═══════════════════════════════════════════════════ */

function formatPrize(amount: number, currency: string): string {
  if (!amount) return '--';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/* ═══════════════════════════════════════════════════
   NOTIFICATION TYPE ICON
   ═══════════════════════════════════════════════════ */

function NotificationIcon({ type }: { type: string }) {
  const base = 'w-7 h-7 rounded-full flex items-center justify-center shrink-0';
  switch (type) {
    case 'score':
    case 'result':
      return <span className={`${base} bg-[#EBFA13]/15 text-[#EBFA13]`}><IconTrophy /></span>;
    case 'deadline':
      return <span className={`${base} bg-amber-500/15 text-amber-400`}><IconCalendar /></span>;
    case 'submission':
      return <span className={`${base} bg-blue-500/15 text-blue-400`}><IconCheck /></span>;
    default:
      return <span className={`${base} bg-white/[0.06] text-white/40`}><IconBell /></span>;
  }
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetch(`/api/dashboard?userId=${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load dashboard');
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

  const todayStr = useMemo(() => format(new Date(), 'EEEE, MMMM d, yyyy'), []);

  const isLoading = authLoading || loading;

  // Merge active + draft + scored into a single recent list, take latest 6
  const allSubmissions = useMemo(() => {
    if (!data) return [];
    const items: { id: string; title: string; competitionTitle: string; status: string; slug?: string }[] = [];

    for (const s of data.activeSubmissions) {
      items.push({ id: s.id, title: s.title, competitionTitle: s.competition.title, status: s.status });
    }
    for (const s of data.draftSubmissions) {
      items.push({ id: s.id, title: s.competition.title, competitionTitle: s.competition.title, status: 'draft', slug: s.competition.slug });
    }
    for (const s of data.scoredSubmissions) {
      const status = s.finalRank === 1 ? 'winner' : 'scored';
      items.push({ id: s.id, title: s.title, competitionTitle: s.competition.title, status });
    }
    return items.slice(0, 6);
  }, [data]);

  // Upcoming deadlines from active submissions, sorted
  const upcomingDeadlines = useMemo(() => {
    if (!data) return [];
    return [...data.activeSubmissions]
      .filter((s) => s.competition.submissionDeadline)
      .sort(
        (a, b) =>
          new Date(a.competition.submissionDeadline).getTime() -
          new Date(b.competition.submissionDeadline).getTime()
      )
      .slice(0, 5);
  }, [data]);

  // First draft for "Continue Draft" button
  const firstDraft = data?.draftSubmissions?.[0];

  /* ─── Error state ─── */
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-[#EBFA13] text-sm hover:underline"
          >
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
              Welcome back, <span className="text-white/90">{user?.name ?? 'Architect'}</span>
            </h1>
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/25 uppercase">
              {todayStr}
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
            {/* Total Submissions */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconSubmissions />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Total Submissions
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalSubmissions ?? 0}
              </p>
            </div>

            {/* Win Rate */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconTrophy />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Win Rate
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalSubmissions
                  ? `${Math.round((data.stats.totalWins / data.stats.totalSubmissions) * 100)}%`
                  : '0%'}
              </p>
              <p className="font-mono text-[9px] tracking-[0.12em] text-white/20">
                {data?.stats.totalWins ?? 0} win{(data?.stats.totalWins ?? 0) !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Active Entries */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconActive />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Active Entries
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.activeSubmissions ?? 0}
              </p>
            </div>

            {/* Quality Score */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconQuality />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Quality Score
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.qualityScore?.toFixed(1) ?? '0.0'}
                <span className="text-[13px] text-white/20 ml-1">/ 10</span>
              </p>
              <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${((data?.stats.qualityScore ?? 0) / 10) * 100}%`,
                    background:
                      (data?.stats.qualityScore ?? 0) >= 7
                        ? '#EBFA13'
                        : (data?.stats.qualityScore ?? 0) >= 4
                        ? '#f59e0b'
                        : '#ef4444',
                  }}
                />
              </div>
            </div>
          </>
        )}
      </section>

      {/* ─── TWO-COLUMN LAYOUT ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.67fr] gap-6">

        {/* LEFT COLUMN (60%) */}
        <div className="space-y-6">

          {/* Recommended Competitions */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-white">Recommended Competitions</h2>
              <Link
                href="/competitions"
                className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/30 hover:text-[#EBFA13] transition-colors flex items-center gap-1"
              >
                View all <IconArrowRight />
              </Link>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                <CompetitionCardSkeleton />
                <CompetitionCardSkeleton />
                <CompetitionCardSkeleton />
              </div>
            ) : data?.recommendedCompetitions?.length ? (
              <div className="space-y-3">
                {data.recommendedCompetitions.slice(0, 4).map((comp) => {
                  const daysLeft = differenceInDays(
                    new Date(comp.submissionDeadline),
                    new Date()
                  );
                  return (
                    <Link
                      key={comp.id}
                      href={`/competitions/${comp.slug}`}
                      className="group bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden flex hover:border-white/[0.12] transition-colors"
                    >
                      {/* Thumbnail */}
                      <div className="w-[120px] h-[90px] shrink-0 bg-white/[0.03] overflow-hidden">
                        {comp.thumbnailUrl ? (
                          <img
                            src={comp.thumbnailUrl}
                            alt=""
                            className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white/10">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                              <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.2" />
                              <circle cx="8.5" cy="10.5" r="2" stroke="currentColor" strokeWidth="1" />
                              <path d="M3 16l5-4 3 3 4-5 6 6" stroke="currentColor" strokeWidth="1" />
                            </svg>
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 p-4 flex flex-col justify-center gap-1.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="inline-block rounded-full bg-white/[0.06] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white/40">
                            {comp.type}
                          </span>
                          {comp.location && (
                            <span className="font-mono text-[9px] text-white/20 tracking-[0.06em] truncate">
                              {comp.location}
                            </span>
                          )}
                        </div>
                        <p className="text-[13px] text-white font-medium truncate group-hover:text-white/90 transition-colors">
                          {comp.title}
                        </p>
                        <div className="flex items-center gap-3 text-[10px] text-white/30 font-mono">
                          <span className="text-[#EBFA13]/80">
                            {formatPrize(comp.prizeTotal, comp.prizeCurrency)}
                          </span>
                          <span>
                            {daysLeft > 0
                              ? `${daysLeft}d left`
                              : daysLeft === 0
                              ? 'Due today'
                              : 'Closed'}
                          </span>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className="flex items-center pr-4 text-white/10 group-hover:text-white/30 transition-colors">
                        <IconArrowRight />
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-8 text-center">
                <p className="text-white/20 text-sm">No recommended competitions right now.</p>
              </div>
            )}
          </section>

          {/* Your Submissions */}
          <section className="space-y-4">
            <h2 className="text-[15px] font-semibold text-white">Your Submissions</h2>

            {isLoading ? (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
                <SubmissionRowSkeleton />
                <SubmissionRowSkeleton />
                <SubmissionRowSkeleton />
                <SubmissionRowSkeleton />
              </div>
            ) : allSubmissions.length ? (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-[1fr_1fr_100px] gap-4 px-5 py-3 border-b border-white/[0.04]">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                    Title
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                    Competition
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 text-right">
                    Status
                  </span>
                </div>

                {/* Rows */}
                {allSubmissions.map((s) => (
                  <div
                    key={s.id}
                    className="grid grid-cols-[1fr_1fr_100px] gap-4 px-5 py-3 border-b border-white/[0.04] last:border-b-0 hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-[13px] text-white/80 truncate">{s.title}</span>
                    <span className="text-[12px] text-white/30 truncate">{s.competitionTitle}</span>
                    <span className="text-right">
                      <StatusBadge status={s.status} />
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-8 text-center">
                <p className="text-white/20 text-sm">No submissions yet.</p>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT COLUMN (40%) */}
        <div className="space-y-6">

          {/* Upcoming Deadlines */}
          <section className="space-y-4">
            <h2 className="text-[15px] font-semibold text-white">Upcoming Deadlines</h2>

            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
              {isLoading ? (
                <TimelineSkeleton />
              ) : upcomingDeadlines.length ? (
                <div className="space-y-0">
                  {upcomingDeadlines.map((s, idx) => {
                    const deadline = new Date(s.competition.submissionDeadline);
                    const daysLeft = differenceInDays(deadline, new Date());
                    const isUrgent = daysLeft <= 3;
                    const isLast = idx === upcomingDeadlines.length - 1;

                    return (
                      <div key={s.id} className="flex gap-3 relative">
                        {/* Timeline line */}
                        {!isLast && (
                          <div className="absolute left-[4.5px] top-[14px] w-px h-[calc(100%-4px)] bg-white/[0.06]" />
                        )}

                        {/* Dot */}
                        <div className={`mt-[6px] shrink-0 ${isUrgent ? 'text-[#EBFA13]' : 'text-white/15'}`}>
                          <IconDot />
                        </div>

                        {/* Content */}
                        <div className="pb-5 min-w-0">
                          <p className="text-[13px] text-white/70 truncate leading-snug">
                            {s.competition.title}
                          </p>
                          <p className={`font-mono text-[10px] tracking-[0.06em] mt-0.5 ${isUrgent ? 'text-[#EBFA13]/70' : 'text-white/20'}`}>
                            {format(deadline, 'MMM d, yyyy')}
                            {daysLeft >= 0 && (
                              <span className="ml-2">
                                {daysLeft === 0 ? 'Due today' : `${daysLeft}d left`}
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-white/20 text-sm text-center py-4">No upcoming deadlines.</p>
              )}
            </div>
          </section>

          {/* Recent Notifications */}
          <section className="space-y-4">
            <h2 className="text-[15px] font-semibold text-white">Recent Notifications</h2>

            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
              {isLoading ? (
                <NotificationSkeleton />
              ) : data?.notifications?.length ? (
                <div className="space-y-0">
                  {data.notifications.slice(0, 5).map((n) => (
                    <Link
                      key={n.id}
                      href={n.link || '#'}
                      className={`flex gap-3 py-2.5 rounded-md -mx-2 px-2 hover:bg-white/[0.03] transition-colors ${
                        !n.read ? '' : 'opacity-50'
                      }`}
                    >
                      <NotificationIcon type={n.type} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] text-white/70 truncate leading-snug">
                          {n.title}
                        </p>
                        <p className="font-mono text-[9px] tracking-[0.06em] text-white/20 mt-0.5">
                          {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                        </p>
                      </div>
                      {!n.read && (
                        <div className="mt-2 shrink-0 text-[#EBFA13]">
                          <IconDot />
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-white/20 text-sm text-center py-4">No notifications.</p>
              )}
            </div>
          </section>

          {/* Quick Actions */}
          <section className="space-y-3">
            <h2 className="text-[15px] font-semibold text-white">Quick Actions</h2>

            <div className="flex flex-col gap-2">
              <Link
                href="/competitions"
                className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 hover:border-[#EBFA13]/30 hover:bg-[#EBFA13]/[0.03] transition-all group"
              >
                <span className="text-[13px] text-white/70 group-hover:text-white transition-colors">
                  Browse Competitions
                </span>
                <span className="text-white/20 group-hover:text-[#EBFA13] transition-colors">
                  <IconArrowRight />
                </span>
              </Link>

              {firstDraft && (
                <Link
                  href={`/dashboard/competitions/${firstDraft.competitionId}/submit`}
                  className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 hover:border-[#EBFA13]/30 hover:bg-[#EBFA13]/[0.03] transition-all group"
                >
                  <div className="min-w-0">
                    <span className="text-[13px] text-white/70 group-hover:text-white transition-colors block truncate">
                      Continue Draft
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.06em] text-white/20 truncate block mt-0.5">
                      {firstDraft.competition.title}
                    </span>
                  </div>
                  <span className="text-white/20 group-hover:text-[#EBFA13] transition-colors shrink-0 ml-3">
                    <IconArrowRight />
                  </span>
                </Link>
              )}

              {!firstDraft && !isLoading && (
                <Link
                  href="/competitions"
                  className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 hover:border-[#EBFA13]/30 hover:bg-[#EBFA13]/[0.03] transition-all group"
                >
                  <span className="text-[13px] text-white/70 group-hover:text-white transition-colors">
                    Start New Submission
                  </span>
                  <span className="text-white/20 group-hover:text-[#EBFA13] transition-colors">
                    <IconArrowRight />
                  </span>
                </Link>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
