'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';
import { format, formatDistanceToNow } from 'date-fns';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface AdminStats {
  totalUsers: number;
  totalCompetitions: number;
  totalSubmissions: number;
  activeSources: number;
  monthlyRevenue: number;
}

interface ScraperSource {
  id: string;
  name: string;
  slug: string;
  status: string;
  lastScrapedAt: string | null;
  competitionsFound: number;
}

interface RecentUser {
  id: string;
  name: string | null;
  email: string;
  role: string;
  status: string;
  subscriptionTier: string;
  createdAt: string;
  lastLoginAt: string | null;
}

interface Notification {
  id: string;
  type: string;
  title: string;
  body: string;
  createdAt: string;
}

interface AdminData {
  stats: AdminStats;
  sources: ScraperSource[];
  recentUsers: RecentUser[];
  platformStats: unknown[];
  notifications: Notification[];
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function IconUsers() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="7" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M2 16c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="13" cy="6.5" r="1.8" stroke="currentColor" strokeWidth="1"/>
      <path d="M13.5 10c1.66 0 3 1.34 3 3v1" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

function IconTrophy() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3h8v5a4 4 0 01-8 0V3z" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M5 5H3a1 1 0 00-1 1v1a2 2 0 002 2h1M13 5h2a1 1 0 011 1v1a2 2 0 01-2 2h-1" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M7 12v2h4v-2M6 16h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

function IconSubmissions() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M6 6h6M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

function IconScraper() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 5h12M3 9h12M3 13h12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <circle cx="6" cy="5" r="1" fill="currentColor"/>
      <circle cx="11" cy="9" r="1" fill="currentColor"/>
      <circle cx="8" cy="13" r="1" fill="currentColor"/>
    </svg>
  );
}

function IconRevenue() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 2v14M5 5.5C5 4.12 6.79 3 9 3s4 1.12 4 2.5S11.21 8 9 8 5 9.12 5 10.5 6.79 13 9 13s4-1.12 4-2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

function IconArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 7h8m0 0L8 4m3 3L8 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

function roleBadge(role: string) {
  switch (role) {
    case 'architect': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
    case 'client': return 'bg-purple-500/15 text-purple-400 border-purple-500/30';
    case 'developer': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    case 'admin': return 'bg-red-500/15 text-red-400 border-red-500/30';
    default: return 'bg-white/10 text-white/60 border-white/20';
  }
}

function statusBadge(status: string) {
  switch (status) {
    case 'active': return 'bg-green-500/15 text-green-400';
    case 'suspended': return 'bg-red-500/15 text-red-400';
    case 'pending': return 'bg-yellow-500/15 text-yellow-400';
    default: return 'bg-white/10 text-white/60';
  }
}

