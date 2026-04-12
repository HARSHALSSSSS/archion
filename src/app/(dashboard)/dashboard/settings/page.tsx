'use client';

import React, { useState, useCallback } from 'react';
import { useAuth } from '@/lib/auth';

/* ─── Types ──────────────────────────────────────────── */
interface NotificationSettings {
  competitionDeadlines: boolean;
  submissionUpdates: boolean;
  matchingCompetitions: boolean;
  platformNews: boolean;
}

/* ─── SVG Icons (inline, no lucide) ──────────────────── */
const CheckCircleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6" stroke="#FFFFFF" strokeWidth="1.2" />
    <path d="M4.5 7l1.8 1.8L9.5 5.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SignOutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M5.5 12.5H3a1 1 0 01-1-1v-9a1 1 0 011-1h2.5M9.5 10l2.5-3-2.5-3M12 7H5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2 4h10M5 4V2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5V4M11 4v7.5a1 1 0 01-1 1H4a1 1 0 01-1-1V4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1.5" y="3" width="11" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.1" />
    <path d="M1.5 4.5L7 8l5.5-3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrownIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2.5 10.5l.8-6L5.5 7l1.5-4 1.5 4 2.2-2.5.8 6h-9z" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
    <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ─── Toggle Component ───────────────────────────────── */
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

/* ─── Tier Config ────────────────────────────────────── */
const TIER_CONFIG: Record<string, { label: string; price: string; description: string; color: string }> = {
  free: {
    label: 'Free',
    price: '$0/mo',
    description: 'Browse competitions and maintain a basic profile. Upgrade to unlock unlimited entries and AI feedback.',
    color: 'white/40',
  },
  pro: {
    label: 'Pro',
    price: '$29/mo',
    description: 'Unlimited competition entries, AI submission feedback, direct client messaging, and priority matching.',
    color: '#FFFFFF',
  },
  enterprise: {
    label: 'Enterprise',
    price: 'Custom',
    description: 'Unlimited team seats, dedicated account manager, API access, and advanced reporting for your firm.',
    color: '#FFFFFF',
  },
};

/* ─── Sections Nav ───────────────────────────────────── */
const SECTIONS = ['Account', 'Subscription', 'Notifications', 'Danger Zone'] as const;
type Section = typeof SECTIONS[number];

