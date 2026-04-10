'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect, useMemo } from 'react';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface ScoredSubmission {
  id: string;
  title: string;
  finalScore: number;
  anonymousCode: string;
  competition: { title: string };
}

interface JuryData {
  scoredSubmissions: ScoredSubmission[];
  stats: {
    assignedCompetitions: number;
    pendingReviews: number;
    completedReviews: number;
    totalSubmissions: number;
  };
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

export default function CalibrationPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<JuryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetch(`/api/jury?userId=${user.id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load calibration data');
        return res.json();
      })
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [user]);

  const isLoading = authLoading || loading;

  // Compute calibration stats from scored submissions
  const calibrationStats = useMemo(() => {
    if (!data?.scoredSubmissions?.length) {
      return {
        avgScore: 0,
        variance: 0,
        highest: 0,
        lowest: 0,
        distribution: Array(10).fill(0),
        count: 0,
      };
    }

    const scores = data.scoredSubmissions
      .map((s) => s.finalScore)
      .filter((s) => s != null && !isNaN(s));

    if (!scores.length) {
      return {
        avgScore: 0,
        variance: 0,
        highest: 0,
        lowest: 0,
        distribution: Array(10).fill(0),
        count: 0,
      };
    }

    const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
    const variance = scores.reduce((sum, s) => sum + Math.pow(s - avg, 2), 0) / scores.length;
    const highest = Math.max(...scores);
    const lowest = Math.min(...scores);

    // Distribution: how many scores fall in each bucket (1-10)
    const distribution = Array(10).fill(0);
    scores.forEach((s) => {
      const bucket = Math.min(9, Math.max(0, Math.floor(s) - 1));
      distribution[bucket]++;
    });

    return { avgScore: avg, variance, highest, lowest, distribution, count: scores.length };
  }, [data]);

  const maxDistVal = Math.max(...calibrationStats.distribution, 1);

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="text-[#EBFA13] text-sm hover:underline">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 lg:px-10 py-8 space-y-8">

      {/* ─── HEADER ─── */}
      <header className="space-y-1">
        {isLoading ? (
          <>
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </>
        ) : (
          <>
            <h1 className="text-[24px] font-light text-white tracking-[-0.02em]">
              Score Calibration
            </h1>
            <p className="font-mono text-[11px] tracking-[0.08em] text-white/25 uppercase">
              Your scoring patterns and consistency analysis
            </p>
          </>
        )}
      </header>

      {/* ─── STATS ROW ─── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          <>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-3">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-8 w-16" />
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 14V9M6 14V6M10 14V4M14 14V2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Average Score</span>
              </div>
              <p className="text-[28px] font-light text-[#EBFA13] leading-none">
                {calibrationStats.avgScore.toFixed(1)}
                <span className="text-[13px] text-white/20 ml-1">/ 10</span>
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9h12M3 5h4M11 5h4M5 13h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Score Variance</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {calibrationStats.variance.toFixed(2)}
              </p>
              <p className="font-mono text-[9px] tracking-[0.12em] text-white/20">
                {calibrationStats.variance < 2 ? 'Very consistent' : calibrationStats.variance < 4 ? 'Moderate spread' : 'Wide spread'}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 3v12M5 7l4-4 4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Highest Score</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {calibrationStats.highest.toFixed(1)}
              </p>
            </div>

            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-white/25">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 15V3M5 11l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Lowest Score</span>
              </div>
              <p className="text-[28px] font-light text-white leading-none">
                {calibrationStats.lowest.toFixed(1)}
              </p>
            </div>
          </>
        )}
      </section>

      {/* ─── TWO-COLUMN ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.67fr] gap-6">

        {/* LEFT: Distribution Chart */}
        <section className="space-y-4">
          <h2 className="text-[15px] font-semibold text-white">Score Distribution</h2>

          <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6">
            {isLoading ? (
              <div className="flex items-end gap-3 h-[200px]">
                {Array(10).fill(0).map((_, i) => (
                  <Skeleton key={i} className="flex-1" style={{ height: `${20 + Math.random() * 80}%` } as React.CSSProperties} />
                ))}
              </div>
            ) : calibrationStats.count === 0 ? (
              <div className="flex items-center justify-center h-[200px]">
                <p className="text-[13px] text-white/20">No scored submissions yet.</p>
              </div>
            ) : (
              <>
                {/* Bar chart */}
                <div className="flex items-end gap-3 h-[200px] mb-4">
                  {calibrationStats.distribution.map((count, i) => {
                    const heightPct = maxDistVal > 0 ? (count / maxDistVal) * 100 : 0;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                        <span className="font-mono text-[9px] text-white/30 mb-1">
                          {count > 0 ? count : ''}
                        </span>
                        <div
                          className="w-full rounded-t-md transition-all duration-500 ease-out"
                          style={{
                            height: `${Math.max(heightPct, count > 0 ? 4 : 0)}%`,
                            backgroundColor: i >= 6 ? '#EBFA13' : i >= 3 ? '#f59e0b' : '#ef4444',
                            opacity: count > 0 ? 0.8 : 0.15,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
                {/* Labels */}
                <div className="flex gap-3">
                  {Array(10).fill(0).map((_, i) => (
                    <div key={i} className="flex-1 text-center font-mono text-[10px] text-white/25">
                      {i + 1}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
                  <span className="font-mono text-[9px] text-white/20">Low scores</span>
                  <span className="font-mono text-[9px] text-white/20">High scores</span>
                </div>
              </>
            )}
          </div>
        </section>

        {/* RIGHT: Calibration Tips */}
        <section className="space-y-4">
          <h2 className="text-[15px] font-semibold text-white">Calibration Guidance</h2>

          <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 space-y-5">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#EBFA13]/10 flex items-center justify-center">
                  <span className="font-mono text-[9px] font-bold text-[#EBFA13]">1</span>
                </div>
                <div>
                  <p className="text-[13px] text-white/70 font-medium mb-0.5">Use the full range</p>
                  <p className="text-[11px] text-white/30 leading-[1.5]">
                    Aim to use scores from 1-10. Avoid clustering all scores in the 5-7 range. Truly exceptional work deserves a 9-10, and poor work should be rated accordingly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#EBFA13]/10 flex items-center justify-center">
                  <span className="font-mono text-[9px] font-bold text-[#EBFA13]">2</span>
                </div>
                <div>
                  <p className="text-[13px] text-white/70 font-medium mb-0.5">Score each criterion independently</p>
                  <p className="text-[11px] text-white/30 leading-[1.5]">
                    A submission might excel in innovation but lack in feasibility. Evaluate each dimension on its own merits.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#EBFA13]/10 flex items-center justify-center">
                  <span className="font-mono text-[9px] font-bold text-[#EBFA13]">3</span>
                </div>
                <div>
                  <p className="text-[13px] text-white/70 font-medium mb-0.5">Be consistent across submissions</p>
                  <p className="text-[11px] text-white/30 leading-[1.5]">
                    Apply the same standards throughout. If you notice scoring drift mid-session, consider revisiting earlier evaluations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#EBFA13]/10 flex items-center justify-center">
                  <span className="font-mono text-[9px] font-bold text-[#EBFA13]">4</span>
                </div>
                <div>
                  <p className="text-[13px] text-white/70 font-medium mb-0.5">Provide meaningful comments</p>
                  <p className="text-[11px] text-white/30 leading-[1.5]">
                    Comments help other jury members understand your reasoning and provide valuable feedback to architects.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#EBFA13]/10 flex items-center justify-center">
                  <span className="font-mono text-[9px] font-bold text-[#EBFA13]">5</span>
                </div>
                <div>
                  <p className="text-[13px] text-white/70 font-medium mb-0.5">Review anonymously</p>
                  <p className="text-[11px] text-white/30 leading-[1.5]">
                    Submissions are shown with anonymous codes only. Focus solely on the design quality, not the architect's identity or reputation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Score Reference */}
          <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6">
            <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-4">
              Score Reference
            </p>
            <div className="space-y-2">
              {[
                { range: '9-10', label: 'Exceptional', color: '#EBFA13' },
                { range: '7-8', label: 'Strong', color: '#EBFA13' },
                { range: '5-6', label: 'Competent', color: '#f59e0b' },
                { range: '3-4', label: 'Below Average', color: '#f59e0b' },
                { range: '1-2', label: 'Poor', color: '#ef4444' },
              ].map((ref) => (
                <div key={ref.range} className="flex items-center gap-3">
                  <span
                    className="flex-shrink-0 font-mono text-[11px] font-semibold w-10 text-right"
                    style={{ color: ref.color }}
                  >
                    {ref.range}
                  </span>
                  <div className="h-px flex-1 bg-white/[0.04]" />
                  <span className="text-[11px] text-white/35">{ref.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
