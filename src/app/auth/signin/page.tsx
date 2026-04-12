'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

const SIGN_IN_ROLES = [
  { id: 'architect', label: 'Architect', desc: 'Enter competitions and submit designs', color: '#22d3ee',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg> },
  { id: 'client', label: 'Client', desc: 'Launch competitions and hire architects', color: '#a78bfa',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg> },
  { id: 'developer', label: 'Developer', desc: 'Browse architects and hire talent', color: '#f59e0b',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> },
  { id: 'admin', label: 'Admin', desc: 'Manage platform and users', color: '#ef4444',
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
];

export default function SignInPage() {
  const auth = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('architect');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError('Please enter your email'); return; }
    setError('');
    setLoading(true);
    try {
      const user = await auth.signIn(email.trim(), role);
      if (user) {
        if (user.role === 'admin') router.push('/admin');
        else if (user.role === 'client') router.push('/client');
        else if (user.role === 'developer') router.push('/developer');
        else router.push('/dashboard');
      } else {
        setError('Account not found. Try one of the demo accounts below.');
      }
    } catch { setError('Something went wrong.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="flex min-h-screen bg-black">
      {/* ═══ LEFT: Video Background Panel ═══ */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-black">
        {/* Background video */}
        <video
          autoPlay muted loop playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ willChange: 'transform', transform: 'translateZ(0)' }}
        >
          <source src="https://res.cloudinary.com/draxyhehv/video/upload/w_auto,f_auto,q_auto:best/061881357-building-house-hip-roof-3d-ani-ezremove_1_pg3dcj.mp4" type="video/mp4" />
        </video>

        {/* Minimal overlay — keep video bright */}
        <div className="absolute inset-0 bg-black/15" />

        {/* Center text — exactly in the middle */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="flex flex-col items-center text-center">
            <span className="text-white text-[14px] font-semibold uppercase tracking-[0.35em] mb-5 drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]">
              ARCHION
            </span>
            <h2 className="font-serif text-white text-[42px] leading-[1.1] tracking-[-0.02em] drop-shadow-[0_2px_30px_rgba(0,0,0,0.8)]" style={{ fontStyle: 'italic', fontWeight: 300 }}>
              Where Design<br />Competes To Be Built
            </h2>
          </div>
        </div>

        {/* Bottom stats */}
        <div className="absolute bottom-0 left-0 right-0 p-10 z-10 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex gap-8">
            {[
              { value: '42', label: 'Active Competitions' },
              { value: '10K+', label: 'Architects' },
              { value: '120+', label: 'Countries' },
            ].map(s => (
              <div key={s.label} className="flex flex-col gap-0.5">
                <span className="font-mono text-[20px] text-white/85 font-light tracking-tight">{s.value}</span>
                <span className="font-mono text-[8px] text-white/50 uppercase tracking-[0.15em]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ RIGHT: Sign In Form ═══ */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 bg-[#0a0a0a]">
        <div className="w-full max-w-[380px]">
          {/* Logo (mobile only on small, always shown) */}
          <div className="mb-10">
            <span className="text-white text-[11px] font-semibold uppercase tracking-[0.25em]">ARCHION</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-white text-[32px] leading-[1.1] tracking-[-0.02em] mb-2" style={{ fontStyle: 'italic' }}>
            Welcome back
          </h1>
          <p className="text-white/55 text-[14px] font-light mb-6">
            Choose your role and sign in
          </p>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-2.5 mb-6">
            {SIGN_IN_ROLES.map(r => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                className={`flex items-center gap-3 rounded-xl border p-3 transition-all text-left ${
                  role === r.id
                    ? 'border-[#FFFFFF]/40 bg-[#FFFFFF]/[0.04]'
                    : 'border-white/[0.10] bg-white/[0.01] hover:border-white/[0.12] hover:bg-white/[0.02]'
                }`}
              >
                <span className="shrink-0" style={{ color: role === r.id ? r.color : 'rgba(255,255,255,0.3)' }}>{r.icon}</span>
                <div className="min-w-0">
                  <p className={`text-[12px] font-semibold ${role === r.id ? 'text-white' : 'text-white/70'}`}>{r.label}</p>
                  <p className="text-[9px] text-white/45 leading-tight truncate">{r.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Google button (disabled) */}
          <button disabled className="relative w-full flex items-center justify-center gap-3 rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-[13px] text-white/60 transition-all hover:bg-white/[0.05] mb-5 cursor-not-allowed">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
            <span className="absolute right-3 rounded-full bg-white/[0.06] px-2 py-0.5 text-[9px] font-mono text-white/45 uppercase tracking-wider">Soon</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-[11px] text-white/40 font-mono uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-[11px] text-white/60 font-medium mb-1.5 tracking-wide">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                placeholder="you@practice.com"
                className="w-full bg-[#141414] border border-white/[0.12] rounded-xl px-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFFFFF]/40 focus:ring-1 focus:ring-[#FFFFFF]/10 transition-all"
                autoFocus
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-3 py-2">
                <p className="text-[12px] text-red-400">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] hover:bg-[#E5E5E5] text-black text-[13px] font-semibold tracking-[0.02em] py-3 transition-all disabled:opacity-50"
            >
              {loading ? (
                <span className="h-4 w-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              ) : 'Sign In'}
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-6 rounded-lg border border-white/[0.12] bg-white/[0.01] px-4 py-3">
            <p className="text-[11px] text-white/45 leading-relaxed">
              Demo: Enter any email to sign in. New accounts are created automatically with the selected role.
            </p>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-[13px] text-white/50">
              Don&apos;t have an account?{' '}
              <a href="/auth/signup" className="text-white/80 hover:text-white transition-colors">Create one</a>
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
