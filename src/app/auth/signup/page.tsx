'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';

const ROLES = [
  { id: 'architect', label: 'Architect', desc: 'Enter competitions and build your portfolio', color: '#22d3ee',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg> },
  { id: 'client', label: 'Client', desc: 'Launch competitions and commission architects', color: '#a78bfa',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg> },
  { id: 'developer', label: 'Developer', desc: 'Browse architects and hire top talent', color: '#f59e0b',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> },
];

export default function SignUpPage() {
  const auth = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('architect');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) { setError('Please fill in all fields'); return; }
    setError('');
    setLoading(true);
    try {
      const user = await auth.signIn(email.trim(), role, name.trim());
      if (user) {
        if (user.role === 'admin') router.push('/admin');
        else if (user.role === 'client') router.push('/client');
        else if (user.role === 'developer') router.push('/developer');
        else router.push('/dashboard');
      } else { setError('Sign up failed. Please try again.'); }
    } catch { setError('Something went wrong.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="flex min-h-screen bg-black">
      {/* ═══ LEFT: Animated Panel ═══ */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-[#030303]">
        <div className="absolute inset-0">
          <svg className="w-full h-full" viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="glow2" cx="50%" cy="40%" r="50%">
                <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="400" cy="360" r="280" fill="url(#glow2)" className="animate-[pulse_8s_ease-in-out_infinite]" />

            {/* Concentric rotating squares */}
            {[180, 140, 100, 60].map((size, i) => (
              <rect key={i} x={400 - size} y={450 - size} width={size * 2} height={size * 2}
                fill="none" stroke="white" strokeOpacity={0.03 + i * 0.01} strokeWidth="0.5"
                style={{ animation: `squareRotate ${30 + i * 8}s linear infinite ${i % 2 === 0 ? '' : 'reverse'}`, transformOrigin: '400px 450px' }}
              />
            ))}

            {/* Architectural grid */}
            {Array.from({ length: 10 }, (_, i) => (
              <g key={i}>
                <line x1={80 * i} y1="0" x2={80 * i} y2="900" stroke="white" strokeOpacity="0.025" strokeWidth="0.5" />
                <line x1="0" y1={90 * i} x2="800" y2={90 * i} stroke="white" strokeOpacity="0.025" strokeWidth="0.5" />
              </g>
            ))}

            {/* Floating triangles */}
            {[
              { x: 200, y: 250, s: 40 }, { x: 600, y: 400, s: 50 }, { x: 350, y: 700, s: 35 },
            ].map((t, i) => (
              <polygon key={i}
                points={`${t.x},${t.y - t.s} ${t.x - t.s * 0.87},${t.y + t.s * 0.5} ${t.x + t.s * 0.87},${t.y + t.s * 0.5}`}
                fill="none" stroke="white" strokeOpacity="0.05" strokeWidth="0.5"
                style={{ animation: `floatShape ${15 + i * 5}s ease-in-out infinite alternate`, transformOrigin: `${t.x}px ${t.y}px` }}
              />
            ))}
          </svg>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-10 z-10">
          <div className="flex items-center gap-2.5 mb-6">
            <svg width="18" height="20" viewBox="0 0 20 22" fill="none">
              <path d="M10 1L1 4.6V11.2C1 16.28 5.08 21.02 10 22C14.92 21.02 19 16.28 19 11.2V4.6L10 1Z" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M6.5 11l2.8 2.8L14 8" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-white text-[12px] font-semibold uppercase tracking-[0.2em]">ARCHION</span>
          </div>
          <h2 className="font-serif text-white/90 text-[28px] leading-[1.15] tracking-[-0.02em] mb-3" style={{ fontStyle: 'italic' }}>
            Join the Future of<br />Architecture Competitions
          </h2>
          <p className="text-white/50 text-[13px] font-light max-w-[360px] leading-[1.7]">
            From conceptual ideas prizes to fully commissioned realization projects. One platform for the entire competition lifecycle.
          </p>
        </div>
      </div>

      {/* ═══ RIGHT: Sign Up Form ═══ */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 bg-[#0a0a0a]">
        <div className="w-full max-w-[420px]">
          <div className="mb-10">
            <span className="text-white text-[11px] font-semibold uppercase tracking-[0.25em]">ARCHION</span>
          </div>

          <h1 className="font-serif text-white text-[32px] leading-[1.1] tracking-[-0.02em] mb-2" style={{ fontStyle: 'italic' }}>
            Create your account
          </h1>
          <p className="text-white/55 text-[14px] font-light mb-8">
            Choose your role to get started
          </p>

          {/* Role selector */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {ROLES.map(r => (
              <button
                key={r.id}
                onClick={() => setRole(r.id)}
                className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition-all ${
                  role === r.id
                    ? 'border-[#FFFFFF]/40 bg-[#FFFFFF]/[0.04]'
                    : 'border-white/[0.10] bg-white/[0.02] hover:border-white/[0.12]'
                }`}
              >
                <span className={role === r.id ? 'text-[#FFFFFF]' : 'text-white/60'}>{r.icon}</span>
                <span className={`text-[12px] font-semibold ${role === r.id ? 'text-white' : 'text-white/70'}`}>{r.label}</span>
                <span className="text-[9px] text-white/45 text-center leading-tight">{r.desc}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSignUp} className="space-y-4">
            <div>
              <label className="block text-[11px] text-white/60 font-medium mb-1.5 tracking-wide">Full name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-[#141414] border border-white/[0.12] rounded-xl px-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFFFFF]/40 focus:ring-1 focus:ring-[#FFFFFF]/10 transition-all"
              />
            </div>
            <div>
              <label className="block text-[11px] text-white/60 font-medium mb-1.5 tracking-wide">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                placeholder="you@practice.com"
                className="w-full bg-[#141414] border border-white/[0.12] rounded-xl px-4 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#FFFFFF]/40 focus:ring-1 focus:ring-[#FFFFFF]/10 transition-all"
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
              {loading ? <span className="h-4 w-4 border-2 border-black/20 border-t-black rounded-full animate-spin" /> : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-[13px] text-white/50">
              Already have an account?{' '}
              <a href="/auth/signin" className="text-white/80 hover:text-white transition-colors">Sign in</a>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes squareRotate { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes floatShape { 0% { transform: translateY(0) rotate(0deg); } 100% { transform: translateY(-15px) rotate(5deg); } }
      `}</style>
    </div>
  );
}
