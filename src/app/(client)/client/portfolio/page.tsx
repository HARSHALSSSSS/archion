'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';

export default function ClientPortfolioPage() {
  const { user, loading: authLoading } = useAuth();
  const [projects, setProjects] = useState<Array<{ id: string; title: string; description: string | null; location: string | null; yearCompleted: number | null }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    fetch(`/api/portfolio?userId=${user.id}`)
      .then(r => r.ok ? r.json() : [])
      .then(data => { if (Array.isArray(data)) setProjects(data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-6 w-6 border-2 border-white/10 border-t-[#EBFA13] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Portfolio</h1>
        <p className="text-[13px] text-white/30 mt-1">Showcase your organization&apos;s completed projects</p>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-12 text-center">
          <p className="text-white/30 text-[14px] mb-2">No projects yet</p>
          <p className="text-white/20 text-[12px]">Add completed projects to build your portfolio.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <div key={p.id} className="rounded-xl border border-white/[0.06] bg-[#111111] p-5">
              <p className="text-[14px] font-medium text-white mb-1">{p.title}</p>
              {p.description && <p className="text-[12px] text-white/30 line-clamp-2">{p.description}</p>}
              <div className="flex items-center gap-3 mt-3 text-[11px] text-white/20">
                {p.location && <span>{p.location}</span>}
                {p.yearCompleted && <span>{p.yearCompleted}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
