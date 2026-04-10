'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/lib/auth';

/* ─── Types ──────────────────────────────────────────── */
interface ProfileData {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  role: string;
  subscriptionTier: string;
  profile: {
    firmName: string;
    firmSize: string;
    country: string;
    city: string;
    yearsExperience: number;
    specializations: string[];
    bio: string;
    websiteUrl: string;
    linkedinUrl: string;
    qualityScore: number;
    totalSubmissions: number;
    totalWins: number;
  };
}

/* ─── Firm Size Options ──────────────────────────────── */
const FIRM_SIZES = ['Solo', '2-10', '11-50', '51-200', '200+'];

/* ─── SVG Icons (inline, no lucide) ──────────────────── */
const ExternalLinkIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M4.5 1.5H2.25A.75.75 0 001.5 2.25v7.5c0 .414.336.75.75.75h7.5a.75.75 0 00.75-.75V7.5M7.5 1.5h3m0 0v3m0-3L5.25 6.75" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SaveIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M11.5 12.5h-9a1 1 0 01-1-1v-9a1 1 0 011-1h7l3 3v7a1 1 0 01-1 1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9.5 12.5v-4h-5v4M4.5 1.5v3h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6" stroke="#EBFA13" strokeWidth="1.2" />
    <path d="M4.5 7l1.8 1.8L9.5 5.5" stroke="#EBFA13" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="7" r="3.5" stroke="white" strokeWidth="1.3" strokeOpacity="0.3" />
    <path d="M3 17.5c0-3.5 3.13-6 7-6s7 2.5 7 6" stroke="white" strokeWidth="1.3" strokeOpacity="0.3" strokeLinecap="round" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1" />
    <ellipse cx="6" cy="6" rx="2" ry="4.5" stroke="currentColor" strokeWidth="1" />
    <line x1="1.5" y1="6" x2="10.5" y2="6" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <rect x="1.5" y="1.5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1" />
    <path d="M4 8.5V5.5M4 3.8v.01M6 8.5V6.8c0-.7.6-1.3 1.3-1.3.4 0 .7.3.7.7v2.3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/* ─── Component ──────────────────────────────────────── */
