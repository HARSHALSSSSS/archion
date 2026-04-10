'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface PortfolioProject {
  id: string;
  title: string;
  description: string | null;
  yearCompleted: number | null;
  location: string | null;
  typology: string | null;
  scale: string | null;
  areaSqm: number | null;
  materials: string | null;
  status: string;
  images: string | null;
  sortOrder: number;
}

interface ArchitectData {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  profile: {
    firmName: string | null;
    firmSize: string | null;
    country: string | null;
    city: string | null;
    yearsExperience: number | null;
    specializations: string | null;
    education: string | null;
    awards: string | null;
    bio: string | null;
    websiteUrl: string | null;
    linkedinUrl: string | null;
    qualityScore: number | null;
    totalSubmissions: number;
    totalWins: number;
  };
  portfolio: PortfolioProject[];
}

interface EducationItem {
  institution: string;
  degree: string;
  year?: number | string;
}

interface AwardItem {
  title: string;
  year?: number | string;
  organization?: string;
}

/* ═══════════════════════════════════════════════════
   SVG ICONS (inline, no lucide-react)
   ═══════════════════════════════════════════════════ */

const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-white/40 shrink-0">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
    <path d="M3 9L9 3M9 3H4M9 3v5" />
  </svg>
);

const GraduationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-white/30 shrink-0">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const TrophyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-white/30 shrink-0">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

