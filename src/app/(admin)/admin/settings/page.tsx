'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/auth';

/* ═══════════════════════════════════════════════════
   TOGGLE (same styling as architect settings)
   ═══════════════════════════════════════════════════ */

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200"
      style={{ backgroundColor: checked ? '#FFFFFF' : 'rgba(255,255,255,0.1)' }}
    >
      <span
        className="inline-block h-[16px] w-[16px] rounded-full bg-white shadow-sm transition-transform duration-200"
        style={{ transform: checked ? 'translateX(20px)' : 'translateX(3px)' }}
      />
    </button>
  );
}

/* ═══════════════════════════════════════════════════
   SVG ICONS
   ═══════════════════════════════════════════════════ */

function SignOutIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M5.5 12.5H3a1 1 0 01-1-1v-9a1 1 0 011-1h2.5M9.5 10l2.5-3-2.5-3M12 7H5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Spinner({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   FEATURE FLAGS
   ═══════════════════════════════════════════════════ */

interface FeatureFlag {
  key: string;
  label: string;
  description: string;
}

const FEATURE_FLAGS: FeatureFlag[] = [
  {
    key: 'aiFeedback',
    label: 'AI Feedback',
    description: 'Enable AI-powered submission feedback for architects. Uses GPT-4 analysis on submitted boards and descriptions.',
  },
  {
    key: 'smartMatching',
    label: 'Smart Matching',
    description: 'Automatically match architects to competitions based on their portfolio, specializations, and past performance.',
  },
  {
    key: 'developerTools',
    label: 'Developer Tools',
    description: 'Enable advanced developer tools for architect screening, portfolio analysis, and hiring workflows.',
  },
  {
    key: 'competitionScraper',
    label: 'Competition Scraper',
    description: 'Enable automatic aggregation of competitions from external sources. Runs on configured scrape intervals.',
  },
];

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function AdminSettingsPage() {
  const { user, loading: authLoading, signOut } = useAuth();

  const [flags, setFlags] = useState<Record<string, boolean>>({
    aiFeedback: true,
    smartMatching: true,
    developerTools: false,
    competitionScraper: true,
  });

  const toggleFlag = (key: string) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSignOut = () => {
    signOut();
    window.location.href = '/';
  };

  /* Loading state */
  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner />
          <span className="text-[12px] text-white/45">Loading settings...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-[13px] text-white/60">Please sign in to access settings.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-8 lg:px-10 lg:py-10">
      {/* Header */}
      <div className="mb-10">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-2">
          Admin
        </p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
          Settings
        </h1>
      </div>

      <div className="max-w-[640px] space-y-6">
        {/* Platform Info */}
        <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6 lg:p-8">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-6">
            Platform Configuration
          </p>

          <div className="flex flex-col gap-5">
            {/* Platform Name */}
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-white/70">
                Platform Name
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value="Archion"
                  readOnly
                  className="w-full rounded-lg border border-white/[0.05] bg-white/[0.02] px-4 py-2.5 text-[13px] text-white/60 cursor-not-allowed outline-none"
                />
                <span className="shrink-0 rounded-md border border-white/[0.10] bg-white/[0.03] px-2.5 py-1 text-[10px] font-mono text-white/40">
                  Read-only
                </span>
              </div>
            </div>

            {/* Support Email */}
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-white/70">
                Support Email
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="email"
                  value="support@archion.com"
                  readOnly
                  className="w-full rounded-lg border border-white/[0.05] bg-white/[0.02] px-4 py-2.5 text-[13px] text-white/60 cursor-not-allowed outline-none"
                />
                <span className="shrink-0 rounded-md border border-white/[0.10] bg-white/[0.03] px-2.5 py-1 text-[10px] font-mono text-white/40">
                  Read-only
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Flags */}
        <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6 lg:p-8">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-2">
            Feature Flags
          </p>
          <p className="text-[12px] text-white/50 mb-8">
            Enable or disable platform features globally.
          </p>

          <div className="flex flex-col divide-y divide-white/[0.06]">
            {FEATURE_FLAGS.map((flag) => (
              <div key={flag.key} className="flex items-center justify-between py-5 first:pt-0 last:pb-0">
                <div className="pr-6">
                  <h4 className="text-[13px] font-medium text-white mb-1">
                    {flag.label}
                  </h4>
                  <p className="text-[11px] text-white/45 leading-[1.5]">
                    {flag.description}
                  </p>
                </div>
                <Toggle
                  checked={flags[flag.key] ?? false}
                  onChange={() => toggleFlag(flag.key)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Sign Out */}
        <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className="text-[15px] font-semibold text-white mb-1">
                Sign Out
              </h4>
              <p className="text-[12px] text-white/50 leading-[1.6]">
                Sign out of the admin panel on this device.
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-[12px] font-medium text-white/80 transition-all hover:border-white/[0.2] hover:text-white"
            >
              <SignOutIcon />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