export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth();

  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  /* Form fields */
  const [name, setName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [firmName, setFirmName] = useState('');
  const [firmSize, setFirmSize] = useState('Solo');
  const [yearsExperience, setYearsExperience] = useState(0);
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');
  const [specializationsInput, setSpecializationsInput] = useState('');
  const [specializations, setSpecializations] = useState<string[]>([]);
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');

  /* Preview-only fields */
  const [qualityScore, setQualityScore] = useState(0);
  const [totalSubmissions, setTotalSubmissions] = useState(0);
  const [totalWins, setTotalWins] = useState(0);

  /* Fetch profile */
  useEffect(() => {
    if (authLoading || !user) return;

    fetch(`/api/profile?userId=${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch profile');
        return res.json();
      })
      .then((data: ProfileData) => {
        setProfileData(data);
        setName(data.name || '');
        setAvatarUrl(data.avatarUrl || '');
        setFirmName(data.profile?.firmName || '');
        setFirmSize(data.profile?.firmSize || 'Solo');
        setYearsExperience(data.profile?.yearsExperience || 0);
        setCountry(data.profile?.country || '');
        setCity(data.profile?.city || '');
        setBio(data.profile?.bio || '');
        const specs = data.profile?.specializations || [];
        setSpecializations(specs);
        setSpecializationsInput(specs.join(', '));
        setWebsiteUrl(data.profile?.websiteUrl || '');
        setLinkedinUrl(data.profile?.linkedinUrl || '');
        setQualityScore(data.profile?.qualityScore || 0);
        setTotalSubmissions(data.profile?.totalSubmissions || 0);
        setTotalWins(data.profile?.totalWins || 0);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not load profile. Please try again.');
        setLoading(false);
      });
  }, [user, authLoading]);

  /* Parse specializations from comma-separated input */
  const handleSpecializationsChange = useCallback((value: string) => {
    setSpecializationsInput(value);
    const parsed = value
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    setSpecializations(parsed);
  }, []);

  /* Remove a specialization pill */
  const removeSpecialization = useCallback((index: number) => {
    setSpecializations((prev) => {
      const next = prev.filter((_, i) => i !== index);
      setSpecializationsInput(next.join(', '));
      return next;
    });
  }, []);

  /* Save profile */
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
          name,
          avatarUrl: avatarUrl || null,
          profile: {
            firmName,
            firmSize,
            yearsExperience,
            country,
            city,
            bio,
            specializations,
            websiteUrl,
            linkedinUrl,
          },
        }),
      });

      if (!res.ok) throw new Error('Save failed');

      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      setError('Failed to save profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  /* Win rate calc */
  const winRate = totalSubmissions > 0 ? Math.round((totalWins / totalSubmissions) * 100) : 0;

  /* Initial from name */
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  /* Loading / auth states */
  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="h-5 w-5 animate-spin text-white/30" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="text-[12px] text-white/25">Loading profile...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-[13px] text-white/40">Please sign in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-8 lg:px-10 lg:py-10">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
            Account
          </p>
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
            Profile
          </h1>
        </div>
        {user?.id && (
          <a
            href={`/architects/${user.id}`}
            className="inline-flex items-center gap-2 text-[12px] font-medium text-white/40 transition-colors hover:text-white/60"
          >
            View Public Profile
            <ExternalLinkIcon />
          </a>
        )}
      </div>

      {/* Two-column layout */}
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* ═══ LEFT COLUMN: Edit Form (65%) ═══ */}
        <div className="w-full lg:w-[65%]">
          <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-6 lg:p-8">
            {/* Error banner */}
            {error && (
              <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3">
                <p className="text-[12px] text-red-400/80">{error}</p>
              </div>
            )}

            {/* ── Personal Info ── */}
            <div>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-5">
                Personal Info
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                    Avatar URL
                  </label>
                  <input
                    type="text"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="border-t border-white/[0.06] my-8" />

            {/* ── Practice ── */}
            <div>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-5">
                Practice
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                    Firm Name
                  </label>
                  <input
                    type="text"
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    placeholder="Studio name"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                    Firm Size
                  </label>
                  <select
                    value={firmSize}
                    onChange={(e) => setFirmSize(e.target.value)}
                    className="w-full appearance-none rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white outline-none transition-colors focus:border-white/[0.2]"
                  >
                    {FIRM_SIZES.map((size) => (
                      <option key={size} value={size} className="bg-[#141414] text-white">
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                    Years Experience
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={80}
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(Number(e.target.value))}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="border-t border-white/[0.06] my-8" />

            {/* ── Location ── */}
            <div>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-5">
                Location
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                    Country
                  </label>
                  <input
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="United States"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="border-t border-white/[0.06] my-8" />

            {/* ── About ── */}
            <div>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-5">
                About
              </p>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-[12px] font-medium text-white/50">
                    Bio
                  </label>
                  <span className={`text-[11px] font-mono ${bio.length > 480 ? 'text-red-400/70' : 'text-white/20'}`}>
                    {bio.length}/500
                  </span>
                </div>
                <textarea
                  value={bio}
                  onChange={(e) => {
                    if (e.target.value.length <= 500) setBio(e.target.value);
                  }}
                  placeholder="Tell clients about your design philosophy, notable projects, and expertise..."
                  rows={4}
                  className="w-full resize-none rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] leading-[1.7] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                />
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="border-t border-white/[0.06] my-8" />

            {/* ── Specializations ── */}
            <div>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-5">
                Specializations
              </p>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-white/50">
                  Add specializations (comma-separated)
                </label>
                <input
                  type="text"
                  value={specializationsInput}
                  onChange={(e) => handleSpecializationsChange(e.target.value)}
                  placeholder="Residential, Healthcare, Sustainable Design, Adaptive Reuse"
                  className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                />
                {specializations.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {specializations.map((spec, i) => (
                      <span
                        key={`${spec}-${i}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-[11px] text-white/60"
                      >
                        {spec}
                        <button
                          type="button"
                          onClick={() => removeSpecialization(i)}
                          className="ml-0.5 text-white/25 transition-colors hover:text-white/60"
                        >
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2.5 2.5l5 5M7.5 2.5l-5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                          </svg>
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="border-t border-white/[0.06] my-8" />

            {/* ── Links ── */}
            <div>
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-5">
                Links
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-medium text-white/50">
                    <span className="text-white/30"><GlobeIcon /></span>
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://yourfirm.com"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-medium text-white/50">
                    <span className="text-white/30"><LinkedInIcon /></span>
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/yourname"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]"
                  />
                </div>
              </div>
            </div>

            {/* ── Divider ── */}
            <div className="border-t border-white/[0.06] my-8" />

            {/* ── Save Button ── */}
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

        {/* ═══ RIGHT COLUMN: Preview Card (35%) ═══ */}
        <div className="w-full lg:w-[35%]">
          <div className="sticky top-8">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-4">
              Public Preview
            </p>

            <div className="rounded-xl border border-white/[0.06] bg-[#111111] p-6">
              {/* Avatar + Name */}
              <div className="flex items-center gap-4 mb-5">
                {avatarUrl ? (
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/[0.08]">
                    <img
                      src={avatarUrl}
                      alt={name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.style.display = 'none';
                        const parent = img.parentElement;
                        if (parent) {
                          const fallback = document.createElement('div');
                          fallback.className = 'h-full w-full flex items-center justify-center bg-white/[0.06] text-[18px] font-semibold text-white/40';
                          fallback.textContent = initial;
                          parent.appendChild(fallback);
                        }
                      }}
                    />
                  </div>
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.06]">
                    <span className="text-[18px] font-semibold text-white/40">{initial}</span>
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-[15px] font-semibold text-white truncate">
                    {name || 'Your Name'}
                  </h3>
                  {firmName && (
                    <p className="text-[12px] text-white/40 truncate">{firmName}</p>
                  )}
                  {(city || country) && (
                    <p className="text-[11px] text-white/25 truncate">
                      {[city, country].filter(Boolean).join(', ')}
                    </p>
                  )}
                </div>
              </div>

              {/* Bio excerpt */}
              {bio && (
                <p className="mb-5 text-[12px] leading-[1.7] text-white/35 font-light line-clamp-3">
                  {bio}
                </p>
              )}

              {/* Specialization pills */}
              {specializations.length > 0 && (
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {specializations.slice(0, 6).map((spec, i) => (
                    <span
                      key={`preview-${spec}-${i}`}
                      className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-white/40"
                    >
                      {spec}
                    </span>
                  ))}
                  {specializations.length > 6 && (
                    <span className="rounded-full px-2.5 py-0.5 text-[10px] text-white/20">
                      +{specializations.length - 6}
                    </span>
                  )}
                </div>
              )}

              {/* Quality Score */}
              <div className="mb-5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[11px] text-white/30">Quality Score</span>
                  <span className="text-[11px] font-mono font-medium text-white/60">
                    {qualityScore}/100
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${qualityScore}%`,
                      background: qualityScore >= 70 ? '#EBFA13' : qualityScore >= 40 ? '#f59e0b' : '#ef4444',
                      opacity: 0.8,
                    }}
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-white/[0.06] my-5" />

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-white">
                    {totalSubmissions}
                  </p>
                  <p className="text-[10px] text-white/25 mt-0.5">Submissions</p>
                </div>
                <div className="text-center">
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-white">
                    {totalWins}
                  </p>
                  <p className="text-[10px] text-white/25 mt-0.5">Wins</p>
                </div>
                <div className="text-center">
                  <p className="text-[18px] font-semibold tracking-[-0.02em] text-[#EBFA13]">
                    {winRate}%
                  </p>
                  <p className="text-[10px] text-white/25 mt-0.5">Win Rate</p>
                </div>
              </div>

              {/* Links preview */}
              {(websiteUrl || linkedinUrl) && (
                <>
                  <div className="border-t border-white/[0.06] my-5" />
                  <div className="flex flex-col gap-2">
                    {websiteUrl && (
                      <a
                        href={websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[11px] text-white/30 transition-colors hover:text-white/50"
                      >
                        <span className="text-white/20"><GlobeIcon /></span>
                        <span className="truncate">{websiteUrl.replace(/^https?:\/\//, '')}</span>
                      </a>
                    )}
                    {linkedinUrl && (
                      <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[11px] text-white/30 transition-colors hover:text-white/50"
                      >
                        <span className="text-white/20"><LinkedInIcon /></span>
                        <span className="truncate">LinkedIn</span>
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Empty state hint */}
            {!bio && specializations.length === 0 && (
              <div className="mt-4 rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 shrink-0 text-white/15"><UserIcon /></span>
                  <p className="text-[11px] leading-[1.6] text-white/20">
                    Complete your bio and specializations to improve your visibility in architect matching.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
