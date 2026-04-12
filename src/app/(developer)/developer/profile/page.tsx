'use client';

import { useAuth } from '@/lib/auth';

export default function DeveloperProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">Developer Profile</h1>

      <div className="bg-[#111111] border border-white/[0.10] rounded-xl p-6">
        <div className="flex items-center gap-4 mb-6">
          {user?.avatarUrl ? (
            <img src={user.avatarUrl} alt="" className="h-16 w-16 rounded-full object-cover" />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[22px] font-bold text-white">
              {user?.name?.charAt(0) || '?'}
            </span>
          )}
          <div>
            <p className="text-[18px] text-white font-medium">{user?.name || 'Developer'}</p>
            <p className="text-[13px] text-white/50">{user?.email}</p>
            <span className="inline-flex items-center mt-1 rounded-md px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em]" style={{ backgroundColor: 'rgba(245,158,11,0.1)', color: '#f59e0b' }}>
              Developer
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-[11px] text-white/55 font-medium mb-1.5 uppercase tracking-wider">Company / Organization</label>
            <input type="text" placeholder="Your company name" className="w-full bg-[#0d0d0d] border border-white/[0.12] rounded-lg px-4 py-3 text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#FFFFFF]/40" />
          </div>
          <div>
            <label className="block text-[11px] text-white/55 font-medium mb-1.5 uppercase tracking-wider">Bio</label>
            <textarea rows={3} placeholder="Tell architects about your projects and what you're looking for..." className="w-full bg-[#0d0d0d] border border-white/[0.12] rounded-lg px-4 py-3 text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#FFFFFF]/40 resize-none" />
          </div>
          <div>
            <label className="block text-[11px] text-white/55 font-medium mb-1.5 uppercase tracking-wider">Location</label>
            <input type="text" placeholder="City, Country" className="w-full bg-[#0d0d0d] border border-white/[0.12] rounded-lg px-4 py-3 text-[14px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#FFFFFF]/40" />
          </div>
          <button className="rounded-lg bg-[#FFFFFF] hover:bg-[#E5E5E5] text-black text-[13px] font-semibold px-6 py-2.5 transition-all">
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
