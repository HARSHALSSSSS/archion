'use client';

import { useAuth } from '@/lib/auth';
import { useState, useEffect } from 'react';
import { format, differenceInDays } from 'date-fns';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface Competition {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: string;
  status: string;
  visibility: string;
  source: string;
  prizeTotal: number | null;
  prizeCurrency: string;
  entryFee: number;
  submissionDeadline: string;
  location: string | null;
  discipline: string;
  featured: boolean;
  tags: string | null;
  thumbnailUrl: string | null;
  organizerName: string | null;
  _count?: { submissions: number };
}

/* ═══════════════════════════════════════════════════
   INLINE SVG ICONS
   ═══════════════════════════════════════════════════ */

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/25">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function DotsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="7" cy="3.5" r="1" fill="currentColor"/>
      <circle cx="7" cy="7" r="1" fill="currentColor"/>
      <circle cx="7" cy="10.5" r="1" fill="currentColor"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   HELPERS
   ═══════════════════════════════════════════════════ */

function sourceColor(source: string) {
  switch (source) {
    case 'archion': return 'bg-[#EBFA13]/15 text-[#EBFA13] border-[#EBFA13]/30';
    case 'buildner': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
    case 'malcolm_reading': return 'bg-purple-500/15 text-purple-400 border-purple-500/30';
    case 'riba': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    default: return 'bg-white/10 text-white/40 border-white/20';
  }
}

function statusTabColor(status: string, isActive: boolean) {
  if (!isActive) return 'text-white/40 border-transparent hover:text-white/60';
  switch (status) {
    case 'all': return 'text-white border-white';
    case 'open': return 'text-green-400 border-green-400';
    case 'draft': return 'text-white/60 border-white/60';
    case 'judging': return 'text-amber-400 border-amber-400';
    case 'archived': return 'text-white/30 border-white/30';
    default: return 'text-white border-white';
  }
}

function statusBadgeClass(status: string) {
  switch (status) {
    case 'open': return 'bg-green-500/15 text-green-400';
    case 'draft': return 'bg-white/10 text-white/40';
    case 'judging': return 'bg-amber-500/15 text-amber-400';
    case 'archived': return 'bg-white/[0.06] text-white/25';
    case 'closed': return 'bg-red-500/15 text-red-400';
    default: return 'bg-white/10 text-white/40';
  }
}

function typeBadgeClass(type: string) {
  switch (type) {
    case 'realization': return 'bg-[#EBFA13]/15 text-[#EBFA13] border-[#EBFA13]/30';
    case 'ideas': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30';
    case 'student': return 'bg-purple-500/15 text-purple-400 border-purple-500/30';
    default: return 'bg-white/10 text-white/40 border-white/20';
  }
}

function formatCurrency(amount: number | null, currency: string) {
  if (!amount) return 'TBD';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || 'USD', maximumFractionDigits: 0 }).format(amount);
}

function formatSourceLabel(source: string) {
  return source.replace(/_/g, ' ');
}

