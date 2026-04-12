'use client';

import { useAuth } from '@/lib/auth';
import { useState } from 'react';

export default function DeveloperSettingsPage() {
  const { user, signOut } = useAuth();
  const [notifications, setNotifications] = useState({
    newSubmissions: true,
    applicationUpdates: true,
    projectMilestones: true,
    weeklyDigest: false,
  });

  const toggle = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8 max-w-2xl">
      <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">Settings</h1>

      {/* Account Info */}
      <section className="bg-[#111111] border border-white/[0.10] rounded-xl p-6 space-y-4">
        <h2 className="text-[15px] font-semibold text-white">Developer Account</h2>
        <div className="flex items-center gap-4 p-4 rounded-lg bg-white/[0.02] border border-white/[0.12]">
          {user?.avatarUrl ? (
            <img src={user.avatarUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[12px] font-bold text-white">{user?.name?.charAt(0) || '?'}</span>
          )}
          <div className="flex-1">
            <p className="text-[13px] text-white/85 font-medium">{user?.name}</p>
            <p className="text-[11px] text-white/45">{user?.email}</p>
          </div>
          <span className="rounded-md px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em]" style={{ backgroundColor: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>Developer</span>
        </div>
      </section>

      {/* Notifications */}
      <section className="bg-[#111111] border border-white/[0.10] rounded-xl p-6 space-y-4">
        <h2 className="text-[15px] font-semibold text-white">Notifications</h2>
        {[
          { key: 'newSubmissions' as const, label: 'New Submissions', desc: 'Get notified when architects submit to competitions' },
          { key: 'applicationUpdates' as const, label: 'Application Updates', desc: 'Updates on architect applications you are reviewing' },
          { key: 'projectMilestones' as const, label: 'Project Milestones', desc: 'Milestone completions on active projects' },
          { key: 'weeklyDigest' as const, label: 'Weekly Digest', desc: 'Summary of platform activity and new architects' },
        ].map(item => (
          <div key={item.key} className="flex items-center justify-between py-3 border-b border-white/[0.12] last:border-0">
            <div>
              <p className="text-[13px] text-white/85">{item.label}</p>
              <p className="text-[11px] text-white/45">{item.desc}</p>
            </div>
            <button onClick={() => toggle(item.key)} className={`relative w-10 h-5 rounded-full transition-colors ${notifications[item.key] ? 'bg-[#FFFFFF]' : 'bg-white/[0.08]'}`}>
              <span className={`absolute top-0.5 h-4 w-4 rounded-full transition-transform ${notifications[item.key] ? 'translate-x-5 bg-black' : 'translate-x-0.5 bg-white/40'}`} />
            </button>
          </div>
        ))}
      </section>

      {/* Danger Zone */}
      <section className="bg-[#111111] border border-red-500/10 rounded-xl p-6 space-y-4">
        <h2 className="text-[15px] font-semibold text-red-400">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] text-white/85">Sign Out</p>
            <p className="text-[11px] text-white/45">End your current session</p>
          </div>
          <button onClick={() => { signOut(); window.location.href = '/'; }} className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-[12px] text-red-400 hover:bg-red-500/20 transition-all">
            Sign Out
          </button>
        </div>
      </section>
    </div>
  );
}
