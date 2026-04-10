'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';

/* ─── Types ─── */
interface Submission {
  id: string;
  status: string;
  title: string;
  description: string;
  anonymousCode: string | null;
  finalScore: number | null;
  finalRank: number | null;
  submittedAt: string | null;
  createdAt: string;
  competition: {
    title: string;
    slug: string;
    type: string;
    submissionDeadline: string;
    thumbnailUrl: string | null;
  };
}

/* ─── Filter config ─── */
const TABS = [
  { value: 'all', label: 'All' },
  { value: 'draft', label: 'Drafts' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'scored', label: 'Scored' },
  { value: 'winner', label: 'Winners' },
];

/* ─── Status badge colors ─── */
function statusBadge(status: string) {
  switch (status) {
    case 'draft':
      return 'bg-white/10 text-white/40';
    case 'submitted':
    case 'under_review':
      return 'bg-blue-500/20 text-blue-400';
    case 'scored':
      return 'bg-[#EBFA13]/20 text-[#EBFA13]';
    case 'winner':
      return 'bg-amber-400/20 text-amber-300';
    default:
      return 'bg-white/10 text-white/40';
  }
}

function statusLabel(status: string) {
  switch (status) {
    case 'draft': return 'Draft';
    case 'submitted': return 'Submitted';
    case 'under_review': return 'Under Review';
    case 'scored': return 'Scored';
    case 'winner': return 'Winner';
    default: return status;
  }
}

/* ─── Helpers ─── */
function formatDate(dateStr: string | null) {
  if (!dateStr) return '--';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function daysUntil(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return 'Closed';
  if (days === 0) return 'Today';
  if (days === 1) return '1d left';
  return `${days}d left`;
}

/* ─── Icons ─── */
const EyeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EditIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const XIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="m15 9-6 6" /><path d="m9 9 6 6" />
  </svg>
);

const EmptyIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-white/15">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

/* ─── Skeleton ─── */
const RowSkeleton = () => (
  <div className="flex items-center gap-4 px-4 py-3.5 border-b border-white/[0.04] animate-pulse">
    <div className="w-10 h-10 rounded-lg bg-white/[0.04] shrink-0" />
    <div className="flex-1 space-y-1.5">
      <div className="h-3.5 bg-white/[0.06] rounded w-1/3" />
      <div className="h-3 bg-white/[0.04] rounded w-1/5" />
    </div>
    <div className="h-5 w-16 bg-white/[0.04] rounded-full" />
    <div className="h-3 w-12 bg-white/[0.04] rounded" />
    <div className="h-3 w-16 bg-white/[0.04] rounded" />
  </div>
);