function scraperStatusDot(status: string) {
  switch (status) {
    case 'active': return 'bg-green-400';
    case 'paused': return 'bg-yellow-400';
    case 'error': return 'bg-red-400';
    default: return 'bg-white/30';
  }
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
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
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function AdminOverviewPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetch(`/api/admin?userId=${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load admin data');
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

  /* Error state */
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/60 text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-[#FFFFFF] text-sm hover:underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto py-2 space-y-8">

      {/* ─── HEADER ─── */}
      <header className="space-y-1">
        {isLoading ? (
          <>
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-32 mt-2" />
          </>
        ) : (
          <>
            <h1 className="text-[24px] font-light text-white tracking-[-0.02em]">
              Admin Overview
            </h1>
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/45 uppercase">
              {format(new Date(), 'EEEE, MMMM d, yyyy')}
            </p>
          </>
        )}
      </header>

      {/* ─── STAT CARDS ─── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {isLoading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconUsers />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Total Users</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalUsers ?? 0}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconTrophy />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Competitions</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalCompetitions ?? 0}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconSubmissions />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Submissions</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.totalSubmissions ?? 0}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconScraper />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Active Scrapers</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {data?.stats.activeSources ?? 0}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <IconRevenue />
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Monthly Revenue</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {formatCurrency(data?.stats.monthlyRevenue ?? 0)}
              </p>
            </div>
          </>
        )}
      </section>

      {/* ─── TWO-COLUMN LAYOUT ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.6fr] gap-6">

        {/* LEFT: Recent Users */}
        <section className="space-y-4">
          <h2 className="text-[15px] font-semibold text-white">Recent Users</h2>

          <div className="bg-[#111111] border border-white/[0.10] rounded-xl overflow-hidden">
            {isLoading ? (
              <div className="p-5 space-y-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-4 py-2">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <Skeleton className="h-4 w-28 flex-1" />
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                {/* Table header */}
                <div className="grid grid-cols-[1fr_1.2fr_80px_70px_90px_80px] gap-3 px-5 py-3 border-b border-white/[0.12]">
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Name</span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Email</span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Role</span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Status</span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Joined</span>
                  <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Last Active</span>
                </div>

                {/* Rows */}
                {(data?.recentUsers ?? []).map((u) => (
                  <div
                    key={u.id}
                    className="grid grid-cols-[1fr_1.2fr_80px_70px_90px_80px] gap-3 px-5 py-3 border-b border-white/[0.12] last:border-b-0 hover:bg-white/[0.02] transition-colors items-center"
                  >
                    <span className="text-[13px] text-white/90 truncate">{u.name || 'Unnamed'}</span>
                    <span className="text-[12px] text-white/50 truncate">{u.email}</span>
                    <span>
                      <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${roleBadge(u.role)}`}>
                        {u.role}
                      </span>
                    </span>
                    <span>
                      <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${statusBadge(u.status)}`}>
                        {u.status}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-white/40">
                      {format(new Date(u.createdAt), 'MMM d, yyyy')}
                    </span>
                    <span className="font-mono text-[10px] text-white/40">
                      {u.lastLoginAt
                        ? formatDistanceToNow(new Date(u.lastLoginAt), { addSuffix: true })
                        : 'Never'}
                    </span>
                  </div>
                ))}

                {(data?.recentUsers ?? []).length === 0 && (
                  <div className="p-8 text-center">
                    <p className="text-white/40 text-sm">No users found.</p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* RIGHT: Scraper Status */}
        <section className="space-y-4">
          <h2 className="text-[15px] font-semibold text-white">Scraper Status</h2>

          <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5">
            {isLoading ? (
              <div className="space-y-4">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-2.5 w-2.5 rounded-full" />
                    <Skeleton className="h-4 w-24 flex-1" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                ))}
              </div>
            ) : (data?.sources ?? []).length > 0 ? (
              <div className="space-y-0">
                {(data?.sources ?? []).map((source) => (
                  <div
                    key={source.id}
                    className="flex items-center gap-3 py-3 border-b border-white/[0.12] last:border-b-0"
                  >
                    {/* Status dot */}
                    <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${scraperStatusDot(source.status)}`} />

                    {/* Name + meta */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] text-white/85 truncate capitalize">
                        {source.name}
                      </p>
                      <p className="font-mono text-[9px] text-white/40 mt-0.5">
                        {source.lastScrapedAt
                          ? `Last scraped ${formatDistanceToNow(new Date(source.lastScrapedAt), { addSuffix: true })}`
                          : 'Never scraped'}
                      </p>
                    </div>

                    {/* Competition count */}
                    <div className="text-right shrink-0">
                      <span className="font-mono text-[11px] text-white/60">
                        {source.competitionsFound}
                      </span>
                      <span className="font-mono text-[9px] text-white/30 ml-1">
                        comps
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-white/40 text-sm text-center py-4">No scraper sources configured.</p>
            )}
          </div>
        </section>
      </div>

      {/* ─── QUICK ACTIONS ─── */}
      <section className="space-y-4">
        <h2 className="text-[15px] font-semibold text-white">Quick Actions</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a
            href="/admin/users"
            className="flex items-center justify-between bg-[#111111] border border-white/[0.10] rounded-xl px-5 py-4 hover:border-[#FFFFFF]/30 hover:bg-[#FFFFFF]/[0.03] transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-white/45 group-hover:text-[#FFFFFF]/60 transition-colors">
                <IconUsers />
              </span>
              <span className="text-[13px] text-white/85 group-hover:text-white transition-colors">
                Manage Users
              </span>
            </div>
            <span className="text-white/40 group-hover:text-[#FFFFFF] transition-colors">
              <IconArrowRight />
            </span>
          </a>

          <a
            href="/admin/scraper"
            className="flex items-center justify-between bg-[#111111] border border-white/[0.10] rounded-xl px-5 py-4 hover:border-[#FFFFFF]/30 hover:bg-[#FFFFFF]/[0.03] transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-white/45 group-hover:text-[#FFFFFF]/60 transition-colors">
                <IconScraper />
              </span>
              <span className="text-[13px] text-white/85 group-hover:text-white transition-colors">
                Run Scrapers
              </span>
            </div>
            <span className="text-white/40 group-hover:text-[#FFFFFF] transition-colors">
              <IconArrowRight />
            </span>
          </a>

          <a
            href="/admin/analytics"
            className="flex items-center justify-between bg-[#111111] border border-white/[0.10] rounded-xl px-5 py-4 hover:border-[#FFFFFF]/30 hover:bg-[#FFFFFF]/[0.03] transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-white/45 group-hover:text-[#FFFFFF]/60 transition-colors">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 15V10M7 15V7M11 15V5M15 15V3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="text-[13px] text-white/85 group-hover:text-white transition-colors">
                View Analytics
              </span>
            </div>
            <span className="text-white/40 group-hover:text-[#FFFFFF] transition-colors">
              <IconArrowRight />
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
