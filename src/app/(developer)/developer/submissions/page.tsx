'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';

interface Submission {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  user: { name: string; avatarUrl: string | null };
  competition: { title: string; type: string };
}

const statusStyles: Record<string, string> = {
  submitted: 'bg-blue-500/20 text-blue-400',
  under_review: 'bg-amber-500/20 text-amber-400',
  scored: 'bg-[#FFFFFF]/20 text-[#FFFFFF]',
  shortlisted: 'bg-emerald-500/20 text-emerald-400',
  winner: 'bg-[#FFFFFF]/20 text-[#FFFFFF]',
};

export default function DeveloperSubmissionsPage() {
  const { user } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    if (!user) return;
    fetch('/api/submissions?all=true')
      .then(r => r.ok ? r.json() : [])
      .then(d => setSubmissions(Array.isArray(d) ? d : []))
      .finally(() => setLoading(false));
  }, [user]);

  const filtered = statusFilter === 'all' ? submissions : submissions.filter(s => s.status === statusFilter);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse h-8 w-48 rounded bg-white/[0.06]" />
        <div className="space-y-3">{[0,1,2,3,4].map(i => <div key={i} className="bg-[#111111] border border-white/[0.10] rounded-xl h-20 animate-pulse" />)}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">Review Submissions</h1>
          <p className="font-mono text-[11px] text-white/45 mt-1">{submissions.length} total submissions</p>
        </div>
        <div className="flex gap-2">
          {['all', 'submitted', 'under_review', 'scored', 'winner'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`rounded-lg px-3 py-1.5 text-[11px] font-medium transition-all ${statusFilter === s ? 'bg-[#FFFFFF]/10 text-[#FFFFFF] border border-[#FFFFFF]/20' : 'bg-white/[0.03] text-white/50 border border-white/[0.10] hover:text-white/70'}`}>
              {s === 'all' ? 'All' : s.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#111111] border border-white/[0.10] rounded-xl overflow-hidden">
        <div className="grid grid-cols-[1fr_1fr_120px_100px] gap-3 px-5 py-3 border-b border-white/[0.12]">
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Submission</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Competition</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45">Architect</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 text-right">Status</span>
        </div>
        {filtered.length ? filtered.map(sub => (
          <div key={sub.id} className="grid grid-cols-[1fr_1fr_120px_100px] gap-3 px-5 py-4 border-b border-white/[0.12] last:border-0 hover:bg-white/[0.02] transition-colors items-center">
            <div className="min-w-0">
              <p className="text-[13px] text-white/90 font-medium truncate">{sub.title || 'Untitled Submission'}</p>
              <p className="text-[10px] text-white/40 mt-0.5">{new Date(sub.createdAt).toLocaleDateString()}</p>
            </div>
            <p className="text-[12px] text-white/60 truncate">{sub.competition?.title || 'Unknown'}</p>
            <div className="flex items-center gap-2">
              {sub.user?.avatarUrl ? (
                <img src={sub.user.avatarUrl} alt="" className="h-5 w-5 rounded-full object-cover" />
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.08] text-[8px] text-white/60">{sub.user?.name?.charAt(0) || '?'}</span>
              )}
              <span className="text-[11px] text-white/60 truncate">{sub.user?.name || 'Unknown'}</span>
            </div>
            <span className="text-right">
              <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${statusStyles[sub.status] ?? 'bg-white/10 text-white/60'}`}>
                {sub.status?.replace(/_/g, ' ') || 'pending'}
              </span>
            </span>
          </div>
        )) : (
          <div className="px-5 py-12 text-center">
            <p className="text-white/40 text-sm">No submissions found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