/* ═══════════════════════════════════════════════════
   SUBMISSION ROW
═══════════════════════════════════════════════════ */
const SubmissionRow = ({ sub, onWithdraw }: { sub: Submission; onWithdraw?: (id: string) => void }) => (
  <div className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-4 py-3.5 border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors duration-150">
    {/* Competition thumbnail */}
    <div className="w-10 h-10 rounded-lg overflow-hidden bg-[#0a0a0a] shrink-0">
      {sub.competition.thumbnailUrl ? (
        <img src={sub.competition.thumbnailUrl} alt="" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="font-mono text-[6px] text-white/15 uppercase">N/A</span>
        </div>
      )}
    </div>

    {/* Info */}
    <div className="flex-1 min-w-0">
      <a
        href={`/competitions/${sub.competition.slug}`}
        className="text-[13px] font-medium text-white/80 hover:text-white truncate block transition-colors"
      >
        {sub.competition.title}
      </a>
      <p className="text-[11px] text-white/30 font-light truncate">
        {sub.title || 'Untitled submission'}
      </p>
    </div>

    {/* Status badge */}
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] shrink-0 ${statusBadge(sub.status)}`}>
      {statusLabel(sub.status)}
    </span>

    {/* Score */}
    <div className="shrink-0 w-14 text-right">
      {sub.finalScore !== null ? (
        <span className="text-[13px] font-mono font-medium text-[#EBFA13]">{sub.finalScore}</span>
      ) : (
        <span className="text-[11px] text-white/15 font-mono">--</span>
      )}
    </div>

    {/* Date */}
    <div className="shrink-0 w-24 text-right hidden sm:block">
      <span className="text-[11px] text-white/30 font-light">
        {formatDate(sub.submittedAt || sub.createdAt)}
      </span>
    </div>

    {/* Actions */}
    <div className="flex items-center gap-1.5 shrink-0">
      <a
        href={`/competitions/${sub.competition.slug}`}
        className="flex items-center justify-center w-7 h-7 rounded-md bg-white/[0.04] hover:bg-white/[0.1] text-white/40 hover:text-white/80 transition-all"
        title="View"
      >
        <EyeIcon />
      </a>
      {sub.status === 'draft' && (
        <a
          href={`/dashboard/competitions/${sub.competition.slug}/submit`}
          className="flex items-center justify-center w-7 h-7 rounded-md bg-white/[0.04] hover:bg-white/[0.1] text-white/40 hover:text-white/80 transition-all"
          title="Edit Draft"
        >
          <EditIcon />
        </a>
      )}
      {sub.status === 'submitted' && onWithdraw && (
        <button
          onClick={() => onWithdraw(sub.id)}
          className="flex items-center justify-center w-7 h-7 rounded-md bg-white/[0.04] hover:bg-red-500/20 text-white/40 hover:text-red-400 transition-all"
          title="Withdraw"
        >
          <XIcon />
        </button>
      )}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════ */
export default function DashboardSubmissionsPage() {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!user?.id) return;
    fetch(`/api/submissions?userId=${user.id}`)
      .then(res => res.json())
      .then(data => {
        setSubmissions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user?.id]);

  const handleWithdraw = async (submissionId: string) => {
    if (!confirm('Are you sure you want to withdraw this submission?')) return;
    setSubmissions(prev => prev.map(s => s.id === submissionId ? { ...s, status: 'draft' } : s));
  };

  // Filter by tab
  let filtered = submissions;
  if (activeTab !== 'all') {
    if (activeTab === 'submitted') {
      filtered = filtered.filter(s => s.status === 'submitted' || s.status === 'under_review');
    } else {
      filtered = filtered.filter(s => s.status === activeTab);
    }
  }

  // Counts for tabs
  const counts: Record<string, number> = {
    all: submissions.length,
    draft: submissions.filter(s => s.status === 'draft').length,
    submitted: submissions.filter(s => s.status === 'submitted' || s.status === 'under_review').length,
    scored: submissions.filter(s => s.status === 'scored').length,
    winner: submissions.filter(s => s.status === 'winner').length,
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 sm:p-8 lg:p-10">
      <div className="max-w-[1200px] mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase mb-2">
            Submission Tracker
          </p>
          <h1 className="text-[22px] sm:text-[26px] font-semibold text-white tracking-[-0.02em] mb-1">
            Submissions
          </h1>
          <p className="text-[13px] text-white/35 font-light">
            Track all your competition entries
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1 mb-6 border-b border-white/[0.06] overflow-x-auto">
          {TABS.map(t => (
            <button
              key={t.value}
              onClick={() => setActiveTab(t.value)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-200 border-b-2 -mb-px ${
                activeTab === t.value
                  ? 'border-[#EBFA13] text-white'
                  : 'border-transparent text-white/35 hover:text-white/60'
              }`}
            >
              {t.label}
              {counts[t.value] > 0 && (
                <span className={`inline-flex items-center justify-center min-w-[18px] h-[18px] rounded-full px-1 text-[9px] font-mono ${
                  activeTab === t.value ? 'bg-[#EBFA13]/20 text-[#EBFA13]' : 'bg-white/[0.06] text-white/25'
                }`}>
                  {counts[t.value]}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Table header (desktop) */}
        {!loading && filtered.length > 0 && (
          <div className="hidden sm:flex items-center gap-4 px-4 py-2 mb-1">
            <div className="w-10 shrink-0" />
            <div className="flex-1">
              <span className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase">Competition / Submission</span>
            </div>
            <div className="shrink-0 w-20 text-center">
              <span className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase">Status</span>
            </div>
            <div className="shrink-0 w-14 text-right">
              <span className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase">Score</span>
            </div>
            <div className="shrink-0 w-24 text-right">
              <span className="font-mono text-[9px] tracking-[0.22em] text-white/25 uppercase">Date</span>
            </div>
            <div className="shrink-0 w-[76px]" />
          </div>
        )}

        {/* List container */}
        <div className="rounded-xl border border-white/[0.06] bg-[#111111] overflow-hidden">
          {/* Loading skeletons */}
          {loading && (
            <>
              {Array.from({ length: 5 }).map((_, i) => (
                <RowSkeleton key={i} />
              ))}
            </>
          )}

          {/* Submission rows */}
          {!loading && filtered.length > 0 && filtered.map(sub => (
            <SubmissionRow key={sub.id} sub={sub} onWithdraw={handleWithdraw} />
          ))}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-14 w-14 rounded-full border border-white/[0.06] flex items-center justify-center mb-5">
                <EmptyIcon />
              </div>
              <p className="text-white/50 text-[14px] font-medium mb-1">
                {activeTab === 'all' ? 'No submissions yet' : `No ${activeTab} submissions`}
              </p>
              <p className="text-white/25 text-[12px] font-light mb-5">
                {activeTab === 'all'
                  ? 'Start by entering a competition from the Competitions page'
                  : 'Try selecting a different filter tab'}
              </p>
              {activeTab === 'all' && (
                <a
                  href="/dashboard/competitions"
                  className="inline-flex items-center gap-2 bg-[#EBFA13] hover:bg-[#d4e211] text-black text-[11px] font-semibold tracking-[0.06em] px-5 py-2.5 rounded-lg transition-all duration-200"
                >
                  Browse Competitions
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