function parseJsonField<T>(raw: string | null, fallback: T[]): T[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function getProjectCoverImage(images: string | null): string | null {
  if (!images) return null;
  try {
    const parsed = JSON.parse(images);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed[0];
    if (typeof parsed === 'string') return parsed;
    return null;
  } catch {
    return images;
  }
}

/* ═══════════════════════════════════════════════════
   SKELETON COMPONENTS
   ═══════════════════════════════════════════════════ */

function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-black animate-pulse">
      <div className="pt-40 pb-20 px-4">
        <div className="max-w-[960px] mx-auto">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            <div className="h-28 w-28 rounded-full bg-white/[0.06]" />
            <div className="flex-1 space-y-4">
              <div className="h-8 w-64 rounded bg-white/[0.06]" />
              <div className="h-4 w-40 rounded bg-white/[0.06]" />
              <div className="h-4 w-56 rounded bg-white/[0.06]" />
              <div className="h-20 w-full rounded bg-white/[0.06]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function ArchitectProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<ArchitectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/architects/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then((d: ArchitectData) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  /* ── Loading ── */
  if (loading) {
    return (
      <>
        <Navbar />
        <ProfileSkeleton />
        <Footer />
      </>
    );
  }

  /* ── Error / Not Found ── */
  if (error || !data) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-[32px] font-semibold text-white mb-3">Architect Not Found</h1>
            <p className="text-[14px] text-white/40 mb-8">The profile you are looking for does not exist or has been removed.</p>
            <a
              href="/architects"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-2.5 text-[12px] font-medium text-white hover:bg-white/[0.1] transition-all duration-200"
            >
              Browse Architects
            </a>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  /* ── Derived data ── */
  const { name, avatarUrl, profile, portfolio } = data;
  const location = [profile.city, profile.country].filter(Boolean).join(', ');
  const specializations = profile.specializations
    ? profile.specializations.split(',').map(s => s.trim()).filter(Boolean)
    : [];
  const winRate = profile.totalSubmissions > 0
    ? Math.round((profile.totalWins / profile.totalSubmissions) * 100)
    : 0;
  const qualityScore = profile.qualityScore ?? 0;
  const education = parseJsonField<EducationItem>(profile.education, []);
  const awards = parseJsonField<AwardItem>(profile.awards, []);
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-black">

        {/* ═══════════════════════════════════════════
            HERO
            ═══════════════════════════════════════════ */}
        <section className="pt-36 sm:pt-44 pb-16 sm:pb-20 px-4">
          <div className="max-w-[960px] mx-auto">
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 items-start">

              {/* Avatar */}
              {avatarUrl ? (
                <div className="h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-full border border-white/[0.1]">
                  <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
                </div>
              ) : (
                <div className="flex h-28 w-28 sm:h-32 sm:w-32 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04]">
                  <span className="text-[40px] sm:text-[48px] font-light text-white/30">{initial}</span>
                </div>
              )}

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h1 className="text-[28px] sm:text-[36px] font-semibold text-white tracking-[-0.03em] leading-tight mb-1">
                  {name}
                </h1>

                {profile.firmName && (
                  <p className="text-[15px] text-white/50 font-light mb-3">{profile.firmName}</p>
                )}

                {location && (
                  <div className="flex items-center gap-2 mb-5">
                    <LocationIcon />
                    <span className="text-[13px] text-white/40">{location}</span>
                  </div>
                )}

                {profile.bio && (
                  <p className="text-[14px] leading-[1.75] text-white/45 font-light max-w-[640px] mb-6">
                    {profile.bio}
                  </p>
                )}

                {/* Links */}
                <div className="flex items-center gap-4 flex-wrap">
                  {profile.websiteUrl && (
                    <a
                      href={profile.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] text-white/50 hover:text-white transition-colors duration-200"
                    >
                      <GlobeIcon />
                      <span>Website</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] text-white/50 hover:text-white transition-colors duration-200"
                    >
                      <LinkedInIcon />
                      <span>LinkedIn</span>
                      <ArrowUpRightIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            STATS ROW
            ═══════════════════════════════════════════ */}
        <section className="border-t border-b border-white/[0.06] py-8 sm:py-10 px-4">
          <div className="max-w-[960px] mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">

              {/* Quality Score */}
              <div>
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/25 mb-3">
                  Quality Score
                </p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-[24px] font-semibold text-white tracking-[-0.02em]">
                    {qualityScore}
                  </span>
                  <span className="text-[11px] text-white/25">/100</span>
                </div>
                <div className="h-1.5 w-full max-w-[160px] rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${qualityScore}%`,
                      backgroundColor: qualityScore >= 70 ? '#EBFA13' : qualityScore >= 40 ? '#f59e0b' : '#ef4444',
                      opacity: 0.85,
                    }}
                  />
                </div>
              </div>

              {/* Submissions */}
              <div>
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/25 mb-3">
                  Submissions
                </p>
                <span className="text-[24px] font-semibold text-white tracking-[-0.02em]">
                  {profile.totalSubmissions}
                </span>
              </div>

              {/* Wins */}
              <div>
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/25 mb-3">
                  Wins
                </p>
                <span className="text-[24px] font-semibold text-white tracking-[-0.02em]">
                  {profile.totalWins}
                </span>
              </div>

              {/* Win Rate */}
              <div>
                <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/25 mb-3">
                  Win Rate
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-[24px] font-semibold text-white tracking-[-0.02em]">
                    {winRate}
                  </span>
                  <span className="text-[13px] text-white/25">%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════
            SPECIALIZATIONS
            ═══════════════════════════════════════════ */}
        {specializations.length > 0 && (
          <section className="py-10 sm:py-14 px-4">
            <div className="max-w-[960px] mx-auto">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-5">
                Specializations
              </p>
              <div className="flex flex-wrap gap-2">
                {specializations.map((spec, i) => (
                  <span
                    key={`${spec}-${i}`}
                    className="rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-1.5 text-[12px] text-white/55 font-light"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════
            PORTFOLIO
            ═══════════════════════════════════════════ */}
        {portfolio.length > 0 && (
          <section className="py-10 sm:py-14 px-4 border-t border-white/[0.06]">
            <div className="max-w-[960px] mx-auto">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
                Portfolio
              </p>
              <h2 className="text-[22px] sm:text-[26px] font-semibold text-white tracking-[-0.02em] mb-8">
                Selected Projects
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {portfolio.map(project => {
                  const coverImage = getProjectCoverImage(project.images);
                  return (
                    <div
                      key={project.id}
                      className="group bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.14] transition-all duration-200"
                    >
                      {/* Cover image */}
                      <div className="relative aspect-[4/3] bg-white/[0.03] overflow-hidden">
                        {coverImage ? (
                          <img
                            src={coverImage}
                            alt={project.title}
                            className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/10">
                              <rect x="3" y="3" width="18" height="18" rx="2" />
                              <circle cx="9" cy="9" r="2" />
                              <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                            </svg>
                          </div>
                        )}
                        {/* Typology badge */}
                        {project.typology && (
                          <span className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur-sm border border-white/[0.1] px-2.5 py-0.5 text-[9px] font-medium text-white/70 uppercase tracking-[0.08em]">
                            {project.typology}
                          </span>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <h3 className="text-[14px] font-semibold text-white mb-1 truncate">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-3 mb-3">
                          {project.yearCompleted && (
                            <span className="text-[11px] text-white/30 font-mono">{project.yearCompleted}</span>
                          )}
                          {project.location && (
                            <span className="text-[11px] text-white/25">{project.location}</span>
                          )}
                        </div>
                        {project.description && (
                          <p className="text-[11px] leading-[1.6] text-white/30 font-light line-clamp-3">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════
            EDUCATION
            ═══════════════════════════════════════════ */}
        {education.length > 0 && (
          <section className="py-10 sm:py-14 px-4 border-t border-white/[0.06]">
            <div className="max-w-[960px] mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <GraduationIcon />
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                  Education
                </p>
              </div>
              <div className="space-y-4">
                {education.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 py-4 border-b border-white/[0.04] last:border-b-0"
                  >
                    {item.year && (
                      <span className="font-mono text-[11px] text-white/25 shrink-0 w-12 pt-0.5">
                        {item.year}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="text-[14px] text-white/70 font-medium mb-0.5">{item.degree}</p>
                      <p className="text-[12px] text-white/35 font-light">{item.institution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════
            AWARDS
            ═══════════════════════════════════════════ */}
        {awards.length > 0 && (
          <section className="py-10 sm:py-14 px-4 border-t border-white/[0.06]">
            <div className="max-w-[960px] mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <TrophyIcon />
                <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">
                  Awards & Recognition
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {awards.map((award, i) => (
                  <div
                    key={i}
                    className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.1] transition-all duration-200"
                  >
                    <div className="flex items-start gap-4">
                      {award.year && (
                        <span className="shrink-0 inline-flex items-center justify-center rounded-md bg-[#EBFA13]/10 border border-[#EBFA13]/20 px-2.5 py-1 font-mono text-[11px] text-[#EBFA13]/70">
                          {award.year}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-[13px] text-white/70 font-medium mb-0.5">{award.title}</p>
                        {award.organization && (
                          <p className="text-[11px] text-white/30 font-light">{award.organization}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══════════════════════════════════════════
            CTA
            ═══════════════════════════════════════════ */}
        <section className="py-16 sm:py-24 px-4 border-t border-white/[0.06]">
          <div className="max-w-[960px] mx-auto text-center">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-3">
              Work Together
            </p>
            <h2 className="text-[22px] sm:text-[28px] font-semibold text-white tracking-[-0.02em] mb-3">
              Interested in {name.split(' ')[0]}&apos;s work?
            </h2>
            <p className="text-[14px] text-white/35 font-light mb-8 max-w-[480px] mx-auto">
              Invite this architect to participate in your next competition or commission.
            </p>
            <a
              href="/auth/signin"
              className="inline-flex items-center gap-2 rounded-full bg-[#EBFA13] hover:bg-[#d9e812] px-8 py-3 text-[12px] font-semibold text-black uppercase tracking-[0.06em] transition-all duration-200"
            >
              Invite to Competition
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" />
              </svg>
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
