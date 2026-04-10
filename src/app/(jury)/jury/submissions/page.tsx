'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';

interface JurySubmission {
  id: string;
  title: string | null;
  anonymousCode: string;
  status: string;
  competitionTitle: string;
  finalScore: number | null;
}

export default function JurySubmissionsPage() {
  const { user, loading: authLoading } = useAuth();
  const [submissions, setSubmissions] = useState<JurySubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    fetch(`/api/jury?userId=${user.id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to load submissions');
        return r.json();
      })
      .then(data => {
        const pending = data.pendingSubmissions || [];
        const scored = data.scoredSubmissions || [];
        const all = [...pending, ...scored].map((s: { id: string; title: string | null; anonymousCode: string; status: string; competition: { title: string }; finalScore: number | null }) => ({
          id: s.id,
          title: s.title,
          anonymousCode: s.anonymousCode,
          status: s.status,
          competitionTitle: s.competition?.title || '',
          finalScore: s.finalScore,
        }));
        setSubmissions(all);
      })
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
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Submissions to Review</h1>
        <p className="text-[13px] text-white/30 mt-1">Anonymized entries for evaluation</p>
      </div>

      {submissions.length === 0 ? (
        <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-12 text-center">
          <p className="text-white/30 text-[14px] mb-2">No submissions to review</p>
          <p className="text-white/20 text-[12px]">Submissions assigned for your review will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {submissions.map((sub) => (
            <div key={sub.id} className="rounded-xl border border-white/[0.06] bg-[#111111] p-5 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-[11px] text-[#EBFA13]/60">{sub.anonymousCode}</span>
                </div>
                <p className="text-[12px] text-white/30">{sub.competitionTitle}</p>
              </div>
              <div className="flex items-center gap-3">
                {sub.finalScore != null && <span className="text-[14px] font-medium text-white">{sub.finalScore.toFixed(1)}</span>}
                <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${
                  sub.status === 'scored' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                  'bg-amber-500/10 border-amber-500/20 text-amber-400'
                }`}>
                  {sub.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
