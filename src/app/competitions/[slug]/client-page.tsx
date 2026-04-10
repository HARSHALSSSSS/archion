'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

// Inline the competition detail page as a client component to avoid
// Next.js 15 InvariantError with server/client component boundary during static export

interface Competition {
  slug: string;
  title: string;
  description: string;
  brief: string | null;
  type: string;
  status: string;
  visibility: string;
  source: string;
  prizeTotal: number | null;
  prizeCurrency: string;
  prizeBreakdown: string | null;
  entryFee: number;
  submissionDeadline: string;
  registrationOpens: string | null;
  resultsDate: string | null;
  location: string | null;
  discipline: string;
  evaluationCriteria: string | null;
  requirements: string | null;
  thumbnailUrl: string | null;
  bannerUrl: string | null;
  organizerName: string | null;
  organizerUrl: string | null;
  juryMembers: string | null;
  tags: string | null;
}

function formatCurrency(amount: number | null, currency: string) {
  if (!amount) return 'TBD';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return 'TBD';
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function daysUntil(dateStr: string) {
  const diff = new Date(dateStr).getTime() - Date.now();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return 'Closed';
  if (days === 0) return 'Today';
  if (days === 1) return '1 day';
  return `${days} days`;
}

function safeJsonParse<T>(str: string | null, fallback: T): T {
  if (!str) return fallback;
  try { return JSON.parse(str); } catch { return fallback; }
}

function typeColor(type: string) {
  switch (type) {
    case 'realization': return 'border-[#EBFA13]/40 text-[#EBFA13]';
    case 'ideas': return 'border-[#22d3ee]/40 text-[#22d3ee]';
    case 'student': return 'border-[#a78bfa]/40 text-[#a78bfa]';
    case 'invited': return 'border-white/30 text-white/60';
    default: return 'border-white/20 text-white/40';
  }
}

export default function CompetitionDetailPage() {
  const [slug, setSlug] = useState('');
  const [comp, setComp] = useState<Competition | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const parts = window.location.pathname.split('/');
    setSlug(parts[parts.length - 1] || '');
  }, []);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/competitions/${slug}`)
      .then(res => {
        if (!res.ok) { setNotFound(true); setLoading(false); return null; }
        return res.json();
      })
      .then(data => {
        if (data && !data.error) setComp(data);
        else if (data) setNotFound(true);
        setLoading(false);
      })
      .catch(() => { setNotFound(true); setLoading(false); });
  }, [slug]);

  const prizes = safeJsonParse<{ place: string; amount: number; description?: string }[]>(comp?.prizeBreakdown ?? null, []);
  const criteria = safeJsonParse<{ name: string; weight: number; description?: string }[]>(comp?.evaluationCriteria ?? null, []);
  const jury = safeJsonParse<{ name: string; title: string }[]>(comp?.juryMembers ?? null, []);
  const tags = comp?.tags?.split(',').map(t => t.trim()).filter(Boolean) || [];

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col bg-black font-sans text-white">
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-40">
          <div className="flex flex-col items-center gap-4">
            <div className="h-8 w-8 border-2 border-white/20 border-t-[#EBFA13] rounded-full animate-spin" />
            <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.15em]">Loading competition</span>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !comp) {
    return (
      <div className="flex min-h-screen flex-col bg-black font-sans text-white">
        <Navbar />
        <div className="flex-1 flex items-center justify-center pt-40">
          <div className="flex flex-col items-center gap-4 text-center">
            <span className="font-mono text-[80px] font-light text-white/[0.06]">404</span>
            <p className="text-white/50 text-[14px]">Competition not found</p>
            <a href="/competitions" className="text-[#EBFA13] text-[12px] font-mono uppercase tracking-[0.12em] mt-4 hover:underline">
              Back to competitions
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full min-h-[50vh] overflow-hidden">
        {comp.bannerUrl && (
          <img src={comp.bannerUrl} alt={comp.title} className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="relative z-10 flex flex-col justify-end h-full min-h-[50vh] px-5 sm:px-10 lg:px-14 pb-12 pt-40">
          <div className="max-w-[1280px] mx-auto w-full">
            <a href="/competitions" className="inline-flex items-center gap-2 text-white/40 hover:text-white/70 text-[11px] font-mono uppercase tracking-[0.12em] mb-8 transition-colors">
              <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M10.5 6H1.5M5 2.5L1.5 6L5 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              All Competitions
            </a>
            <div className="flex items-center gap-3 mb-4">
              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] ${typeColor(comp.type)}`}>
                {comp.type}
              </span>
              {comp.source !== 'archion' && (
                <span className="text-[9px] font-mono text-white/30 uppercase tracking-[0.1em]">via {comp.source.replace('_', ' ')}</span>
              )}
            </div>
            <h1 className="font-serif text-white leading-[1.08] tracking-[-0.025em] max-w-[800px]" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
              {comp.title}
            </h1>
            {comp.organizerName && (
              <p className="mt-4 font-mono text-[11px] text-white/40 uppercase tracking-[0.12em]">
                Organized by {comp.organizerUrl ? <a href={comp.organizerUrl} target="_blank" rel="noopener" className="text-white/60 hover:text-white/80 transition-colors">{comp.organizerName}</a> : comp.organizerName}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="w-full bg-[#0a0a0a] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">

            {/* Left column — brief + criteria */}
            <div className="w-full lg:w-[60%]">
              {/* Description */}
              <div className="mb-10">
                <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase mb-4">About This Competition</p>
                <p className="text-[14px] text-white/60 leading-[1.8] font-light">{comp.description}</p>
              </div>

              {/* Full brief */}
              {comp.brief && (
                <div className="mb-10">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase mb-4">Full Brief</p>
                  <div className="text-[13px] text-white/50 leading-[1.85] font-light whitespace-pre-line">{comp.brief}</div>
                </div>
              )}

              {/* Evaluation criteria */}
              {criteria.length > 0 && (
                <div className="mb-10">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase mb-6">Evaluation Criteria</p>
                  <div className="flex flex-col gap-4">
                    {criteria.map((c, i) => (
                      <div key={i} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] text-white/70 font-medium">{c.name}</span>
                          <span className="font-mono text-[11px] text-[#EBFA13]">{c.weight}%</span>
                        </div>
                        <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
                          <div className="h-full bg-[#EBFA13]/40 rounded-full" style={{ width: `${c.weight}%` }} />
                        </div>
                        {c.description && <p className="text-[11px] text-white/30 font-light">{c.description}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Jury */}
              {jury.length > 0 && (
                <div className="mb-10">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-white/30 uppercase mb-6">Jury</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {jury.map((j, i) => (
                      <div key={i} className="flex flex-col gap-1 rounded-xl border border-white/[0.08] bg-[#111111] px-5 py-4">
                        <span className="text-[14px] text-white font-medium">{j.name}</span>
                        <span className="text-[11px] text-white/35 font-light">{j.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <span key={tag} className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-[10px] font-mono text-white/35 uppercase tracking-[0.08em]">{tag}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Right column — sidebar */}
            <div className="w-full lg:w-[40%]">
              <div className="lg:sticky lg:top-8 rounded-2xl border border-white/[0.08] bg-[#111111] overflow-hidden">
                {/* Deadline banner */}
                <div className="bg-[#EBFA13] px-6 py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-black/60">Submission Deadline</span>
                    <span className="font-mono text-[13px] font-bold text-black">{daysUntil(comp.submissionDeadline)}</span>
                  </div>
                  <p className="text-[14px] font-medium text-black mt-1">{formatDate(comp.submissionDeadline)}</p>
                </div>

                <div className="px-6 py-6 flex flex-col gap-5">
                  {/* Prize */}
                  <div>
                    <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.15em]">Total Prize Pool</span>
                    <p className="text-[24px] font-light text-white tracking-[-0.02em] mt-1">{formatCurrency(comp.prizeTotal, comp.prizeCurrency)}</p>
                  </div>

                  {/* Prize breakdown */}
                  {prizes.length > 0 && (
                    <div className="border-t border-white/[0.06] pt-4">
                      <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.15em]">Prize Breakdown</span>
                      <div className="flex flex-col gap-2 mt-3">
                        {prizes.map((p, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <span className="text-[12px] text-white/50">{p.place}</span>
                            <span className="text-[12px] font-medium text-white/80">{formatCurrency(p.amount, comp.prizeCurrency)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Key dates */}
                  <div className="border-t border-white/[0.06] pt-4">
                    <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.15em]">Key Dates</span>
                    <div className="flex flex-col gap-2 mt-3">
                      {comp.registrationOpens && (
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] text-white/40">Registration Opens</span>
                          <span className="text-[11px] font-mono text-white/60">{formatDate(comp.registrationOpens)}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] text-white/40">Submission Deadline</span>
                        <span className="text-[11px] font-mono text-white/60">{formatDate(comp.submissionDeadline)}</span>
                      </div>
                      {comp.resultsDate && (
                        <div className="flex items-center justify-between">
                          <span className="text-[12px] text-white/40">Results</span>
                          <span className="text-[11px] font-mono text-white/60">{formatDate(comp.resultsDate)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="border-t border-white/[0.06] pt-4 flex flex-col gap-2">
                    {comp.location && (
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] text-white/40">Location</span>
                        <span className="text-[12px] text-white/70">{comp.location}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-white/40">Entry Fee</span>
                      <span className="text-[12px] text-white/70">{comp.entryFee > 0 ? formatCurrency(comp.entryFee, comp.prizeCurrency) : 'Free'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] text-white/40">Discipline</span>
                      <span className="text-[12px] text-white/70 capitalize">{comp.discipline}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <a href={`/dashboard/competitions/${comp.id}/submit`} className="mt-2 inline-flex items-center justify-center gap-3 bg-[#EBFA13] hover:bg-white text-black text-[11px] tracking-[0.18em] uppercase font-semibold px-6 py-3.5 rounded-full transition-all duration-300 w-full text-center">
                    Apply Now
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
