'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';

export default function ClientSubmissionsPage() {
  const { user, loading: authLoading } = useAuth();
  const [submissions, setSubmissions] = useState<Array<{ id: string; title: string; status: string; competition: { title: string; slug: string }; submittedAt: string | null }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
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
        <div className="h-6 w-6 border-2 border-white/10 border-t-[#FFFFFF] rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/60 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="text-[#FFFFFF] text-sm hover:underline">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Submissions</h1>
        <p className="text-[13px] text-white/50 mt-1">Track entries submitted to competitions</p>
      </div>

      {submissions.length === 0 ? (
        <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-12 text-center">
          <p className="text-white/50 text-[14px] mb-2">No submissions yet</p>
          <p className="text-white/40 text-[12px]">Submissions will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {submissions.map((sub) => (
            <div key={sub.id} className="rounded-xl border border-white/[0.10] bg-[#111111] p-5 flex items-center justify-between">
              <div>
                <p className="text-[14px] font-medium text-white">{sub.title || 'Untitled'}</p>
                <p className="text-[12px] text-white/50 mt-0.5">{sub.competition?.title}</p>
              </div>
              <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                sub.status === 'submitted' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                sub.status === 'draft' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' :
                'bg-white/[0.06] border-white/[0.12] text-white/60'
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
