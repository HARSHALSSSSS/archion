'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';

export default function AdminPortfolioPage() {
  const { user, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState<Array<{ id: string; title: string; user: { name: string }; location: string | null; typology: string | null }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/portfolio?userId=${user.id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to load portfolio');
        return r.json();
      })
      .then(data => { if (Array.isArray(data)) setProjects(data); })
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
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-2">Admin</p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Portfolio Projects</h1>
        <p className="text-[13px] text-white/50 mt-1">Browse portfolio projects on the platform</p>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-12 text-center">
          <p className="text-white/50 text-[14px] mb-2">No portfolio projects yet</p>
          <p className="text-white/40 text-[12px]">Projects will appear as architects build their portfolios.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.id} className="rounded-xl border border-white/[0.10] bg-[#111111] p-5">
              <p className="text-[14px] font-medium text-white mb-1">{p.title}</p>
              <div className="flex items-center gap-3 mt-3 text-[11px] text-white/40">
                {p.location && <span>{p.location}</span>}
                {p.typology && <span className="capitalize">{p.typology}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
