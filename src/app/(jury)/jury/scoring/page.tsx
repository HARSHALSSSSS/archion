'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect, useCallback } from 'react';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface Competition {
  id: string;
  title: string;
  type: string;
  brief?: string;
  description?: string;
}

interface Submission {
  id: string;
  title: string;
  anonymousCode: string;
  description: string;
  status: string;
  competition: Competition;
  files?: string[];
}

interface Scores {
  designQuality: number;
  innovation: number;
  feasibility: number;
  sustainability: number;
  presentation: number;
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function IconChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconFile() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 1H3.5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V4.5L8 1Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
      <path d="M8 1v3.5h3.5" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/>
    </svg>
  );
}

function IconCheck() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 8.5l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   SCORING SLIDER
   ═══════════════════════════════════════════════════ */

function ScoringSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (val: number) => void;
}) {
  const pct = ((value - 1) / 9) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-medium text-white/60">{label}</span>
        <span className="font-mono text-[13px] font-semibold text-[#EBFA13]">{value}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={1}
          max={10}
          step={1}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
          className="scoring-slider w-full h-2 appearance-none rounded-full outline-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, #EBFA13 0%, #EBFA13 ${pct}%, rgba(255,255,255,0.06) ${pct}%, rgba(255,255,255,0.06) 100%)`,
          }}
        />
        {/* Tick marks */}
        <div className="flex justify-between px-[2px] mt-1">
          {Array.from({ length: 10 }, (_, i) => (
            <span
              key={i}
              className={`text-[8px] font-mono ${i + 1 === value ? 'text-[#EBFA13]' : 'text-white/10'}`}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SKELETON
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function ScoringPage() {
  const { user, loading: authLoading } = useAuth();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [scores, setScores] = useState<Scores>({
    designQuality: 5,
    innovation: 5,
    feasibility: 5,
    sustainability: 5,
    presentation: 5,
  });
  const [comments, setComments] = useState('');

  // Track which submissions have been scored in this session
  const [scoredIds, setScoredIds] = useState<Set<string>>(new Set());

  const fetchSubmissions = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/jury?userId=${user.id}`);
      if (!res.ok) throw new Error('Failed to load submissions');
      const data = await res.json();
      setSubmissions(data.submissions || []);
      setLoading(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  const isLoading = authLoading || loading;
  const current = submissions[currentIndex] || null;
  const totalPending = submissions.length;
  const reviewedCount = scoredIds.size;

  // Compute total score (simple average)
  const totalScore = parseFloat(
    (
      (scores.designQuality + scores.innovation + scores.feasibility + scores.sustainability + scores.presentation) / 5
    ).toFixed(1)
  );

  // Reset form when navigating to a new submission
  const resetForm = useCallback(() => {
    setScores({
      designQuality: 5,
      innovation: 5,
      feasibility: 5,
      sustainability: 5,
      presentation: 5,
    });
    setComments('');
    setSubmitted(false);
  }, []);

  const goToNext = useCallback(() => {
    if (currentIndex < submissions.length - 1) {
      setCurrentIndex((i) => i + 1);
      resetForm();
    }
  }, [currentIndex, submissions.length, resetForm]);

  const goToPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      resetForm();
    }
  }, [currentIndex, resetForm]);

  // Submit score
  const handleSubmitScore = async () => {
    if (!current || !user || submitting) return;
    setSubmitting(true);
    setSubmitted(false);

    try {
      const res = await fetch('/api/jury', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId: current.id,
          scores,
          totalScore,
          comments,
          juryUserId: user.id,
        }),
      });

      if (!res.ok) throw new Error('Failed to submit score');

      setScoredIds((prev) => new Set(prev).add(current.id));
      setSubmitted(true);

      // Auto-advance after 1.5s
      setTimeout(() => {
        if (currentIndex < submissions.length - 1) {
          goToNext();
        }
      }, 1500);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  /* ─── Loading state ─── */
  if (isLoading) {
    return (
      <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8 space-y-6">
        <Skeleton className="h-7 w-48" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.65fr] gap-6">
          <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 space-y-4">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-40 w-full" />
          </div>
          <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 space-y-4">
            <Skeleton className="h-5 w-28" />
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-2 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ─── Error state ─── */
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button onClick={() => { setError(null); fetchSubmissions(); }} className="text-[#EBFA13] text-sm hover:underline">
            Retry
          </button>
        </div>
      </div>
    );
  }

  /* ─── Empty state ─── */
  if (!submissions.length) {
    return (
      <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8">
        <h1 className="text-[24px] font-light text-white tracking-[-0.02em] mb-8">Scoring Queue</h1>
        <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-12 text-center">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-4 text-white/[0.06]">
            <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M14 20l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p className="text-[15px] text-white/30 mb-1">All caught up</p>
          <p className="text-[12px] text-white/15">No submissions are waiting for review right now.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8 space-y-6">

      {/* ─── HEADER + NAVIGATION ─── */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-[24px] font-light text-white tracking-[-0.02em]">Scoring Queue</h1>
          <p className="font-mono text-[11px] tracking-[0.08em] text-white/25 uppercase mt-1">
            {reviewedCount} of {totalPending} reviewed this session
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={goToPrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-[12px] text-white/50 transition-colors hover:border-white/[0.15] hover:text-white/80 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <IconChevronLeft />
            <span>Previous</span>
          </button>
          <span className="font-mono text-[11px] text-white/30 px-2">
            {currentIndex + 1} / {totalPending}
          </span>
          <button
            onClick={goToNext}
            disabled={currentIndex >= submissions.length - 1}
            className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-[12px] text-white/50 transition-colors hover:border-white/[0.15] hover:text-white/80 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <IconChevronRight />
          </button>
        </div>
      </div>

      {/* ─── MAIN SCORING LAYOUT ─── */}
      {current && (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.65fr] gap-6">

          {/* ═══ LEFT: Submission Viewer (60%) ═══ */}
          <div className="space-y-4">
            {/* Submission Header Card */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6">
              {/* Anonymous code */}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[18px] font-bold text-[#EBFA13] tracking-[0.04em]">
                  {current.anonymousCode || current.id.slice(0, 8).toUpperCase()}
                </span>
                {scoredIds.has(current.id) && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EBFA13]/15 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#EBFA13]">
                    Scored
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="text-[18px] font-medium text-white mb-2">
                {current.title || 'Untitled Submission'}
              </h2>

              {/* Description */}
              <p className="text-[13px] text-white/40 leading-[1.7]">
                {current.description || 'No description provided for this submission.'}
              </p>
            </div>

            {/* File List */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-4">
                Submitted Files
              </p>
              <div className="space-y-2">
                {['Design_Drawings.pdf', 'Floor_Plans.dwg', 'Renders_3D.zip', 'Project_Statement.pdf'].map((file) => (
                  <div
                    key={file}
                    className="flex items-center gap-3 rounded-lg bg-white/[0.02] px-3 py-2.5 border border-white/[0.04]"
                  >
                    <span className="text-white/20 flex-shrink-0"><IconFile /></span>
                    <span className="text-[12px] text-white/50 flex-1 truncate">{file}</span>
                    <span className="font-mono text-[9px] text-white/15">
                      {(Math.random() * 10 + 1).toFixed(1)} MB
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Competition Brief */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-3">
                Competition Brief
              </p>
              <h3 className="text-[14px] font-medium text-white mb-2">{current.competition?.title || 'Competition'}</h3>
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-block rounded-full bg-white/[0.06] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-white/40">
                  {current.competition?.type || 'Open'}
                </span>
              </div>
              <p className="text-[12px] text-white/30 leading-[1.7]">
                {current.competition?.brief || current.competition?.description || 'Evaluate this submission based on design quality, innovation, feasibility, sustainability, and presentation. Consider how well the design responds to the brief requirements and site context.'}
              </p>
            </div>
          </div>

          {/* ═══ RIGHT: Scoring Panel (40%) ═══ */}
          <div className="space-y-4">

            {/* Scores */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-6">
                Evaluation Criteria
              </p>

              <div className="space-y-6">
                <ScoringSlider
                  label="Design Quality"
                  value={scores.designQuality}
                  onChange={(v) => setScores((prev) => ({ ...prev, designQuality: v }))}
                />
                <ScoringSlider
                  label="Innovation"
                  value={scores.innovation}
                  onChange={(v) => setScores((prev) => ({ ...prev, innovation: v }))}
                />
                <ScoringSlider
                  label="Feasibility"
                  value={scores.feasibility}
                  onChange={(v) => setScores((prev) => ({ ...prev, feasibility: v }))}
                />
                <ScoringSlider
                  label="Sustainability"
                  value={scores.sustainability}
                  onChange={(v) => setScores((prev) => ({ ...prev, sustainability: v }))}
                />
                <ScoringSlider
                  label="Presentation"
                  value={scores.presentation}
                  onChange={(v) => setScores((prev) => ({ ...prev, presentation: v }))}
                />
              </div>

              {/* Total Score */}
              <div className="mt-6 pt-5 border-t border-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-white/60">Total Score</span>
                  <span className="font-mono text-[24px] font-bold text-[#EBFA13]">
                    {totalScore}
                    <span className="text-[13px] text-white/20 ml-1">/ 10</span>
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden mt-3">
                  <div
                    className="h-full rounded-full transition-all duration-300 ease-out"
                    style={{
                      width: `${(totalScore / 10) * 100}%`,
                      background: totalScore >= 7 ? '#EBFA13' : totalScore >= 4 ? '#f59e0b' : '#ef4444',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6">
              <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-3">
                Comments
              </p>
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Add your evaluation notes and feedback..."
                rows={5}
                className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-3 text-[13px] text-white/70 placeholder:text-white/20 outline-none resize-none transition-colors focus:border-white/[0.2] leading-relaxed"
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmitScore}
              disabled={submitting || submitted}
              className={`w-full flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[13px] font-semibold tracking-[0.04em] transition-all ${
                submitted
                  ? 'bg-[#EBFA13]/20 text-[#EBFA13] cursor-default'
                  : submitting
                  ? 'bg-[#EBFA13]/50 text-black/60 cursor-wait'
                  : 'bg-[#EBFA13] text-black hover:bg-[#d9e812]'
              }`}
            >
              {submitted ? (
                <>
                  <IconCheck />
                  Score Submitted
                </>
              ) : submitting ? (
                <>
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-20" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Submitting...
                </>
              ) : (
                'Submit Score'
              )}
            </button>
          </div>
        </div>
      )}

      {/* ─── CUSTOM SLIDER STYLES ─── */}
      <style jsx global>{`
        .scoring-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #EBFA13;
          cursor: pointer;
          border: 2px solid #0a0a0a;
          box-shadow: 0 0 0 3px rgba(235, 250, 19, 0.2);
          transition: box-shadow 0.15s ease;
        }
        .scoring-slider::-webkit-slider-thumb:hover {
          box-shadow: 0 0 0 5px rgba(235, 250, 19, 0.3);
        }
        .scoring-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #EBFA13;
          cursor: pointer;
          border: 2px solid #0a0a0a;
          box-shadow: 0 0 0 3px rgba(235, 250, 19, 0.2);
        }
        .scoring-slider::-moz-range-track {
          height: 8px;
          border-radius: 9999px;
        }
      `}</style>
    </div>
  );
}