/* ═══════════════════════════════════════════════════
   SKELETON
   ═══════════════════════════════════════════════════ */

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-white/[0.06] ${className}`} />;
}

/* ═══════════════════════════════════════════════════
   FILTER TABS
   ═══════════════════════════════════════════════════ */

const STATUS_TABS = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'draft', label: 'Draft' },
  { value: 'judging', label: 'Judging' },
  { value: 'archived', label: 'Archived' },
];

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function AdminCompetitionsPage() {
  const { user: authUser } = useAuth();
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Action dropdown
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Fetch competitions
  useEffect(() => {
    fetchCompetitions();
  }, []);

  function fetchCompetitions() {
    setLoading(true);
    // Fetch all competitions (admin view shows all statuses)
    fetch('/api/competitions?status=open')
      .then((res) => res.json())
      .then((openData) => {
        // Also fetch other statuses
        return Promise.all([
          openData,
          fetch('/api/competitions?status=draft').then(r => r.json()).catch(() => []),
          fetch('/api/competitions?status=judging').then(r => r.json()).catch(() => []),
          fetch('/api/competitions?status=archived').then(r => r.json()).catch(() => []),
          fetch('/api/competitions?status=closed').then(r => r.json()).catch(() => []),
        ]);
      })
      .then(([openData, draftData, judgingData, archivedData, closedData]) => {
        const all = [
          ...(Array.isArray(openData) ? openData : []),
          ...(Array.isArray(draftData) ? draftData : []),
          ...(Array.isArray(judgingData) ? judgingData : []),
          ...(Array.isArray(archivedData) ? archivedData : []),
          ...(Array.isArray(closedData) ? closedData : []),
        ];
        // Deduplicate by id
        const unique = Array.from(new Map(all.map((c: Competition) => [c.id, c])).values());
        setCompetitions(unique);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }

  // Filter competitions
  let filtered = competitions;
  if (activeTab !== 'all') {
    filtered = filtered.filter(c => c.status === activeTab);
  }
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.source.toLowerCase().includes(q) ||
      (c.location && c.location.toLowerCase().includes(q))
    );
  }

  // Sort by deadline
  filtered.sort((a, b) => new Date(b.submissionDeadline).getTime() - new Date(a.submissionDeadline).getTime());

  // Action handlers
  async function handleFeatureToggle(compId: string, currentFeatured: boolean) {
    setOpenDropdown(null);
    setCompetitions(prev =>
      prev.map(c => c.id === compId ? { ...c, featured: !currentFeatured } : c)
    );
    try {
      await fetch('/api/competitions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: compId, featured: !currentFeatured }),
      });
    } catch {
      setCompetitions(prev =>
        prev.map(c => c.id === compId ? { ...c, featured: currentFeatured } : c)
      );
    }
  }

  async function handleArchive(compId: string) {
    setOpenDropdown(null);
    setCompetitions(prev =>
      prev.map(c => c.id === compId ? { ...c, status: 'archived' } : c)
    );
    try {
      await fetch('/api/competitions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: compId, status: 'archived' }),
      });
    } catch {
      fetchCompetitions();
    }
  }

  /* Error state */
  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button
            onClick={() => { setError(null); fetchCompetitions(); }}
            className="text-[#EBFA13] text-sm hover:underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto py-2 space-y-6">

      {/* ─── HEADER ─── */}
      <div>
        <h1 className="text-[22px] font-light text-white tracking-[-0.02em]">
          Competition Moderation
        </h1>
        {!loading && (
          <p className="font-mono text-[11px] tracking-[0.08em] text-white/25 uppercase mt-1">
            {filtered.length} competition{filtered.length !== 1 ? 's' : ''}
            {activeTab !== 'all' ? ` (${activeTab})` : ''}
          </p>
        )}
      </div>

      {/* ─── FILTER BAR ─── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Status tabs */}
        <div className="flex items-center gap-0 border-b border-white/[0.06]">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors -mb-px ${statusTabColor(tab.value, activeTab === tab.value)}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 w-full sm:max-w-[280px] sm:ml-auto">
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Search competitions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141414] border border-white/[0.08] rounded-lg pl-9 pr-3 py-2 text-[13px] text-white placeholder:text-white/25 focus:outline-none focus:border-white/[0.2] transition-colors"
          />
        </div>
      </div>

      {/* ─── TABLE ─── */}
      <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden">

        {/* Table header */}
        <div className="grid grid-cols-[1.5fr_70px_90px_70px_60px_80px_85px_40px] gap-3 px-5 py-3 border-b border-white/[0.04]">
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Title</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Type</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Source</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Status</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 text-right">Entries</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 text-right">Prize</span>
          <span className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25">Deadline</span>
          <span />
        </div>

        {/* Loading */}
        {loading && (
          <div className="p-5 space-y-3">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="grid grid-cols-[1.5fr_70px_90px_70px_60px_80px_85px_40px] gap-3 items-center py-1">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-5 w-14 rounded-full" />
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-12 rounded-full" />
                <Skeleton className="h-4 w-8 ml-auto" />
                <Skeleton className="h-4 w-16 ml-auto" />
                <Skeleton className="h-4 w-16" />
                <div />
              </div>
            ))}
          </div>
        )}

        {/* Rows */}
        {!loading && filtered.map((comp) => {
          const isDropdownOpen = openDropdown === comp.id;
          const daysLeft = differenceInDays(new Date(comp.submissionDeadline), new Date());
          const entries = comp._count?.submissions ?? 0;

          return (
            <div
              key={comp.id}
              className="grid grid-cols-[1.5fr_70px_90px_70px_60px_80px_85px_40px] gap-3 px-5 py-3 border-b border-white/[0.04] last:border-b-0 hover:bg-white/[0.02] transition-colors items-center"
            >
              {/* Title + featured indicator */}
              <div className="flex items-center gap-2 min-w-0">
                {comp.featured && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EBFA13] shrink-0" title="Featured" />
                )}
                <span className="text-[13px] text-white/80 truncate">{comp.title}</span>
              </div>

              {/* Type badge */}
              <span>
                <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${typeBadgeClass(comp.type)}`}>
                  {comp.type}
                </span>
              </span>

              {/* Source badge */}
              <span>
                <span className={`inline-block rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.06em] capitalize ${sourceColor(comp.source)}`}>
                  {formatSourceLabel(comp.source)}
                </span>
              </span>

              {/* Status badge */}
              <span>
                <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] ${statusBadgeClass(comp.status)}`}>
                  {comp.status}
                </span>
              </span>

              {/* Entries */}
              <span className="font-mono text-[11px] text-white/30 text-right">
                {entries}
              </span>

              {/* Prize */}
              <span className="font-mono text-[11px] text-[#EBFA13]/70 text-right">
                {formatCurrency(comp.prizeTotal, comp.prizeCurrency)}
              </span>

              {/* Deadline */}
              <div>
                <span className="font-mono text-[10px] text-white/20 block">
                  {format(new Date(comp.submissionDeadline), 'MMM d, yy')}
                </span>
                <span className={`font-mono text-[9px] ${daysLeft <= 3 && daysLeft >= 0 ? 'text-amber-400/70' : daysLeft < 0 ? 'text-white/15' : 'text-white/15'}`}>
                  {daysLeft > 0 ? `${daysLeft}d left` : daysLeft === 0 ? 'Today' : 'Closed'}
                </span>
              </div>

              {/* Actions dropdown */}
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown(isDropdownOpen ? null : comp.id)}
                  className="rounded-md p-1 text-white/25 hover:text-white/60 hover:bg-white/[0.04] transition-colors"
                >
                  <DotsIcon />
                </button>

                {isDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setOpenDropdown(null)}
                    />

                    <div className="absolute right-0 top-8 z-50 w-40 rounded-lg border border-white/[0.08] bg-[#1a1a1a] py-1 shadow-xl">
                      <button
                        onClick={() => handleFeatureToggle(comp.id, comp.featured)}
                        className="w-full px-3 py-2 text-left text-[12px] text-white/60 hover:bg-white/[0.04] transition-colors"
                      >
                        {comp.featured ? 'Unfeature' : 'Feature'}
                      </button>

                      {comp.status !== 'archived' && (
                        <button
                          onClick={() => handleArchive(comp.id)}
                          className="w-full px-3 py-2 text-left text-[12px] text-white/60 hover:bg-white/[0.04] transition-colors"
                        >
                          Archive
                        </button>
                      )}

                      <a
                        href={`/competitions/${comp.slug}`}
                        className="block w-full px-3 py-2 text-left text-[12px] text-white/60 hover:bg-white/[0.04] transition-colors"
                        onClick={() => setOpenDropdown(null)}
                      >
                        View
                      </a>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-14 w-14 rounded-full border border-white/[0.08] flex items-center justify-center mb-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white/20">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22h10c0-2-1.15-3.25-2.03-3.79-.5-.23-.97-.66-.97-1.21v-2.34" />
              </svg>
            </div>
            <p className="text-white/50 text-[14px] font-medium mb-1">No competitions found</p>
            <p className="text-white/25 text-[12px] font-light">Try adjusting your filters or search query</p>
          </div>
        )}
      </div>
    </div>
  );
}
