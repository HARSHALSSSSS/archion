'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/lib/auth';
import { formatDistanceToNow } from 'date-fns';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface ScrapeLog {
  id: string;
  status: string;
  competitionsFound: number | null;
  competitionsNew: number | null;
  competitionsUpdated: number | null;
  durationMs: number | null;
  startedAt: string;
  completedAt: string | null;
}

interface ScraperSource {
  id: string;
  name: string;
  baseUrl: string;
  scraperType: string;
  scraperConfig: string | null;
  status: string;
  lastScrapedAt: string | null;
  lastError: string | null;
  totalCompetitions: number;
  scrapeIntervalHrs: number;
  logs: ScrapeLog[];
}

interface RunResult {
  success: boolean;
  found: number;
  new: number;
  updated: number;
  durationMs: number;
}

interface CronResult {
  ok: boolean;
  triggeredAt: string;
  totalDurationMs: number;
  activeSources: number;
  scraped: number;
  skipped: number;
  results: Array<{
    source: string;
    success: boolean;
    found: number;
    new: number;
    updated: number;
    durationMs: number;
    error?: string;
  }>;
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function IconRefresh() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M11.5 2.5v3h-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 11.5v-3h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.7 5a4.5 4.5 0 0 1 7.6-1l1.2 1.5M1.5 8.5L2.7 10a4.5 4.5 0 0 0 7.6-1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPause() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="3.5" y="2.5" width="2.5" height="9" rx="0.5" stroke="currentColor" strokeWidth="1.1" />
      <rect x="8" y="2.5" width="2.5" height="9" rx="0.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function IconPlay() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M4 2.5l7.5 4.5L4 11.5V2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

function IconPlus() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M7 2.5v9M2.5 7h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.1" />
      <ellipse cx="7" cy="7" rx="2.5" ry="5.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M1.5 7h11" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function IconSettings() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.1" />
      <path d="M7 1v2M7 11v2M1 7h2M11 7h2M2.76 2.76l1.41 1.41M9.83 9.83l1.41 1.41M11.24 2.76l-1.41 1.41M4.17 9.83l-1.41 1.41" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Spinner({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   STATUS BADGE
   ═══════════════════════════════════════════════════ */

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { dot: string; bg: string; text: string }> = {
    active: { dot: 'bg-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', text: 'text-emerald-400' },
    paused: { dot: 'bg-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20', text: 'text-yellow-400' },
    error: { dot: 'bg-red-400', bg: 'bg-red-500/10 border-red-500/20', text: 'text-red-400' },
  };
  const c = config[status] || config.active;

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] ${c.bg} ${c.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {status}
    </span>
  );
}

function LogStatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    completed: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    started: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    failed: 'bg-red-500/10 border-red-500/20 text-red-400',
  };
  return (
    <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] ${styles[status] || styles.started}`}>
      {status}
    </span>
  );
}

/* ═══════════════════════════════════════════════════
   ADD SOURCE MODAL
   ═══════════════════════════════════════════════════ */

function AddSourceModal({
  onClose,
  onAdd,
}: {
  onClose: () => void;
  onAdd: (data: { name: string; baseUrl: string; scraperType: string; scrapeIntervalHrs: number }) => void;
}) {
  const [name, setName] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [scraperType, setScraperType] = useState('html');
  const [interval, setInterval] = useState('24');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !baseUrl.trim()) return;
    setSubmitting(true);
    onAdd({ name: name.trim(), baseUrl: baseUrl.trim(), scraperType, scrapeIntervalHrs: parseInt(interval) || 24 });
  };

  const inputClass = 'w-full rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white placeholder:text-white/25 outline-none transition-colors focus:border-white/[0.2]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <div
        className="w-full max-w-[480px] rounded-xl border border-white/[0.08] bg-[#111111] p-6 mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[16px] font-semibold text-white">Add Source</h3>
          <button onClick={onClose} className="text-white/30 hover:text-white/60 transition-colors">
            <IconClose />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-white/50">Source Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Archdaily Competitions"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[12px] font-medium text-white/50">Base URL</label>
            <input
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://competitions.example.com"
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-white/50">Scraper Type</label>
              <select
                value={scraperType}
                onChange={(e) => setScraperType(e.target.value)}
                className="w-full appearance-none rounded-lg border border-white/[0.08] bg-[#141414] px-4 py-2.5 text-[13px] text-white outline-none transition-colors focus:border-white/[0.2]"
              >
                <option value="html" className="bg-[#141414]">HTML Scraper</option>
                <option value="api" className="bg-[#141414]">API Client</option>
                <option value="rss" className="bg-[#141414]">RSS Feed</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-white/50">Interval (hours)</label>
              <input
                type="number"
                value={interval}
                onChange={(e) => setInterval(e.target.value)}
                min="1"
                max="168"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-6 pt-5 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-4 py-2 text-[12px] font-medium text-white/50 transition-all hover:text-white/70"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim() || !baseUrl.trim() || submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-5 py-2 text-[12px] font-semibold text-black transition-all hover:bg-[#d9e812] disabled:opacity-40"
          >
            {submitting ? <Spinner size={12} /> : <IconPlus />}
            Add Source
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function ScraperDashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [sources, setSources] = useState<ScraperSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [runningIds, setRunningIds] = useState<Set<string>>(new Set());
  const [runResults, setRunResults] = useState<Record<string, RunResult>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [cronRunning, setCronRunning] = useState(false);
  const [cronResult, setCronResult] = useState<CronResult | null>(null);
  const [editingSourceId, setEditingSourceId] = useState<string | null>(null);
  const [editInterval, setEditInterval] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [saving, setSaving] = useState(false);

  /* Fetch sources */
  const fetchSources = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/scraper/sources');
      if (!res.ok) throw new Error('Failed to load sources');
      const data = await res.json();
      setSources(data);
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load sources');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && user) fetchSources();
  }, [authLoading, user, fetchSources]);

  /* Run scraper */
  const handleRun = async (sourceId: string) => {
    setRunningIds((prev) => new Set(prev).add(sourceId));
    setRunResults((prev) => {
      const next = { ...prev };
      delete next[sourceId];
      return next;
    });

    try {
      const res = await fetch('/api/admin/scraper/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceId }),
      });
      if (!res.ok) throw new Error('Scrape failed');
      const result = await res.json();
      setRunResults((prev) => ({ ...prev, [sourceId]: result }));
      // Refresh sources to get updated data
      await fetchSources();
    } catch {
      setRunResults((prev) => ({
        ...prev,
        [sourceId]: { success: false, found: 0, new: 0, updated: 0, durationMs: 0 },
      }));
    } finally {
      setRunningIds((prev) => {
        const next = new Set(prev);
        next.delete(sourceId);
        return next;
      });
    }
  };

  /* Toggle pause/resume */
  const handleToggleStatus = async (source: ScraperSource) => {
    const newStatus = source.status === 'active' ? 'paused' : 'active';
    try {
      await fetch('/api/admin/scraper/sources', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: source.id, status: newStatus }),
      });
      setSources((prev) =>
        prev.map((s) => (s.id === source.id ? { ...s, status: newStatus } : s))
      );
    } catch {
      // silent fail for demo
    }
  };

  /* Add source */
  const handleAddSource = async (data: { name: string; baseUrl: string; scraperType: string; scrapeIntervalHrs: number }) => {
    try {
      const res = await fetch('/api/admin/scraper/sources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to create source');
      setShowAddModal(false);
      await fetchSources();
    } catch {
      // silent fail for demo
    }
  };

  /* Run all due sources (cron trigger) */
  const handleRunAllDue = async () => {
    setCronRunning(true);
    setCronResult(null);
    try {
      const res = await fetch('/api/cron/scrape', { method: 'POST' });
      if (!res.ok) throw new Error('Cron scrape failed');
      const data: CronResult = await res.json();
      setCronResult(data);
      await fetchSources();
    } catch {
      setCronResult({ ok: false, triggeredAt: new Date().toISOString(), totalDurationMs: 0, activeSources: 0, scraped: 0, skipped: 0, results: [] });
    } finally {
      setCronRunning(false);
    }
  };

  /* Computed stats */
  const totalSources = sources.length;
  const activeSources = sources.filter((s) => s.status === 'active').length;
  const totalCompetitions = sources.reduce((sum, s) => sum + s.totalCompetitions, 0);
  const lastScrape = sources
    .filter((s) => s.lastScrapedAt)
    .sort((a, b) => new Date(b.lastScrapedAt!).getTime() - new Date(a.lastScrapedAt!).getTime())[0]
    ?.lastScrapedAt;

  /* Loading state */
  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner size={20} />
          <span className="text-[12px] text-white/25">Loading scraper dashboard...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button onClick={fetchSources} className="text-[#EBFA13] text-sm hover:underline">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-8 lg:px-10 lg:py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
          Admin
        </p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
          Competition Aggregation
        </h1>
        <p className="text-[13px] text-white/30 mt-1">
          Monitor and manage external competition sources
        </p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
            Total Sources
          </p>
          <p className="text-[28px] font-light text-white leading-none">{totalSources}</p>
        </div>
        <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
            Active Sources
          </p>
          <p className="text-[28px] font-light text-white leading-none">
            {activeSources}
            <span className="text-[12px] text-white/20 ml-1">/ {totalSources}</span>
          </p>
        </div>
        <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
            Total Competitions
          </p>
          <p className="text-[28px] font-light text-white leading-none">{totalCompetitions}</p>
        </div>
        <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
          <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
            Last Scrape
          </p>
          <p className="text-[14px] font-medium text-white/60 mt-1">
            {lastScrape ? formatDistanceToNow(new Date(lastScrape), { addSuffix: true }) : 'Never'}
          </p>
        </div>
      </div>

      {/* Auto-Scrape Cron Panel */}
      <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              <h3 className="text-[16px] font-semibold text-white">Auto-Scrape Schedule</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active
              </span>
            </div>
            <p className="text-[12px] text-white/30">
              Cron runs every 12 hours — scrapes all active sources that are past their configured interval.
              {' '}Powered by <code className="text-white/40 bg-white/[0.06] px-1.5 py-0.5 rounded text-[11px]">/api/cron/scrape</code>
            </p>
          </div>
          <button
            onClick={handleRunAllDue}
            disabled={cronRunning}
            className="inline-flex items-center gap-2 rounded-lg bg-white/[0.06] border border-white/[0.08] px-5 py-2.5 text-[12px] font-semibold text-white transition-all hover:bg-white/[0.1] disabled:opacity-50 shrink-0"
          >
            {cronRunning ? <Spinner size={12} /> : <IconRefresh />}
            {cronRunning ? 'Running All...' : 'Run All Due Now'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.04] px-4 py-3">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20 block mb-1">Schedule</span>
            <p className="text-[13px] font-medium text-white/60">Every 12h</p>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.04] px-4 py-3">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20 block mb-1">Due Sources</span>
            <p className="text-[13px] font-medium text-white/60">
              {sources.filter((s) => {
                if (s.status !== 'active') return false;
                if (!s.lastScrapedAt) return true;
                const intervalMs = (s.scrapeIntervalHrs || 12) * 60 * 60 * 1000;
                return (Date.now() - new Date(s.lastScrapedAt).getTime()) >= intervalMs;
              }).length}
              <span className="text-white/20 ml-1">/ {activeSources}</span>
            </p>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.04] px-4 py-3">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20 block mb-1">Next Cron</span>
            <p className="text-[13px] font-medium text-white/60">
              {(() => {
                const nextDue = sources
                  .filter((s) => s.status === 'active' && s.lastScrapedAt)
                  .map((s) => new Date(s.lastScrapedAt!).getTime() + (s.scrapeIntervalHrs || 12) * 60 * 60 * 1000)
                  .sort((a, b) => a - b)[0];
                if (!nextDue) return 'Immediately';
                if (nextDue <= Date.now()) return 'Overdue';
                return formatDistanceToNow(new Date(nextDue), { addSuffix: true });
              })()}
            </p>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.04] px-4 py-3">
            <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20 block mb-1">Endpoint</span>
            <p className="text-[11px] font-mono text-white/40 truncate mt-0.5">GET /api/cron/scrape</p>
          </div>
        </div>

        {/* Cron run result */}
        {cronResult && (
          <div className="mt-4">
            {cronResult.ok ? (
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
                <p className="text-[12px] text-emerald-400 mb-1">
                  Cron completed in {(cronResult.totalDurationMs / 1000).toFixed(1)}s — {cronResult.scraped} source{cronResult.scraped !== 1 ? 's' : ''} scraped, {cronResult.skipped} skipped (not due)
                </p>
                {cronResult.results.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {cronResult.results.map((r, i) => (
                      <p key={i} className={`text-[11px] ${r.success ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
                        {r.success ? '\u2713' : '\u2717'} {r.source}: {r.success ? `${r.found} found, ${r.new} new, ${r.updated} updated` : r.error}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3">
                <p className="text-[12px] text-red-400">Cron scrape failed. Check server logs for details.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Source Cards */}
      <div className="space-y-5 mb-8">
        {sources.map((source) => {
          const isRunning = runningIds.has(source.id);
          const result = runResults[source.id];

          return (
            <div
              key={source.id}
              className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-6 pb-0">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 mb-1.5">
                      <h3 className="text-[16px] font-semibold text-white truncate">{source.name}</h3>
                      <StatusBadge status={source.status} />
                    </div>
                    <div className="flex items-center gap-1.5 text-white/25">
                      <IconGlobe />
                      <span className="text-[12px] text-white/30 truncate">{source.baseUrl}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleRun(source.id)}
                      disabled={isRunning}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-4 py-2 text-[11px] font-semibold text-black transition-all hover:bg-[#d9e812] disabled:opacity-50"
                    >
                      {isRunning ? <Spinner size={12} /> : <IconRefresh />}
                      {isRunning ? 'Running...' : 'Run Now'}
                    </button>
                    <button
                      onClick={() => handleToggleStatus(source)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-white/50 transition-all hover:text-white/70"
                    >
                      {source.status === 'active' ? (
                        <>
                          <IconPause />
                          Pause
                        </>
                      ) : (
                        <>
                          <IconPlay />
                          Resume
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        if (editingSourceId === source.id) { setEditingSourceId(null); }
                        else { setEditingSourceId(source.id); setEditUrl(source.baseUrl); setEditInterval(String(source.scrapeIntervalHrs)); }
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-medium transition-all ${editingSourceId === source.id ? 'border-[#EBFA13]/30 bg-[#EBFA13]/10 text-[#EBFA13]' : 'border-white/[0.08] bg-white/[0.04] text-white/50 hover:text-white/70'}`}
                    >
                      <IconSettings />
                      {editingSourceId === source.id ? 'Close Config' : 'Edit Config'}
                    </button>
                  </div>
                </div>

                {/* Inline config editor */}
                {editingSourceId === source.id && (
                  <div className="mt-4 rounded-lg border border-white/[0.06] bg-white/[0.02] p-4 space-y-3">
                    <p className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/25">Source Configuration</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-[11px] text-white/40">Base URL</label>
                        <input
                          type="url"
                          value={editUrl}
                          onChange={(e) => setEditUrl(e.target.value)}
                          className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-3 py-2 text-[12px] text-white outline-none focus:border-white/[0.2] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[11px] text-white/40">Interval (hours)</label>
                        <input
                          type="number"
                          min="1"
                          max="168"
                          value={editInterval}
                          onChange={(e) => setEditInterval(e.target.value)}
                          className="w-full rounded-lg border border-white/[0.08] bg-[#141414] px-3 py-2 text-[12px] text-white outline-none focus:border-white/[0.2] transition-colors"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-1">
                      <button onClick={() => setEditingSourceId(null)} className="rounded-lg border border-white/[0.08] px-3 py-1.5 text-[11px] text-white/40 hover:text-white/60 transition-colors">Cancel</button>
                      <button
                        disabled={saving}
                        onClick={async () => {
                          setSaving(true);
                          try {
                            const res = await fetch('/api/admin/scraper/sources', {
                              method: 'PUT',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ id: source.id, baseUrl: editUrl, scrapeIntervalHrs: parseInt(editInterval) || source.scrapeIntervalHrs }),
                            });
                            if (res.ok) { fetchSources(); setEditingSourceId(null); }
                          } catch { /* ignore */ } finally { setSaving(false); }
                        }}
                        className="rounded-lg bg-[#EBFA13] px-4 py-1.5 text-[11px] font-semibold text-black hover:bg-[#d9e812] disabled:opacity-50 transition-all"
                      >
                        {saving ? 'Saving...' : 'Save Config'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Stats row */}
                <div className="flex items-center gap-6 mb-4">
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/20">Competitions</span>
                    <p className="text-[15px] font-medium text-white mt-0.5">{source.totalCompetitions}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/20">Interval</span>
                    <p className="text-[15px] font-medium text-white mt-0.5">{source.scrapeIntervalHrs}h</p>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/20">Last Scraped</span>
                    <p className="text-[13px] font-medium text-white/60 mt-0.5">
                      {source.lastScrapedAt
                        ? formatDistanceToNow(new Date(source.lastScrapedAt), { addSuffix: true })
                        : 'Never'}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/20">Type</span>
                    <p className="text-[13px] font-medium text-white/60 mt-0.5 uppercase">{source.scraperType}</p>
                  </div>
                </div>
              </div>

              {/* Run Result Banner */}
              {result && (
                <div className="mx-6 mb-4">
                  {result.success ? (
                    <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
                      <p className="text-[12px] text-emerald-400">
                        Scrape completed: {result.found} found, {result.new} new, {result.updated} updated ({result.durationMs}ms)
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3">
                      <p className="text-[12px] text-red-400">Scrape failed. Check logs for details.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Error Banner */}
              {source.lastError && (
                <div className="mx-6 mb-4">
                  <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3">
                    <p className="font-mono text-[9px] tracking-[0.15em] uppercase text-red-400/60 mb-1">Last Error</p>
                    <p className="text-[12px] text-red-400">{source.lastError}</p>
                  </div>
                </div>
              )}

              {/* Recent Logs */}
              {source.logs.length > 0 && (
                <div className="mx-6 mb-6">
                  <p className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/20 mb-3">
                    Recent Logs
                  </p>
                  <div className="rounded-lg border border-white/[0.04] overflow-hidden">
                    {/* Log table header */}
                    <div className="grid grid-cols-[80px_1fr_1fr_1fr_80px_1fr] gap-2 px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.04]">
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">Status</span>
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">Found</span>
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">New</span>
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">Updated</span>
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20">Duration</span>
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-white/20 text-right">Time</span>
                    </div>

                    {/* Log rows */}
                    {source.logs.slice(0, 5).map((log) => (
                      <div
                        key={log.id}
                        className="grid grid-cols-[80px_1fr_1fr_1fr_80px_1fr] gap-2 px-4 py-2.5 border-b border-white/[0.04] last:border-b-0"
                      >
                        <span><LogStatusBadge status={log.status} /></span>
                        <span className="text-[12px] text-white/50">{log.competitionsFound ?? '--'}</span>
                        <span className="text-[12px] text-white/50">{log.competitionsNew ?? '--'}</span>
                        <span className="text-[12px] text-white/50">{log.competitionsUpdated ?? '--'}</span>
                        <span className="text-[12px] text-white/30">
                          {log.durationMs != null ? `${(log.durationMs / 1000).toFixed(1)}s` : '--'}
                        </span>
                        <span className="text-[11px] text-white/25 text-right">
                          {formatDistanceToNow(new Date(log.startedAt), { addSuffix: true })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty logs state */}
              {source.logs.length === 0 && (
                <div className="mx-6 mb-6">
                  <p className="text-[12px] text-white/20 text-center py-4">No scrape logs yet. Run the scraper to get started.</p>
                </div>
              )}
            </div>
          );
        })}

        {/* Empty state */}
        {sources.length === 0 && (
          <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-12 text-center">
            <p className="text-white/30 text-[14px] mb-2">No sources configured</p>
            <p className="text-white/20 text-[12px]">Add a competition source to start aggregating.</p>
          </div>
        )}
      </div>

      {/* Add Source Button */}
      <button
        onClick={() => setShowAddModal(true)}
        className="inline-flex items-center gap-2 rounded-lg bg-[#EBFA13] px-5 py-2.5 text-[12px] font-semibold text-black transition-all hover:bg-[#d9e812]"
      >
        <IconPlus />
        Add Source
      </button>

      {/* Add Source Modal */}
      {showAddModal && (
        <AddSourceModal onClose={() => setShowAddModal(false)} onAdd={handleAddSource} />
      )}
    </div>
  );
}
