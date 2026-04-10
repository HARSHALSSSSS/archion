'use client';

import { useState, useEffect, useCallback } from 'react';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface Milestone {
  id: string;
  title: string;
  description: string;
  phase: string;
  amount: number;
  status: string;
  dueDate: string | null;
  submittedAt: string | null;
  approvedAt: string | null;
  paidAt: string | null;
  sortOrder: number;
}

interface Commission {
  id: string;
  status: string;
  contractUrl: string | null;
  contractSignedAt: string | null;
  totalValue: number;
  currency: string;
  archionFeePercent: number;
  escrowBalance: number;
  startedAt: string | null;
  competition: { title: string; slug: string; type: string };
  submission: { title: string; description: string };
  milestones: Milestone[];
}

interface CommissionDetailProps {
  userId: string;
  userRole: 'architect' | 'client';
}

/* ═══════════════════════════════════════════════════
   STATUS CONFIG
   ═══════════════════════════════════════════════════ */

const MILESTONE_STATUS_STYLES: Record<string, string> = {
  pending: 'bg-white/10 text-white/40',
  in_progress: 'bg-blue-500/20 text-blue-400',
  submitted: 'bg-amber-500/20 text-amber-400',
  approved: 'bg-[#EBFA13]/20 text-[#EBFA13]',
  paid: 'bg-emerald-500/20 text-emerald-400',
  revision_requested: 'bg-red-500/20 text-red-400',
};

const MILESTONE_DOT_COLORS: Record<string, string> = {
  pending: 'bg-white/20',
  in_progress: 'bg-blue-400',
  submitted: 'bg-amber-400',
  approved: 'bg-[#EBFA13]',
  paid: 'bg-emerald-400',
  revision_requested: 'bg-red-400',
};

const COMMISSION_STATUS_STYLES: Record<string, string> = {
  draft: 'bg-white/10 text-white/40',
  active: 'bg-blue-500/20 text-blue-400',
  in_progress: 'bg-blue-500/20 text-blue-400',
  completed: 'bg-emerald-500/20 text-emerald-400',
  cancelled: 'bg-red-500/20 text-red-400',
};

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function IconContract() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V5L9 1Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M9 1v4h4" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M6 8h4M6 11h2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

function IconEscrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M2 7h12" stroke="currentColor" strokeWidth="1.2"/>
      <path d="M5 10h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1.5" y="2.5" width="11" height="10" rx="1.5" stroke="currentColor" strokeWidth="1"/>
      <path d="M1.5 5.5h11M4.5 1v2M9.5 1v2" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

function IconMessage() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 9a1 1 0 0 1-1 1H4l-2 2V3a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v6Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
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

function IconCheck() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2.5 6.5L5 9l4.5-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '--';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatStatusLabel(status: string): string {
  return status.replace(/_/g, ' ');
}

/* ═══════════════════════════════════════════════════
   SKELETON COMPONENTS
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

function MilestoneSkeleton() {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <Skeleton className="w-3 h-3 rounded-full" />
        <Skeleton className="w-0.5 h-20 mt-2 rounded-full" />
      </div>
      <div className="flex-1 bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-40" />
      </div>
    </div>
  );
}

function SummarySkeleton() {
  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 space-y-4">
      <Skeleton className="h-4 w-32" />
      <Skeleton className="h-8 w-24" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-3 w-36" />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MILESTONE CARD
   ═══════════════════════════════════════════════════ */

