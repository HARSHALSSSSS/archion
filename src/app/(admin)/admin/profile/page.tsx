'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';

export default function AdminProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<{ name: string; email: string; role: string; avatarUrl: string | null; createdAt: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    fetch(`/api/profile?userId=${user.id}`)
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data) setProfile(data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-6 w-6 border-2 border-white/10 border-t-[#FFFFFF] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-2">Admin</p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Admin Profile</h1>
        <p className="text-[13px] text-white/50 mt-1">Your administrator account details</p>
      </div>

      <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6">
        <div className="flex items-center gap-4">
          {profile?.avatarUrl ? (
            <img src={profile.avatarUrl} alt={profile.name} className="h-14 w-14 rounded-full object-cover" />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-red-400 to-rose-500 text-[18px] font-bold text-white">
              {profile?.name?.charAt(0) || user?.name?.charAt(0) || '?'}
            </div>
          )}
          <div>
            <p className="text-[16px] font-semibold text-white">{profile?.name || user?.name}</p>
            <p className="text-[13px] text-white/50">{profile?.email || user?.email}</p>
            <span className="mt-1 inline-flex items-center rounded-full bg-red-500/10 border border-red-500/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-red-400">
              {profile?.role || user?.role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
