'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';

interface Architect {
  id: string;
  user: { name: string; email: string; avatarUrl: string | null };
  specializations: string | string[] | null;
  qualityScore: number;
}

interface Submission {
  id: string;
  title: string;
  status: string;
  createdAt: string;
  user: { name: string };
  competition: { title: string };
}

interface Stats {
  totalArchitects: number;
  pendingApplications: number;
  activeProjects: number;
  shortlisted: number;
}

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

export default function DeveloperHomePage() {
  const { user, loading: authLoading } = useAuth();
  const [architects, setArchitects] = useState<Architect[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [stats, setStats] = useState<Stats>({ totalArchitects: 0, pendingApplications: 0, activeProjects: 0, shortlisted: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      fetch('/api/architects').then(r => r.ok ? r.json() : []),
      fetch('/api/submissions?all=true').then(r => r.ok ? r.json() : []),
    ]).then(([archData, subData]) => {
      const archs = Array.isArray(archData) ? archData : archData.architects || [];
      const subs = Array.isArray(subData) ? subData : [];
      setArchitects(archs.slice(0, 5));
      setSubmissions(subs.slice(0, 6));
      setStats({
        totalArchitects: archs.length,
        pendingApplications: subs.filter((s: Submission) => s.status === 'submitted').length,
        activeProjects: subs.filter((s: Submission) => s.status === 'under_review').length,
        shortlisted: subs.filter((s: Submission) => s.status === 'shortlisted' || s.status === 'winner').length,
      });
    }).finally(() => setLoading(false));
  }, [user]);

  const isLoading = authLoading || loading;

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8 space-y-8">
      <header className="space-y-1">
        {isLoading ? (
          <>
            <Skeleton className="h-7 w-64" />
            <Skeleton className="h-4 w-40 mt-2" />
          </>
        ) : (
          <>
            <h1 className="text-[24px] font-light text-white tracking-[-0.02em]">Developer Dashboard</h1>
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/45 uppercase">
              Welcome back, {user?.name ?? 'Developer'}
            </p>
          </>
        )}
      </header>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          <>{[0,1,2,3].map(i => <StatCardSkeleton key={i} />)}</>
        ) : (
          <>
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M12 13v-1.5A3 3 0 009 8.5H5.5A3 3 0 002.5 11.5V13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><circle cx="7.2" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2"/><path d="M15.5 13v-1.5a3 3 0 00-2.2-2.9M11.5 2.1a3 3 0 010 5.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Total Architects</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">{stats.totalArchitects}</p>
            </div>
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-amber-400/60">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.2"/><path d="M9 5.5v4l2.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Pending Applications</span>
              </div>
              <p className="text-[28px] font-light text-amber-400 leading-none">{stats.pendingApplications}</p>
            </div>
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.2"/><path d="M6 6h6M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Active Projects</span>
              </div>
              <p className="text-[28px] font-light text-[#FFFFFF] leading-none">{stats.activeProjects}</p>
            </div>
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/45">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.2"/><path d="M6 9l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Shortlisted</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">{stats.shortlisted}</p>
            </div>
          </>
        )}
      </section>

      {/* Two-column */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.67fr] gap-6">
        {/* Top Architects */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-white">Top Architects</h2>
            <a href="/developer/architects" className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/50 hover:text-[#FFFFFF] transition-colors flex items-center gap-1">
              View all <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8m0 0L8 4m3 3L8 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
          {isLoading ? (
            <div className="space-y-3">{[0,1,2].map(i => <div key={i} className="bg-[#111111] border border-white/[0.10] rounded-xl p-5"><Skeleton className="h-12 w-full" /></div>)}</div>
          ) : architects.length ? (
            <div className="space-y-3">
              {architects.map(arch => (
                <a key={arch.id} href={`/architects/${arch.id}`} className="flex items-center gap-4 bg-[#111111] border border-white/[0.10] rounded-xl p-4 hover:border-white/[0.12] transition-colors">
                  {arch.user.avatarUrl ? (
                    <img src={arch.user.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-[12px] font-bold text-white">{arch.user.name?.charAt(0)}</span>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] text-white font-medium truncate">{arch.user.name}</p>
                    <p className="text-[11px] text-white/50 truncate">{typeof arch.specializations === 'string' ? arch.specializations : Array.isArray(arch.specializations) ? arch.specializations.join(', ') : 'Architecture'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[14px] font-mono text-[#FFFFFF]">{arch.qualityScore ?? 0}</p>
                    <p className="text-[9px] text-white/40 font-mono uppercase">Score</p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-8 text-center">
              <p className="text-white/40 text-sm">No architects found.</p>
            </div>
          )}
        </section>

        {/* Recent Submissions */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-semibold text-white">Recent Submissions</h2>
            <a href="/developer/submissions" className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/50 hover:text-[#FFFFFF] transition-colors flex items-center gap-1">
              View all <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8m0 0L8 4m3 3L8 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
          {isLoading ? (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 space-y-3">
              {[0,1,2,3].map(i => <Skeleton key={i} className="h-10 w-full" />)}
            </div>
          ) : submissions.length ? (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl overflow-hidden">
              {submissions.map(sub => (
                <div key={sub.id} className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.12] last:border-0 hover:bg-white/[0.02] transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-white/85 truncate">{sub.title || sub.competition?.title || 'Untitled'}</p>
                    <p className="text-[10px] text-white/45 truncate">by {sub.user?.name || 'Unknown'}</p>
                  </div>
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${
                    sub.status === 'submitted' ? 'bg-blue-500/20 text-blue-400' :
                    sub.status === 'under_review' ? 'bg-amber-500/20 text-amber-400' :
                    sub.status === 'winner' ? 'bg-[#FFFFFF]/20 text-[#FFFFFF]' :
                    'bg-white/10 text-white/60'
                  }`}>
                    {sub.status?.replace(/_/g, ' ') || 'pending'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-8 text-center">
              <p className="text-white/40 text-sm">No submissions yet.</p>
            </div>
          )}
        </section>
      </div>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <a href="/developer/architects" className="group bg-[#111111] border border-white/[0.10] rounded-xl p-5 hover:border-[#FFFFFF]/30 transition-all">
          <h3 className="text-[14px] font-semibold text-white mb-1">Browse Architects</h3>
          <p className="text-[12px] text-white/50 leading-relaxed">Search and filter top architecture talent by specialization, score, and portfolio.</p>
        </a>
        <a href="/developer/submissions" className="group bg-[#111111] border border-white/[0.10] rounded-xl p-5 hover:border-[#FFFFFF]/30 transition-all">
          <h3 className="text-[14px] font-semibold text-white mb-1">Review Submissions</h3>
          <p className="text-[12px] text-white/50 leading-relaxed">View all competition submissions and shortlist candidates for your projects.</p>
        </a>
        <a href="/developer/applications" className="group bg-[#111111] border border-white/[0.10] rounded-xl p-5 hover:border-[#FFFFFF]/30 transition-all">
          <h3 className="text-[14px] font-semibold text-white mb-1">Manage Applications</h3>
          <p className="text-[12px] text-white/50 leading-relaxed">Track inbound architect applications and send hiring invitations.</p>
        </a>
      </section>
    </div>
  );
}
