'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect, useMemo } from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface ClientStats {
  totalCompetitions: number;
  totalSpend: number;
  activeCommissions: number;
  totalSubmissionsReceived: number;
}

interface ClientProfile {
  orgName?: string;
  orgType?: string;
  websiteUrl?: string;
  description?: string;
  totalSpend?: number;
}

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
}

interface Commission {
  id: string;
  title: string;
  status: string;
  budget: number | null;
  competition?: { title: string };
  milestones: { id: string; title: string; status: string }[];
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

interface ClientData {
  profile: ClientProfile | null;
  competitions: Competition[];
  commissions: Commission[];
  notifications: Notification[];
  stats: ClientStats;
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

function IconSpend() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.2" />
      <path d="M9 5v8M6.5 7.5h3.5a1.5 1.5 0 010 3H7a1.5 1.5 0 000 3h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconCommissions() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 6h6M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function IconSubmissions() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 6l6-4 6 4v6a2 2 0 01-2 2H5a2 2 0 01-2-2V6z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M7 14V9h4v5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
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

function IconBell() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.5 12a1.5 1.5 0 003 0M7 1a4 4 0 00-4 4c0 2-1 3.5-1.5 4h11C12 8.5 11 7 11 5a4 4 0 00-4-4z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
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
   STATUS BADGES
   ═══════════════════════════════════════════════════ */

const statusStyles: Record<string, string> = {
  draft: 'bg-white/10 text-white/40',
  open: 'bg-[#EBFA13]/20 text-[#EBFA13]',
  judging: 'bg-amber-500/20 text-amber-400',
  closed: 'bg-white/10 text-white/30',
  completed: 'bg-blue-500/20 text-blue-400',
  in_progress: 'bg-[#EBFA13]/20 text-[#EBFA13]',
  pending: 'bg-amber-500/20 text-amber-400',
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
   NOTIFICATION ICON
   ═══════════════════════════════════════════════════ */

function NotificationIcon({ type }: { type: string }) {
  const base = 'w-7 h-7 rounded-full flex items-center justify-center shrink-0';
  switch (type) {
    case 'submission':
      return <span className={`${base} bg-[#EBFA13]/15 text-[#EBFA13]`}><IconSubmissions /></span>;
    case 'commission':
      return <span className={`${base} bg-blue-500/15 text-blue-400`}><IconCommissions /></span>;
    default:
      return <span className={`${base} bg-white/[0.06] text-white/40`}><IconBell /></span>;
  }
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
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function ClientHomePage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<ClientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetch(`/api/client?userId=${user.id}`)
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

  /* Active competitions */
  const activeCompetitions = useMemo(() => {
    if (!data) return [];
    return data.competitions.filter(c => c.status === 'open' || c.status === 'judging').slice(0, 5);
  }, [data]);

  /* Commission pipeline */
  const commissionPipeline = useMemo(() => {
    if (!data) return [];
    return data.commissions.slice(0, 4);
  }, [data]);

  /* Error state */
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

      {/* WELCOME HEADER */}
      <header className="space-y-1">
        {isLoading ? (
          <>
            <Skeleton className="h-7 w-64" />
            <Skeleton className="h-4 w-40 mt-2" />
          </>
        ) : (
          <>
            <h1 className="text-[24px] font-light text-white tracking-[-0.02em]">
              Welcome back, <span className="text-white/90">{data?.profile?.orgName || user?.name || 'Client'}</span>
            </h1>
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/25 uppercase">
              {todayStr}
            </p>
          </>
        )}
      </header>

      {/* STATS ROW */}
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
            {/* Competitions Run */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconCompetitions />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Competitions Run
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalCompetitions ?? 0}
              </p>
            </div>

            {/* Total Spend */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconSpend />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Total Spend
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {formatCurrency(data?.stats.totalSpend ?? 0)}
              </p>
            </div>

            {/* Active Commissions */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconCommissions />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Active Commissions
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.activeCommissions ?? 0}
              </p>
            </div>

            {/* Submissions Received */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <IconSubmissions />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">
                  Submissions Received
                </span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalSubmissionsReceived ?? 0}
              </p>
            </div>
          </>
        )}
      </section>

      {/* TWO-COLUMN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.67fr] gap-6">

        {/* LEFT COLUMN */}
        <div className="space-y-6">

          {/* Active Competitions */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-white">Active Competitions</h2>
              <Link
                href="/client/competitions"
                className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/30 hover:text-[#EBFA13] transition-colors flex items-center gap-1"
              >
                View all <IconArrowRight />
              </Link>
            </div>

            {isLoading ? (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ) : activeCompetitions.length > 0 ? (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-[1fr_80px_80px_80px] gap-4 px-5 py-3 border-b border-white/[0.04]">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                    Title
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 text-center">
                    Status
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 text-center">
                    Entries
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 text-right">
                    Prize
                  </span>
                </div>

                {activeCompetitions.map((comp) => (
                  <Link
                    key={comp.id}
                    href={`/competitions/${comp.slug}`}
                    className="grid grid-cols-[1fr_80px_80px_80px] gap-4 px-5 py-3.5 border-b border-white/[0.04] last:border-b-0 hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-[13px] text-white/80 truncate">{comp.title}</span>
                    <span className="text-center"><StatusBadge status={comp.status} /></span>
                    <span className="text-[13px] text-white/50 text-center">{comp.submissionCount}</span>
                    <span className="text-[12px] text-[#EBFA13]/80 text-right font-mono">
                      {comp.prizeTotal ? formatCurrency(comp.prizeTotal, comp.prizeCurrency) : '--'}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-8 text-center">
                <p className="text-white/20 text-sm mb-4">No active competitions yet.</p>
                <Link
                  href="/client/competitions/new"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-5 py-2.5 text-[12px] font-semibold text-black transition-all hover:bg-[#d9e812]"
                >
                  Create Your First Competition
                  <IconArrowRight />
                </Link>
              </div>
            )}
          </section>

          {/* Commission Pipeline */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-white">Commission Pipeline</h2>
              <Link
                href="/client/commissions"
                className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/30 hover:text-[#EBFA13] transition-colors flex items-center gap-1"
              >
                View all <IconArrowRight />
              </Link>
            </div>

            {isLoading ? (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            ) : commissionPipeline.length > 0 ? (
              <div className="space-y-3">
                {commissionPipeline.map((comm) => {
                  const totalMilestones = comm.milestones.length;
                  const completedMilestones = comm.milestones.filter(m => m.status === 'completed').length;
                  const progress = totalMilestones > 0 ? (completedMilestones / totalMilestones) * 100 : 0;

                  return (
                    <div
                      key={comm.id}
                      className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.12] transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[13px] font-medium text-white truncate">{comm.title}</h3>
                          {comm.competition && (
                            <p className="text-[11px] text-white/25 mt-0.5 truncate">
                              From: {comm.competition.title}
                            </p>
                          )}
                        </div>
                        <StatusBadge status={comm.status} />
                      </div>

                      {/* Milestone progress */}
                      {totalMilestones > 0 && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9px] text-white/20 tracking-[0.1em] uppercase">
                              Progress
                            </span>
                            <span className="font-mono text-[10px] text-white/30">
                              {completedMilestones}/{totalMilestones} milestones
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#EBFA13] transition-all duration-700 ease-out"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-8 text-center">
                <p className="text-white/20 text-sm">No commissions yet.</p>
              </div>
            )}
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-6">

          {/* Recent Notifications */}
          <section className="space-y-4">
            <h2 className="text-[15px] font-semibold text-white">Recent Notifications</h2>

            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
              {isLoading ? (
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
                href="/client/competitions/new"
                className="flex items-center justify-between bg-[#EBFA13] rounded-xl px-5 py-3.5 group transition-all hover:bg-[#d9e812]"
              >
                <span className="text-[13px] text-black font-semibold">
                  Create New Competition
                </span>
                <span className="text-black/50 group-hover:text-black transition-colors">
                  <IconArrowRight />
                </span>
              </Link>

              <Link
                href="/client/architects"
                className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 hover:border-[#EBFA13]/30 hover:bg-[#EBFA13]/[0.03] transition-all group"
              >
                <span className="text-[13px] text-white/70 group-hover:text-white transition-colors">
                  Browse Architects
                </span>
                <span className="text-white/20 group-hover:text-[#EBFA13] transition-colors">
                  <IconArrowRight />
                </span>
              </Link>

              <Link
                href="/client/commissions"
                className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 hover:border-[#EBFA13]/30 hover:bg-[#EBFA13]/[0.03] transition-all group"
              >
                <span className="text-[13px] text-white/70 group-hover:text-white transition-colors">
                  Manage Commissions
                </span>
                <span className="text-white/20 group-hover:text-[#EBFA13] transition-colors">
                  <IconArrowRight />
                </span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
