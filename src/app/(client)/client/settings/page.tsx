'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/lib/auth';

/* ═══════════════════════════════════════════════════
   SVG ICONS
   ═══════════════════════════════════════════════════ */

const CheckCircleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6" stroke="#EBFA13" strokeWidth="1.2" />
    <path d="M4.5 7l1.8 1.8L9.5 5.5" stroke="#EBFA13" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SignOutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M5.5 12.5H3a1 1 0 01-1-1v-9a1 1 0 011-1h2.5M9.5 10l2.5-3-2.5-3M12 7H5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1" />
    <ellipse cx="6" cy="6" rx="2" ry="4.5" stroke="currentColor" strokeWidth="1" />
    <line x1="1.5" y1="6" x2="10.5" y2="6" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="2" y="3" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.1" />
    <path d="M5 6h1.5M5 8.5h1.5M7.5 6H9M7.5 8.5H9M5 11v2h4v-2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <path d="M2 3L7 1l5 2" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
);

const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="5" cy="4.5" r="2" stroke="currentColor" strokeWidth="1.1"/>
    <path d="M1 11c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
    <circle cx="10.5" cy="5" r="1.5" stroke="currentColor" strokeWidth="0.9"/>
    <path d="M11 8c1.3 0 2.5 1 2.5 2.5" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round"/>
  </svg>
);

const CreditCardIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <rect x="1.5" y="3.5" width="11" height="7" rx="1" stroke="currentColor" strokeWidth="1.1" />
    <path d="M1.5 6h11" stroke="currentColor" strokeWidth="1.1" />
    <path d="M4 8.5h2M8.5 8.5h1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const SaveIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M11.5 12.5h-9a1 1 0 01-1-1v-9a1 1 0 011-1h7l3 3v7a1 1 0 01-1 1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.5 12.5v-4h-5v4M4.5 1.5v3h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ═══════════════════════════════════════════════════
   SECTION NAV
   ═══════════════════════════════════════════════════ */

const SECTIONS = ['Organization', 'Billing', 'Team', 'Danger Zone'] as const;
type Section = typeof SECTIONS[number];

/* ═══════════════════════════════════════════════════
   ORG TYPE OPTIONS
   ═══════════════════════════════════════════════════ */

const ORG_TYPES = [
  'Developer',
  'Government / Municipality',
  'Institution',
  'Private Corporation',
  'Non-Profit',
  'Educational',
  'Other',
];

/* ═══════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════ */

