'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';

export default function ClientProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<{ name: string; email: string; avatarUrl: string | null; clientProfile?: { organizationName: string; organizationType: string; country: string | null; city: string | null } } | null>(null);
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
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">Profile</h1>
        <p className="text-[13px] text-white/50 mt-1">Manage your client profile and organization details</p>
      </div>

      <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6">
        <div className="flex items-center gap-4 mb-6">
          {profile?.avatarUrl ? (
            <img src={profile.avatarUrl} alt={profile.name} className="h-14 w-14 rounded-full object-cover" />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-purple-500 text-[18px] font-bold text-white">
              {profile?.name?.charAt(0) || user?.name?.charAt(0) || '?'}
            </div>
          )}
          <div>
            <p className="text-[16px] font-semibold text-white">{profile?.name || user?.name}</p>
            <p className="text-[13px] text-white/50">{profile?.email || user?.email}</p>
          </div>
        </div>

        {profile?.clientProfile && (
          <div className="grid gap-4 sm:grid-cols-2 border-t border-white/[0.10] pt-6">
            <div>
              <p className="text-[10px] font-medium text-white/45 uppercase tracking-wider mb-1">Organization</p>
              <p className="text-[14px] text-white/85">{profile.clientProfile.organizationName}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium text-white/45 uppercase tracking-wider mb-1">Type</p>
              <p className="text-[14px] text-white/85 capitalize">{profile.clientProfile.organizationType}</p>
            </div>
            {profile.clientProfile.city && (
              <div>
                <p className="text-[10px] font-medium text-white/45 uppercase tracking-wider mb-1">Location</p>
                <p className="text-[14px] text-white/85">{profile.clientProfile.city}{profile.clientProfile.country ? `, ${profile.clientProfile.country}` : ''}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
