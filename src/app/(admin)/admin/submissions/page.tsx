'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';

export default function AdminSubmissionsPage() {
  const { user, loading: authLoading } = useAuth();
  const [submissions, setSubmissions] = useState<Array<{ id: string; title: string | null; status: string; user: { name: string }; competition: { title: string }; submittedAt: string | null }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/submissions?userId=${user.id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to load submissions');
        return r.json();
      })
      .then(data => { if (Array.isArray(data)) setSubmissions(data); })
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
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Submissions</h1>
        <p className="text-[13px] text-white/30 mt-1">Review and manage platform submissions</p>
      </div>

      {submissions.length === 0 ? (
        <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-12 text-center">
          <p className="text-white/30 text-[14px] mb-2">No submissions yet</p>
          <p className="text-white/20 text-[12px]">Submissions will appear here as architects submit entries.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-white/[0.04] overflow-hidden">
          <div className="grid grid-cols-[1fr_1fr_100px] gap-2 px-5 py-3 bg-white/[0.02] border-b border-white/[0.04]">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">Title</span>
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">Competition</span>
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">Status</span>
          </div>
          {submissions.map((sub) => (
            <div key={sub.id} className="grid grid-cols-[1fr_1fr_100px] gap-2 px-5 py-3 border-b border-white/[0.04] last:border-b-0">
              <span className="text-[13px] text-white/70 truncate">{sub.title || 'Untitled'}</span>
              <span className="text-[13px] text-white/40 truncate">{sub.competition?.title}</span>
              <span className={`inline-flex self-center rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] w-fit ${
                sub.status === 'submitted' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                sub.status === 'draft' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                'bg-white/[0.06] border-white/[0.08] text-white/40'
              }`}>
                {sub.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
