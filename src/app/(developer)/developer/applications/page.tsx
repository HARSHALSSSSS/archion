'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';

interface Application {
  id: string;
  user: { name: string; email: string; avatarUrl: string | null };
  specializations: string | string[] | null;
  qualityScore: number;
  bio: string;
  yearsExperience: number;
  status: 'pending' | 'shortlisted' | 'rejected' | 'hired';
}

export default function DeveloperApplicationsPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetch('/api/architects')
      .then(r => r.ok ? r.json() : { architects: [] })
      .then(d => {
        const archs = Array.isArray(d) ? d : d.architects || [];
        setApplications(archs.map((a: Application) => ({ ...a, status: 'pending' as const })));
      })
      .finally(() => setLoading(false));
  }, [user]);

  const [activeTab, setActiveTab] = useState<'pending' | 'shortlisted' | 'rejected' | 'hired'>('pending');

  const handleAction = (id: string, action: 'shortlisted' | 'rejected' | 'hired') => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status: action } : a));
  };

  const filtered = applications.filter(a => a.status === activeTab);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse h-8 w-56 rounded bg-white/[0.06]" />
        <div className="space-y-3">{[0,1,2].map(i => <div key={i} className="bg-[#111111] border border-white/[0.10] rounded-xl h-24 animate-pulse" />)}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">Applications</h1>
        <p className="font-mono text-[11px] text-white/45 mt-1">Review and manage architect applications</p>
      </div>

      <div className="flex gap-2 border-b border-white/[0.10] pb-0">
        {(['pending', 'shortlisted', 'hired', 'rejected'] as const).map(tab => {
          const count = applications.filter(a => a.status === tab).length;
          return (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2.5 text-[12px] font-medium transition-all border-b-2 -mb-px ${activeTab === tab ? 'border-[#FFFFFF] text-white' : 'border-transparent text-white/50 hover:text-white/70'}`}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)} <span className="text-white/40 ml-1">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {filtered.length ? filtered.map(app => (
          <div key={app.id} className="bg-[#111111] border border-white/[0.10] rounded-xl p-5 hover:border-white/[0.10] transition-all">
            <div className="flex items-start gap-4">
              {app.user.avatarUrl ? (
                <img src={app.user.avatarUrl} alt="" className="h-12 w-12 rounded-full object-cover" />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-[14px] font-bold text-white">{app.user.name?.charAt(0)}</span>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <p className="text-[15px] font-medium text-white">{app.user.name}</p>
                  <span className="font-mono text-[10px] text-white/40">{app.user.email}</span>
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[11px] text-white/50">{app.yearsExperience ? `${app.yearsExperience} yrs experience` : 'Architect'}</span>
                  <span className="text-[11px] text-[#FFFFFF] font-mono">Score: {app.qualityScore ?? 0}</span>
                </div>
                {app.specializations && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {(typeof app.specializations === 'string' ? app.specializations.split(',').map(s => s.trim()).filter(Boolean) : Array.isArray(app.specializations) ? app.specializations : []).map(s => (
                      <span key={s} className="rounded-full bg-white/[0.04] border border-white/[0.12] px-2 py-0.5 text-[9px] text-white/55 uppercase tracking-[0.1em]">{s}</span>
                    ))}
                  </div>
                )}
                {app.bio && <p className="text-[12px] text-white/45 line-clamp-2">{app.bio}</p>}
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                {activeTab === 'pending' && (
                  <>
                    <button onClick={() => handleAction(app.id, 'shortlisted')} className="rounded-lg bg-[#FFFFFF]/10 border border-[#FFFFFF]/20 px-4 py-1.5 text-[11px] text-[#FFFFFF] font-semibold hover:bg-[#FFFFFF]/20 transition-all">Shortlist</button>
                    <button onClick={() => handleAction(app.id, 'rejected')} className="rounded-lg bg-white/[0.03] border border-white/[0.12] px-4 py-1.5 text-[11px] text-white/50 hover:text-white/70 transition-all">Decline</button>
                  </>
                )}
                {activeTab === 'shortlisted' && (
                  <button onClick={() => handleAction(app.id, 'hired')} className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 text-[11px] text-emerald-400 font-semibold hover:bg-emerald-500/20 transition-all">Hire</button>
                )}
                {activeTab === 'hired' && (
                  <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] text-emerald-400 font-semibold">Hired</span>
                )}
                {activeTab === 'rejected' && (
                  <button onClick={() => handleAction(app.id, 'pending')} className="rounded-lg bg-white/[0.03] border border-white/[0.12] px-4 py-1.5 text-[11px] text-white/50 hover:text-white/70 transition-all">Reconsider</button>
                )}
              </div>
            </div>
          </div>
        )) : (
          <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-12 text-center">
            <p className="text-white/40 text-sm">No {activeTab} applications.</p>
          </div>
        )}
      </div>
    </div>
  );
}
