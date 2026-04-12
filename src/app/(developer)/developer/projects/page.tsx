'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';

interface Commission {
  id: string;
  title: string;
  status: string;
  budget: number;
  createdAt: string;
  architect: { user: { name: string } } | null;
  client: { user: { name: string } } | null;
  milestones: { id: string; title: string; status: string }[];
}

export default function DeveloperProjectsPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Commission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/commissions?userId=${user.id}`)
      .then(r => r.ok ? r.json() : [])
      .then(d => setProjects(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse h-8 w-48 rounded bg-white/[0.06]" />
        <div className="space-y-3">{[0,1,2].map(i => <div key={i} className="bg-[#111111] border border-white/[0.10] rounded-xl h-32 animate-pulse" />)}</div>
      </div>
    );
  }

  const statusColor: Record<string, string> = {
    active: 'bg-emerald-500/20 text-emerald-400',
    pending: 'bg-amber-500/20 text-amber-400',
    completed: 'bg-[#FFFFFF]/20 text-[#FFFFFF]',
    cancelled: 'bg-red-500/20 text-red-400',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">Projects</h1>
        <p className="font-mono text-[11px] text-white/45 mt-1">Active commissions and project tracking</p>
      </div>

      {projects.length ? (
        <div className="space-y-4">
          {projects.map(p => {
            const completedMilestones = p.milestones?.filter(m => m.status === 'completed').length || 0;
            const totalMilestones = p.milestones?.length || 0;
            const pct = totalMilestones ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
            return (
              <div key={p.id} className="bg-[#111111] border border-white/[0.10] rounded-xl p-6 hover:border-white/[0.10] transition-all">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-[16px] font-medium text-white mb-1">{p.title}</h3>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-white/50">Architect: {p.architect?.user?.name || 'Unassigned'}</span>
                      {p.budget > 0 && <span className="font-mono text-[11px] text-[#FFFFFF]">${p.budget.toLocaleString()}</span>}
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${statusColor[p.status] ?? 'bg-white/10 text-white/60'}`}>
                    {p.status}
                  </span>
                </div>
                {totalMilestones > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-white/45">{completedMilestones}/{totalMilestones} milestones</span>
                      <span className="font-mono text-[10px] text-white/45">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <div className="h-full rounded-full bg-[#FFFFFF] transition-all duration-700" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-16 text-center">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="mx-auto mb-4 text-white/25"><rect x="2" y="3" width="20" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M8 7h8M8 11h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          <p className="text-white/45 text-sm mb-1">No active projects yet</p>
          <p className="text-white/30 text-[12px]">Projects will appear here once you hire architects through the platform.</p>
        </div>
      )}
    </div>
  );
}