export default function ClientSettingsPage() {
  const { user, loading: authLoading, signOut } = useAuth();

  const [activeSection, setActiveSection] = useState<Section>('Organization');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  /* Organization form fields */
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [description, setDescription] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [initialized, setInitialized] = useState(false);

  /* Fetch profile */
  useEffect(() => {
    if (authLoading || !user || initialized) return;

    fetch(`/api/profile?userId=${user.id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setDisplayName(data.name || '');
        setOrgName(data.profile?.orgName || data.profile?.firmName || '');
        setOrgType(data.profile?.orgType || '');
        setWebsiteUrl(data.profile?.websiteUrl || '');
        setDescription(data.profile?.description || data.profile?.bio || '');
        setInitialized(true);
      })
      .catch(() => {
        // Use user defaults if profile fetch fails
        setDisplayName(user.name || '');
        setInitialized(true);
      });
  }, [user, authLoading, initialized]);

  /* Save handler */
  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setSaved(false);
    setError('');

    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          name: displayName,
          profile: {
            orgName,
            orgType,
            websiteUrl,
            description,
          },
        }),
      });

      if (!res.ok) throw new Error('Save failed');

      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      setError('Failed to save. Please try again.');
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
          <svg className="h-5 w-5 animate-spin text-white/30" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="text-[12px] text-white/25">Loading settings...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-[13px] text-white/40">Please sign in to access settings.</p>
      </div>
    );
  }

  const inputClass = 'w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]';
  const selectClass = 'w-full appearance-none rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white outline-none transition-colors focus:border-white/[0.2]';

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-8 lg:px-10 lg:py-10">
      {/* Header */}
      <div className="mb-10">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
          Account
        </p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
          Settings
        </h1>
      </div>

      {/* Tabs */}
      <div className="mb-8 flex items-center gap-1 overflow-x-auto border-b border-white/[0.06] pb-px">
        {SECTIONS.map((section) => (
          <button
            key={section}
            onClick={() => setActiveSection(section)}
            className={`shrink-0 px-4 py-2.5 text-[12px] font-medium transition-colors relative ${
              activeSection === section
                ? 'text-white'
                : section === 'Danger Zone'
                ? 'text-red-400/40 hover:text-red-400/60'
                : 'text-white/30 hover:text-white/50'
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
          ORGANIZATION SECTION
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Organization' && (
        <div className="max-w-[640px]">
          <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-6 lg:p-8">
            {/* Error banner */}
            {error && (
              <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3">
                <p className="text-[12px] text-red-400/80">{error}</p>
              </div>
            )}

            <div className="flex items-center gap-2 mb-6">
              <span className="text-white/25"><BuildingIcon /></span>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                Organization Details
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {/* Display Name */}
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

              {/* Org Name */}
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={orgName}
                  onChange={e => setOrgName(e.target.value)}
                  placeholder="e.g. Archion Development Corp"
                  className={inputClass}
                />
              </div>

              {/* Org Type */}
              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                  Organization Type
                </label>
                <select
                  value={orgType}
                  onChange={e => setOrgType(e.target.value)}
                  className={selectClass}
                >
                  <option value="" className="bg-[#141414]">Select type...</option>
                  {ORG_TYPES.map(t => (
                    <option key={t} value={t} className="bg-[#141414]">{t}</option>
                  ))}
                </select>
              </div>

              {/* Website */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-medium text-white/50">
                  <span className="text-white/25"><GlobeIcon /></span>
                  Website
                </label>
                <input
                  type="url"
                  value={websiteUrl}
                  onChange={e => setWebsiteUrl(e.target.value)}
                  placeholder="https://yourorg.com"
                  className={inputClass}
                />
              </div>

              {/* Description */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[12px] font-medium text-white/50">
                    Description
                  </label>
                  <span className={`text-[11px] font-mono ${description.length > 450 ? 'text-red-400/70' : 'text-white/20'}`}>
                    {description.length}/500
                  </span>
                </div>
                <textarea
                  value={description}
                  onChange={e => { if (e.target.value.length <= 500) setDescription(e.target.value); }}
                  placeholder="Describe your organization, its mission, and what types of projects you typically commission..."
                  rows={4}
                  className={`${inputClass} resize-none leading-[1.7]`}
                />
              </div>
            </div>

            <div className="border-t border-white/[0.06] my-6" />

            {/* Save */}
            <div className="flex items-center gap-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#EBFA13] px-6 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-[#d9e812] disabled:opacity-50"
              >
                {saving ? (
                  <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                ) : (
                  <SaveIcon />
                )}
                {saving ? 'Saving...' : 'Save Changes'}
              </button>

              {saved && (
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#EBFA13]/80">
                  <CheckCircleIcon />
                  Saved
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          BILLING SECTION (placeholder)
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Billing' && (
        <div className="max-w-[640px]">
          <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-6 lg:p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-white/25"><CreditCardIcon /></span>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                Billing & Payments
              </p>
            </div>

            <div className="text-center py-10 space-y-4">
              <div className="flex items-center justify-center">
                <div className="h-14 w-14 rounded-full border border-white/[0.08] flex items-center justify-center">
                  <CreditCardIcon />
                </div>
              </div>
              <div>
                <p className="text-[14px] font-medium text-white/50 mb-1">
                  Billing coming soon
                </p>
                <p className="text-[12px] text-white/25 leading-[1.6] max-w-[360px] mx-auto">
                  Manage your payment methods, view invoices, and track spending across competitions and commissions.
                </p>
              </div>
              <p className="text-[11px] text-white/20">
                Contact{' '}
                <a
                  href="mailto:billing@archion.com"
                  className="text-white/30 underline underline-offset-2 hover:text-white/50 transition-colors"
                >
                  billing@archion.com
                </a>
                {' '}for billing inquiries
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          TEAM SECTION (placeholder)
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Team' && (
        <div className="max-w-[640px]">
          <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-6 lg:p-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-white/25"><UsersIcon /></span>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                Team Management
              </p>
            </div>

            {/* Current user as admin */}
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[12px] font-semibold text-white/60">
                  {(user.name || 'U').charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-white/70 truncate">{user.name || 'User'}</p>
                  <p className="text-[11px] text-white/25 truncate">{user.email}</p>
                </div>
                <span className="shrink-0 rounded-full border border-[#EBFA13]/30 bg-[#EBFA13]/10 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#EBFA13]">
                  Admin
                </span>
              </div>
            </div>

            <div className="text-center py-8 space-y-4">
              <p className="text-[14px] font-medium text-white/50 mb-1">
                Team management coming soon
              </p>
              <p className="text-[12px] text-white/25 leading-[1.6] max-w-[360px] mx-auto">
                Invite team members, assign roles (Admin, Editor, Viewer), and collaborate on competition management and architect selection.
              </p>
              <button
                disabled
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-5 py-2.5 text-[12px] font-medium text-white/30 cursor-not-allowed"
              >
                <UsersIcon />
                Invite Team Member
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════
          DANGER ZONE
      ═══════════════════════════════════════════════════ */}
      {activeSection === 'Danger Zone' && (
        <div className="max-w-[640px]">
          {/* Sign Out */}
          <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-6 mb-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="text-[15px] font-semibold text-white mb-1">
                  Sign Out
                </h4>
                <p className="text-[12px] text-white/30 leading-[1.6]">
                  Sign out of your Archion account on this device.
                </p>
              </div>
              <button
                onClick={handleSignOut}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-[12px] font-medium text-white/60 transition-all hover:border-white/[0.2] hover:text-white"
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
                <p className="text-[12px] text-white/30 leading-[1.6]">
                  Permanently delete your organization account, all competitions, and commission history. This action cannot be undone.
                </p>
              </div>
              <div className="flex flex-col items-start sm:items-end gap-2">
                <button
                  disabled
                  className="inline-flex shrink-0 cursor-not-allowed items-center gap-2 rounded-lg border border-red-500/15 bg-red-500/5 px-5 py-2.5 text-[12px] font-medium text-red-400/30 opacity-60"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 4h10M5 4V2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5V4M11 4v7.5a1 1 0 01-1 1H4a1 1 0 01-1-1V4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Delete Account
                </button>
                <span className="text-[10px] text-white/20">
                  Contact{' '}
                  <a
                    href="mailto:support@archion.com"
                    className="text-white/30 underline underline-offset-2 hover:text-white/50 transition-colors"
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