/* ─── Component ──────────────────────────────────────── */
export default function SettingsPage() {
  const { user, loading: authLoading, signOut } = useAuth();

  const [activeSection, setActiveSection] = useState<Section>('Account');
  const [editName, setEditName] = useState('');
  const [nameInitialized, setNameInitialized] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [notifications, setNotifications] = useState<NotificationSettings>({
    competitionDeadlines: true,
    submissionUpdates: true,
    matchingCompetitions: true,
    platformNews: false,
  });

  /* Initialize name from user on first load */
  if (user && !nameInitialized) {
    setEditName(user.name || '');
    setNameInitialized(true);
  }

  const tier = (user?.subscriptionTier || 'free').toLowerCase();
  const tierInfo = TIER_CONFIG[tier] || TIER_CONFIG.free;
  const isFree = tier === 'free';

  /* Update notification */
  const updateNotification = useCallback((key: keyof NotificationSettings, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [key]: value }));
  }, []);

  /* Save name */
  const handleSaveName = async () => {
    if (!user) return;
    setSaving(true);
    setSaved(false);

    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, name: editName }),
      });
      if (!res.ok) throw new Error('Save failed');
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      // Silent fail for demo
    } finally {
      setSaving(false);
    }
  };

  /* Sign out handler */
  const handleSignOut = () => {
    signOut();
    window.location.href = '/';
  };

  /* Loading / auth states */
  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="h-5 w-5 animate-spin text-white/50" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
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
          Account
        </p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
          Settings
        </h1>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex items-center gap-1 overflow-x-auto border-b border-white/[0.10] pb-px">
        {SECTIONS.map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className={`shrink-0 px-4 py-2.5 text-[12px] font-medium transition-colors relative ${
              activeSection === section
                ? 'text-white'
                : section === 'Danger Zone'
                ? 'text-red-400/40 hover:text-red-400/60'
                : 'text-white/50 hover:text-white/70'
            }`}
          >
            {section}
            {activeSection === section && (
              <div className="absolute bottom-0 left-4 right-4 h-px bg-white" />
            )}
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════
          ACCOUNT SECTION
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Account' && (
        <div className="max-w-[640px]">
          <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6 lg:p-8">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-6">
              Account Details
            </p>

            <div className="flex flex-col gap-5">
              {/* Email (read-only) */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-medium text-white/70">
                  <span className="text-white/45"><MailIcon /></span>
                  Email
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="email"
                    value={user.email}
                    readOnly
                    className="w-full rounded-lg border border-white/[0.05] bg-white/[0.02] px-4 py-2.5 text-[13px] text-white/60 cursor-not-allowed outline-none"
                  />
                  <span className="shrink-0 rounded-md border border-white/[0.10] bg-white/[0.03] px-2.5 py-1 text-[10px] font-mono text-white/40">
                    Read-only
                  </span>
                </div>
              </div>

              {/* Name (editable) */}
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-white/70">
                  Display Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-white/[0.12] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/45 outline-none transition-colors focus:border-white/[0.2]"
                />
              </div>

              {/* Role */}
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-white/70">
                  Role
                </label>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-white/80 capitalize">
                    {user.role || 'Architect'}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.10] my-6" />

            {/* Save */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleSaveName}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FFFFFF] px-5 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-[#E5E5E5] disabled:opacity-50"
              >
                {saving ? (
                  <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                ) : (
                  'Save'
                )}
              </button>
              {saved && (
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#FFFFFF]/80">
                  <CheckCircleIcon />
                  Saved
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          SUBSCRIPTION SECTION
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Subscription' && (
        <div className="max-w-[640px]">
          {/* Current plan card */}
          <div
            className="rounded-xl border p-6 bg-[#141414]"
            style={{ borderColor: isFree ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.25)' }}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-3">
                  Current Plan
                </p>
                <div className="flex items-center gap-3">
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-white">
                    {tierInfo.label}
                  </h3>
                  {!isFree && (
                    <span
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em]"
                      style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: '#FFFFFF' }}
                    >
                      <CrownIcon />
                      Active
                    </span>
                  )}
                </div>
              </div>
              <span className="text-[22px] font-semibold tracking-[-0.03em] text-white/85">
                {tierInfo.price}
              </span>
            </div>

            <p className="text-[13px] leading-[1.7] text-white/55 font-light mb-5">
              {tierInfo.description}
            </p>

            {/* Tier indicator bar */}
            <div className="flex items-center gap-2 mb-5">
              {['free', 'pro', 'enterprise'].map((t) => (
                <div
                  key={t}
                  className="h-1 flex-1 rounded-full transition-all"
                  style={{
                    backgroundColor: t === tier ? '#FFFFFF' :
                      ['free', 'pro', 'enterprise'].indexOf(t) <= ['free', 'pro', 'enterprise'].indexOf(tier) ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.06)',
                  }}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.15em]">Free</span>
              <span className="flex-1" />
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.15em]">Pro</span>
              <span className="flex-1" />
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.15em]">Enterprise</span>
            </div>
          </div>

          {/* Upgrade CTA for Free users */}
          {isFree && (
            <div className="mt-6 rounded-xl border border-white/[0.10] bg-[#111111] p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="text-[15px] font-semibold text-white mb-1.5">
                    Unlock your full potential
                  </h4>
                  <p className="text-[12px] text-white/55 leading-[1.6]">
                    Upgrade to Pro for unlimited competition entries, AI-powered submission feedback, and priority architect matching.
                  </p>
                </div>
                <a
                  href="/pricing"
                  className="inline-flex shrink-0 items-center gap-2.5 rounded-lg bg-[#FFFFFF] px-6 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-[#E5E5E5]"
                >
                  View Plans
                  <ArrowRightIcon />
                </a>
              </div>
            </div>
          )}

          {/* Manage subscription for paid users */}
          {!isFree && (
            <div className="mt-6 rounded-xl border border-white/[0.10] bg-[#111111] p-6">
              <p className="text-[13px] text-white/60">
                To manage billing, change plans, or cancel your subscription, contact{' '}
                <a href="mailto:support@archion.com" className="text-white/80 underline underline-offset-2 hover:text-white/90 transition-colors">
                  support@archion.com
                </a>
              </p>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          NOTIFICATIONS SECTION
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Notifications' && (
        <div className="max-w-[640px]">
          <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6 lg:p-8">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/45 mb-2">
              Email Notifications
            </p>
            <p className="text-[12px] text-white/50 mb-8">
              Choose which email notifications you want to receive.
            </p>

            <div className="flex flex-col divide-y divide-white/[0.06]">
              {/* Competition Deadlines */}
              <div className="flex items-center justify-between py-5 first:pt-0">
                <div className="pr-6">
                  <h4 className="text-[13px] font-medium text-white mb-1">
                    Competition Deadlines
                  </h4>
                  <p className="text-[11px] text-white/45 leading-[1.5]">
                    Get reminded before submission deadlines for competitions you are tracking or entered.
                  </p>
                </div>
                <Toggle
                  checked={notifications.competitionDeadlines}
                  onChange={(v) => updateNotification('competitionDeadlines', v)}
                />
              </div>

              {/* Submission Updates */}
              <div className="flex items-center justify-between py-5">
                <div className="pr-6">
                  <h4 className="text-[13px] font-medium text-white mb-1">
                    Submission Updates
                  </h4>
                  <p className="text-[11px] text-white/45 leading-[1.5]">
                    Receive notifications when your submissions are reviewed, shortlisted, or awarded.
                  </p>
                </div>
                <Toggle
                  checked={notifications.submissionUpdates}
                  onChange={(v) => updateNotification('submissionUpdates', v)}
                />
              </div>

              {/* Matching Competitions */}
              <div className="flex items-center justify-between py-5">
                <div className="pr-6">
                  <h4 className="text-[13px] font-medium text-white mb-1">
                    New Competitions Matching Profile
                  </h4>
                  <p className="text-[11px] text-white/45 leading-[1.5]">
                    Get notified when new competitions match your specializations and experience level.
                  </p>
                </div>
                <Toggle
                  checked={notifications.matchingCompetitions}
                  onChange={(v) => updateNotification('matchingCompetitions', v)}
                />
              </div>

              {/* Platform News */}
              <div className="flex items-center justify-between py-5 last:pb-0">
                <div className="pr-6">
                  <h4 className="text-[13px] font-medium text-white mb-1">
                    Platform News
                  </h4>
                  <p className="text-[11px] text-white/45 leading-[1.5]">
                    Occasional updates about new features, platform improvements, and architectural industry news.
                  </p>
                </div>
                <Toggle
                  checked={notifications.platformNews}
                  onChange={(v) => updateNotification('platformNews', v)}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          DANGER ZONE SECTION
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Danger Zone' && (
        <div className="max-w-[640px]">
          {/* Sign Out */}
          <div className="rounded-xl border border-white/[0.10] bg-[#111111] p-6 mb-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="text-[15px] font-semibold text-white mb-1">
                  Sign Out
                </h4>
                <p className="text-[12px] text-white/50 leading-[1.6]">
                  Sign out of your Archion account on this device.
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

          {/* Delete Account */}
          <div className="rounded-xl border border-red-500/10 bg-[#111111] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="text-[15px] font-semibold text-red-400/70 mb-1">
                  Delete Account
                </h4>
                <p className="text-[12px] text-white/50 leading-[1.6]">
                  Permanently delete your account, profile, and all submission history. This action cannot be undone.
                </p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-2">
                <button
                  disabled
                  className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-lg border border-red-500/15 bg-red-500/5 px-5 py-2.5 text-[12px] font-medium text-red-400/30 opacity-60"
                >
                  <TrashIcon />
                  Delete Account
                </button>
                <span className="text-[10px] text-white/40">
                  Contact{' '}
                  <a
                    href="mailto:support@archion.com"
                    className="text-white/50 underline underline-offset-2 hover:text-white/70 transition-colors"
                  >
                    support@archion.com
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
