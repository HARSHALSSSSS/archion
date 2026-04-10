'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { formatDistanceToNow } from 'date-fns';

export default function AdminCommissionsPage() {
  const { user, loading: authLoading } = useAuth();
  const [commissions, setCommissions] = useState<Array<{ id: string; status: string; totalValue: number | null; currency: string; competition: { title: string }; createdAt: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/commissions?userId=${user.id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to load commissions');
        return r.json();
      })
      .then(data => { if (Array.isArray(data)) setCommissions(data); })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-6 w-6 border-2 border-white/10 border-t-[#EBFA13] rounded-full animate-spin" />
      </div>
    );
  }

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
    <div>
      <div className="mb-8">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">Admin</p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Commissions</h1>
        <p className="text-[13px] text-white/30 mt-1">All post-competition commissions on the platform</p>
      </div>

      {commissions.length === 0 ? (
        <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-12 text-center">
          <p className="text-white/30 text-[14px] mb-2">No commissions yet</p>
          <p className="text-white/20 text-[12px]">Commissions will appear when competitions result in project engagements.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {commissions.map((c) => (
            <div key={c.id} className="rounded-xl border border-white/[0.06] bg-[#111111] p-5 flex items-center justify-between">
              <div>
                <p className="text-[14px] font-medium text-white">{c.competition?.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  {c.totalValue != null && <span className="text-[12px] text-white/30">{c.currency} {c.totalValue.toLocaleString()}</span>}
                  <span className="text-[11px] text-white/20">{formatDistanceToNow(new Date(c.createdAt), { addSuffix: true })}</span>
                </div>
              </div>
              <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                c.status === 'completed' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                c.status === 'in_progress' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                'bg-white/[0.06] border-white/[0.08] text-white/40'
              }`}>
                {c.status.replace(/_/g, ' ')}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