function MilestoneCard({
  milestone,
  userRole,
  isActive,
  isLast,
  onAction,
  actionLoading,
}: {
  milestone: Milestone;
  userRole: 'architect' | 'client';
  isActive: boolean;
  isLast: boolean;
  onAction: (milestoneId: string, action: string) => void;
  actionLoading: string | null;
}) {
  const statusStyle = MILESTONE_STATUS_STYLES[milestone.status] ?? MILESTONE_STATUS_STYLES.pending;
  const dotColor = MILESTONE_DOT_COLORS[milestone.status] ?? MILESTONE_DOT_COLORS.pending;
  const isCompleted = milestone.status === 'paid';
  const isBusy = actionLoading === milestone.id;

  return (
    <div className="flex gap-4 relative">
      {/* Timeline connector */}
      <div className="flex flex-col items-center shrink-0 w-4">
        {/* Dot */}
        <div className={`w-3 h-3 rounded-full mt-6 border-2 border-[#0a0a0a] ${dotColor} ${isActive ? 'ring-2 ring-[#EBFA13]/30' : ''}`} />
        {/* Vertical line */}
        {!isLast && (
          <div className="w-[2px] flex-1 mt-1 bg-white/[0.06]" />
        )}
      </div>

      {/* Card */}
      <div
        className={`flex-1 bg-[#111111] border rounded-xl p-5 mb-3 transition-colors ${
          isActive
            ? 'border-l-2 border-l-[#EBFA13] border-t-white/[0.06] border-r-white/[0.06] border-b-white/[0.06]'
            : 'border-white/[0.06]'
        } ${isCompleted ? 'opacity-60' : ''}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0 flex-1">
            <h4 className="text-[14px] font-medium text-white truncate">{milestone.title}</h4>
            <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/25 mt-0.5 block">
              {milestone.phase}
            </span>
          </div>
          <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] shrink-0 ${statusStyle}`}>
            {formatStatusLabel(milestone.status)}
          </span>
        </div>

        {/* Description */}
        {milestone.description && (
          <p className="text-[12px] text-white/30 leading-relaxed mb-3 line-clamp-2">
            {milestone.description}
          </p>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-4 text-[11px] text-white/25 mb-3">
          <span className="text-[#EBFA13]/80 font-medium">
            {formatCurrency(milestone.amount, 'USD')}
          </span>
          {milestone.dueDate && (
            <span className="flex items-center gap-1">
              <IconCalendar />
              {formatDate(milestone.dueDate)}
            </span>
          )}
          {milestone.submittedAt && (
            <span className="flex items-center gap-1 text-amber-400/60">
              Submitted {formatDate(milestone.submittedAt)}
            </span>
          )}
          {milestone.paidAt && (
            <span className="flex items-center gap-1 text-emerald-400/60">
              <IconCheck />
              Paid {formatDate(milestone.paidAt)}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <MilestoneActions
          milestone={milestone}
          userRole={userRole}
          onAction={onAction}
          isBusy={isBusy}
        />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MILESTONE ACTIONS (role-aware)
   ═══════════════════════════════════════════════════ */

function MilestoneActions({
  milestone,
  userRole,
  onAction,
  isBusy,
}: {
  milestone: Milestone;
  userRole: 'architect' | 'client';
  onAction: (milestoneId: string, action: string) => void;
  isBusy: boolean;
}) {
  const buttons: { label: string; action: string; variant: 'primary' | 'secondary' | 'danger' }[] = [];

  if (userRole === 'architect') {
    if (milestone.status === 'in_progress') {
      buttons.push({ label: 'Submit Deliverable', action: 'submit', variant: 'primary' });
    }
    if (milestone.status === 'revision_requested') {
      buttons.push({ label: 'Resubmit', action: 'submit', variant: 'primary' });
    }
  }

  if (userRole === 'client') {
    if (milestone.status === 'submitted') {
      buttons.push({ label: 'Approve', action: 'approve', variant: 'primary' });
      buttons.push({ label: 'Request Revision', action: 'request_revision', variant: 'danger' });
    }
    if (milestone.status === 'approved') {
      buttons.push({ label: 'Release Payment', action: 'pay', variant: 'secondary' });
    }
  }

  if (buttons.length === 0) return null;

  const variantStyles = {
    primary: 'bg-[#EBFA13] text-black hover:bg-[#d9e812]',
    secondary: 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30',
    danger: 'bg-white/[0.06] text-red-400 hover:bg-red-500/10',
  };

  return (
    <div className="flex items-center gap-2 pt-1">
      {buttons.map((btn) => (
        <button
          key={btn.action}
          onClick={() => onAction(milestone.id, btn.action)}
          disabled={isBusy}
          className={`rounded-lg px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.02em] transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${variantStyles[btn.variant]}`}
        >
          {isBusy ? (
            <span className="flex items-center gap-1.5">
              <svg className="h-3 w-3 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              Working...
            </span>
          ) : (
            btn.label
          )}
        </button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PROGRESS BAR
   ═══════════════════════════════════════════════════ */

function MilestoneProgress({ milestones }: { milestones: Milestone[] }) {
  const total = milestones.length;
  const completed = milestones.filter((m) => m.status === 'paid').length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/25">
          Milestone Progress
        </span>
        <span className="text-[11px] text-white/40">
          {completed} / {total} completed
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#EBFA13] transition-all duration-700 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SUMMARY CARD
   ═══════════════════════════════════════════════════ */

function CommissionSummaryCard({ commission }: { commission: Commission }) {
  const feeAmount = (commission.totalValue * commission.archionFeePercent) / 100;
  const netValue = commission.totalValue - feeAmount;

  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 space-y-5">
      <h3 className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
        Commission Summary
      </h3>

      {/* Total value */}
      <div className="space-y-1">
        <span className="text-[11px] text-white/30">Total Value</span>
        <p className="text-[28px] font-light text-[#EBFA13] leading-none">
          {formatCurrency(commission.totalValue, commission.currency)}
        </p>
      </div>

      {/* Key metrics */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-white/30">Escrow Balance</span>
          <span className="text-white/70 font-medium">
            {formatCurrency(commission.escrowBalance, commission.currency)}
          </span>
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-white/30">Archion Fee</span>
          <span className="text-white/50">
            {commission.archionFeePercent}% ({formatCurrency(feeAmount, commission.currency)})
          </span>
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-white/30">Net to Architect</span>
          <span className="text-white/70 font-medium">
            {formatCurrency(netValue, commission.currency)}
          </span>
        </div>

        <div className="h-px bg-white/[0.06]" />

        {/* Contract status */}
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-white/30 flex items-center gap-1.5">
            <IconContract />
            Contract
          </span>
          <span className={commission.contractSignedAt ? 'text-emerald-400' : 'text-white/30'}>
            {commission.contractSignedAt ? 'Signed' : 'Pending'}
          </span>
        </div>

        {/* Start date */}
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-white/30 flex items-center gap-1.5">
            <IconCalendar />
            Started
          </span>
          <span className="text-white/50">{formatDate(commission.startedAt)}</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   PAYMENT SUMMARY CARD
   ═══════════════════════════════════════════════════ */

function PaymentSummaryCard({ commission }: { commission: Commission }) {
  const milestones = commission.milestones;
  const totalPaid = milestones
    .filter((m) => m.status === 'paid')
    .reduce((sum, m) => sum + m.amount, 0);
  const totalRemaining = commission.totalValue - totalPaid;
  const nextMilestone = milestones.find(
    (m) => m.status !== 'paid' && m.status !== 'approved'
  );

  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 space-y-5">
      <h3 className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
        Payment Summary
      </h3>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-white/30 flex items-center gap-1.5">
            <IconEscrow />
            Total Paid
          </span>
          <span className="text-emerald-400 font-medium">
            {formatCurrency(totalPaid, commission.currency)}
          </span>
        </div>
        <div className="flex items-center justify-between text-[12px]">
          <span className="text-white/30">Remaining</span>
          <span className="text-white/70">
            {formatCurrency(totalRemaining, commission.currency)}
          </span>
        </div>
        {nextMilestone && (
          <>
            <div className="h-px bg-white/[0.06]" />
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-white/30">Next Milestone</span>
              <span className="text-[#EBFA13]/80 font-medium">
                {formatCurrency(nextMilestone.amount, commission.currency)}
              </span>
            </div>
            <p className="text-[11px] text-white/25 truncate">{nextMilestone.title}</p>
          </>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   QUICK LINKS
   ═══════════════════════════════════════════════════ */

function QuickLinksCard({ commission, userRole }: { commission: Commission; userRole: string }) {
  const messagesHref = userRole === 'architect' ? '/dashboard/messages' : '/client/messages';

  return (
    <div className="space-y-2">
      {commission.contractUrl && (
        <a
          href={commission.contractUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 hover:border-white/[0.12] transition-colors group"
        >
          <span className="flex items-center gap-2 text-[13px] text-white/70 group-hover:text-white transition-colors">
            <IconContract />
            View Contract
          </span>
          <span className="text-white/20 group-hover:text-white/40 transition-colors">
            <IconArrowRight />
          </span>
        </a>
      )}

      {!commission.contractUrl && (
        <div className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 opacity-50 cursor-not-allowed">
          <span className="flex items-center gap-2 text-[13px] text-white/40">
            <IconContract />
            Contract Not Available
          </span>
        </div>
      )}

      <a
        href={messagesHref}
        className="flex items-center justify-between bg-[#111111] border border-white/[0.06] rounded-xl px-5 py-3.5 hover:border-[#EBFA13]/30 hover:bg-[#EBFA13]/[0.03] transition-all group"
      >
        <span className="flex items-center gap-2 text-[13px] text-white/70 group-hover:text-white transition-colors">
          <IconMessage />
          Messages
        </span>
        <span className="text-white/20 group-hover:text-[#EBFA13] transition-colors">
          <IconArrowRight />
        </span>
      </a>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   COMMISSION LIST (if multiple)
   ═══════════════════════════════════════════════════ */

function CommissionListItem({
  commission,
  isSelected,
  onClick,
}: {
  commission: Commission;
  isSelected: boolean;
  onClick: () => void;
}) {
  const statusStyle = COMMISSION_STATUS_STYLES[commission.status] ?? COMMISSION_STATUS_STYLES.draft;
  const completedCount = commission.milestones.filter((m) => m.status === 'paid').length;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left bg-[#111111] border rounded-xl px-5 py-4 transition-all ${
        isSelected
          ? 'border-[#EBFA13]/40 bg-[#EBFA13]/[0.03]'
          : 'border-white/[0.06] hover:border-white/[0.12]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-medium text-white truncate">
            {commission.competition.title}
          </p>
          <p className="text-[11px] text-white/25 mt-0.5 truncate">
            {commission.submission.title}
          </p>
        </div>
        <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] shrink-0 ${statusStyle}`}>
          {formatStatusLabel(commission.status)}
        </span>
      </div>
      <div className="flex items-center gap-4 mt-2 text-[10px] text-white/20 font-mono">
        <span className="text-[#EBFA13]/70">
          {formatCurrency(commission.totalValue, commission.currency)}
        </span>
        <span>
          {completedCount}/{commission.milestones.length} milestones
        </span>
      </div>
    </button>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════ */

export default function CommissionDetail({ userId, userRole }: CommissionDetailProps) {
  const [commissions, setCommissions] = useState<Commission[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  /* ─── Fetch commissions ─── */
  useEffect(() => {
    if (!userId) return;
    setLoading(true);
    fetch(`/api/commissions?userId=${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load commissions');
        return res.json();
      })
      .then((data: Commission[]) => {
        setCommissions(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [userId]);

  /* ─── Handle milestone action ─── */
  const handleMilestoneAction = useCallback(
    async (milestoneId: string, action: string) => {
      const commission = commissions[selectedIndex];
      if (!commission) return;

      setActionLoading(milestoneId);
      try {
        const res = await fetch(`/api/commissions/${commission.id}/milestones`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ milestoneId, action, userId }),
        });

        if (!res.ok) throw new Error('Action failed');

        const updated = await res.json();

        // Update local state
        setCommissions((prev) =>
          prev.map((c, i) => {
            if (i !== selectedIndex) return c;
            return {
              ...c,
              milestones: c.milestones.map((m) =>
                m.id === milestoneId ? { ...m, ...updated } : m
              ),
            };
          })
        );
      } catch {
        // Could add toast here
      } finally {
        setActionLoading(null);
      }
    },
    [commissions, selectedIndex, userId]
  );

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

  /* ─── Loading state ─── */
  if (loading) {
    return (
      <div className="w-full max-w-[1280px] mx-auto space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-7 w-64" />
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.67fr] gap-6">
          <div className="space-y-4">
            <MilestoneSkeleton />
            <MilestoneSkeleton />
            <MilestoneSkeleton />
          </div>
          <div className="space-y-4">
            <SummarySkeleton />
            <SummarySkeleton />
          </div>
        </div>
      </div>
    );
  }

  /* ─── Empty state ─── */
  if (commissions.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-full bg-white/[0.04] flex items-center justify-center text-white/15">
            <IconContract />
          </div>
          <div className="space-y-1">
            <p className="text-[14px] text-white/50">No commissions yet</p>
            <p className="text-[12px] text-white/20 max-w-[320px]">
              {userRole === 'architect'
                ? 'Win a competition to receive your first commission from a client.'
                : 'Select a winning architect from one of your competitions to start a commission.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const commission = commissions[selectedIndex];
  const statusStyle = COMMISSION_STATUS_STYLES[commission.status] ?? COMMISSION_STATUS_STYLES.draft;

  // Determine which milestone is "active" (first non-paid non-pending)
  const activeMilestoneId = commission.milestones.find(
    (m) => m.status !== 'paid' && m.status !== 'pending'
  )?.id;

  return (
    <div className="w-full max-w-[1280px] mx-auto space-y-6">

      {/* ─── Commission selector (if multiple) ─── */}
      {commissions.length > 1 && (
        <div className="space-y-3">
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
            Your Commissions ({commissions.length})
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {commissions.map((c, i) => (
              <CommissionListItem
                key={c.id}
                commission={c}
                isSelected={i === selectedIndex}
                onClick={() => setSelectedIndex(i)}
              />
            ))}
          </div>
        </div>
      )}

      {/* ─── Header ─── */}
      <header className="space-y-2">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">
            {commission.competition.title}
          </h1>
          <span className={`inline-block rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${statusStyle}`}>
            {formatStatusLabel(commission.status)}
          </span>
        </div>
        <p className="text-[12px] text-white/25">
          {commission.submission.title}
          <span className="mx-2 text-white/10">|</span>
          <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-white/15">
            {commission.competition.type}
          </span>
        </p>
      </header>

      {/* ─── Two-column layout ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.67fr] gap-6">

        {/* LEFT: Milestone tracker */}
        <div className="space-y-5">
          {/* Progress bar */}
          <MilestoneProgress milestones={commission.milestones} />

          {/* Milestone timeline */}
          <div className="space-y-0">
            {commission.milestones.map((milestone, idx) => (
              <MilestoneCard
                key={milestone.id}
                milestone={milestone}
                userRole={userRole}
                isActive={milestone.id === activeMilestoneId}
                isLast={idx === commission.milestones.length - 1}
                onAction={handleMilestoneAction}
                actionLoading={actionLoading}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Summary + Payment + Links */}
        <div className="space-y-4">
          <CommissionSummaryCard commission={commission} />
          <PaymentSummaryCard commission={commission} />
          <QuickLinksCard commission={commission} userRole={userRole} />
        </div>
      </div>
    </div>
  );
}
