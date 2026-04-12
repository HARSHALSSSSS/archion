'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';

interface Architect {
  id: string;
  user: { name: string; email: string; avatarUrl: string | null };
  specializations: string | string[] | null;
  qualityScore: number;
  yearsExperience: number;
  bio: string;
}

export default function DeveloperArchitectsPage() {
  const { user } = useAuth();
  const [architects, setArchitects] = useState<Architect[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!user) return;
    fetch('/api/architects')
      .then(r => r.ok ? r.json() : { architects: [] })
      .then(d => setArchitects(Array.isArray(d) ? d : d.architects || []))
      .finally(() => setLoading(false));
  }, [user]);

  const filtered = architects.filter(a => {
    const specs = typeof a.specializations === 'string' ? a.specializations.split(',').map(s => s.trim()) : Array.isArray(a.specializations) ? a.specializations : [];
    const matchSearch = !search || a.user.name.toLowerCase().includes(search.toLowerCase()) || specs.some(s => s.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === 'all' || (filter === 'top' && (a.qualityScore ?? 0) >= 70) || (filter === 'experienced' && (a.yearsExperience ?? 0) >= 5);
    return matchSearch && matchFilter;
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse h-8 w-48 rounded bg-white/[0.06]" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[0,1,2,3,4,5].map(i => <div key={i} className="bg-[#111111] border border-white/[0.10] rounded-xl h-48 animate-pulse" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">Browse Architects</h1>
          <p className="font-mono text-[11px] text-white/45 mt-1">{architects.length} architects on platform</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or specialization..."
            className="bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2 text-[13px] text-white placeholder:text-white/40 w-64 focus:outline-none focus:border-[#FFFFFF]/40"
          />
          <select value={filter} onChange={e => setFilter(e.target.value)} className="bg-[#141414] border border-white/[0.12] rounded-lg px-3 py-2 text-[13px] text-white">
            <option value="all">All</option>
            <option value="top">Top Rated (70+)</option>
            <option value="experienced">Experienced (5+ yrs)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(arch => (
          <div key={arch.id} className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 hover:border-white/[0.12] transition-all group">
            <div className="flex items-center gap-3 mb-4">
              {arch.user.avatarUrl ? (
                <img src={arch.user.avatarUrl} alt="" className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-[14px] font-bold text-white">{arch.user.name?.charAt(0)}</span>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium text-white truncate">{arch.user.name}</p>
                <p className="text-[11px] text-white/50">{arch.yearsExperience ? `${arch.yearsExperience} yrs exp` : 'Architect'}</p>
              </div>
              <div className="text-center">
                <span className="inline-flex items-center justify-center h-10 w-10 rounded-lg text-[14px] font-mono font-semibold" style={{
                  backgroundColor: (arch.qualityScore ?? 0) >= 70 ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.04)',
                  color: (arch.qualityScore ?? 0) >= 70 ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                }}>
                  {arch.qualityScore ?? 0}
                </span>
              </div>
            </div>
            {arch.specializations && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {(typeof arch.specializations === 'string' ? arch.specializations.split(',').map(s => s.trim()).filter(Boolean) : Array.isArray(arch.specializations) ? arch.specializations : []).slice(0, 3).map(s => (
                  <span key={s} className="rounded-full bg-white/[0.04] border border-white/[0.12] px-2 py-0.5 text-[9px] text-white/60 uppercase tracking-[0.1em]">{s}</span>
                ))}
              </div>
            )}
            {arch.bio && <p className="text-[12px] text-white/50 line-clamp-2 mb-4">{arch.bio}</p>}
            <div className="flex gap-2">
              <a href={`/architects/${arch.id}`} className="flex-1 text-center rounded-lg bg-white/[0.04] border border-white/[0.12] px-3 py-2 text-[11px] text-white/70 hover:text-white hover:bg-white/[0.08] transition-all">View Profile</a>
              <a href={`mailto:${arch.user.email}?subject=Project Opportunity from Archion`} className="flex-1 text-center rounded-lg bg-[#FFFFFF]/10 border border-[#FFFFFF]/20 px-3 py-2 text-[11px] text-[#FFFFFF] font-semibold hover:bg-[#FFFFFF]/20 transition-all">Contact</a>
            </div>
          </div>
        ))}
      </div>

      {!filtered.length && (
        <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-12 text-center">
          <p className="text-white/45 text-sm">No architects match your criteria.</p>
        </div>
      )}
    </div>
  );
}
