'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/sections/navbar';
import Footer from '@/components/sections/footer';

/* ─── Types ─── */
interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  content: string | null;
  summary: string;
  source: string;
  sourceUrl: string | null;
  author: string | null;
  category: string;
  tags: string | null;
  thumbnailUrl: string | null;
  featured: boolean;
  publishedAt: string;
}

/* ─── Category config ─── */
const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'competitions', label: 'Competitions' },
  { value: 'buildings', label: 'Buildings' },
  { value: 'technology', label: 'Technology' },
  { value: 'urban_design', label: 'Urban Design' },
  { value: 'sustainability', label: 'Sustainability' },
  { value: 'materials', label: 'Materials' },
];

/* ─── Helpers ─── */
function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function timeAgo(dateStr: string) {
  const now = new Date();
  const d = new Date(dateStr);
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function categoryLabel(cat: string) {
  const found = CATEGORIES.find(c => c.value === cat);
  return found ? found.label : cat.replace(/_/g, ' ');
}

function categoryColor(cat: string) {
  switch (cat) {
    case 'competitions': return 'border-[#EBFA13]/40 text-[#EBFA13]';
    case 'buildings': return 'border-[#22d3ee]/40 text-[#22d3ee]';
    case 'technology': return 'border-[#a78bfa]/40 text-[#a78bfa]';
    case 'urban_design': return 'border-[#f97316]/40 text-[#f97316]';
    case 'sustainability': return 'border-[#34d399]/40 text-[#34d399]';
    case 'materials': return 'border-white/30 text-white/60';
    default: return 'border-white/20 text-white/40';
  }
}

function sourceBadgeStyle(source: string) {
  const s = source.toLowerCase();
  if (s.includes('dezeen')) return 'text-white border-white/20';
  if (s.includes('archdaily')) return 'text-red-400 border-red-400/20';
  if (s.includes('bloomberg')) return 'text-blue-400 border-blue-400/20';
  if (s.includes('wallpaper')) return 'text-pink-400 border-pink-400/20';
  if (s.includes('techcrunch')) return 'text-green-400 border-green-400/20';
  if (s.includes('architect') && s.includes('newspaper')) return 'text-amber-400 border-amber-400/20';
  return 'text-white/50 border-white/10';
}

/* ═══════════════════════════════════════════════════
   SHIMMER SKELETON (animated gradient)
═══════════════════════════════════════════════════ */
const ShimmerBlock = ({ className }: { className?: string }) => (
  <div className={`relative overflow-hidden bg-white/[0.04] ${className || ''}`}>
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)',
        animation: 'shimmer 2s ease-in-out infinite',
      }}
    />
  </div>
);

/* ═══════════════════════════════════════════════════
   ARTICLE CARD — Premium news terminal design
═══════════════════════════════════════════════════ */
const ArticleCard = ({ article }: { article: NewsArticle }) => (
  <a
    href={article.sourceUrl || '#'}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex flex-col rounded-xl border border-white/[0.06] bg-[#0d0d0d] overflow-hidden transition-all duration-500 hover:border-white/[0.14] hover:bg-[#111111] hover:-translate-y-[2px] hover:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)]"
  >
    {/* Thumbnail */}
    <div className="relative w-full aspect-[3/2] overflow-hidden bg-[#080808]">
      {article.thumbnailUrl ? (
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="font-mono text-[9px] text-white/15 uppercase tracking-[0.15em]">No Image</span>
        </div>
      )}

      {/* Source badge — colored per source */}
      <div className="absolute top-3 left-3">
        <span className={`inline-flex items-center rounded-full bg-black/60 backdrop-blur-md border px-2.5 py-0.5 text-[8px] font-mono uppercase tracking-[0.12em] ${sourceBadgeStyle(article.source)}`}>
          {article.source}
        </span>
      </div>

      {/* External link icon — appears on hover */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center justify-center w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="text-white/60">
            <path d="M3.5 1.5H10.5V8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10.5 1.5L1.5 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>

    {/* Content */}
    <div className="flex flex-col flex-1 p-5">
      {/* Category tag — tiny mono above title */}
      <span className={`font-mono text-[8px] uppercase tracking-[0.2em] mb-2.5 ${categoryColor(article.category).split(' ').find(c => c.startsWith('text-')) || 'text-white/40'}`}>
        {categoryLabel(article.category)}
      </span>

      {/* Title */}
      <h3 className="text-[15px] font-semibold text-white leading-[1.35] tracking-tight mb-2.5 line-clamp-2 group-hover:text-white/90 transition-colors">
        {article.title}
      </h3>

      {/* Summary */}
      <p className="text-[12px] text-white/35 leading-[1.65] font-light line-clamp-2 mb-4">
        {article.summary}
      </p>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Meta row: author . date */}
      <div className="flex items-center gap-0 pt-3.5 border-t border-white/[0.06]">
        <span className="font-mono text-[10px] text-white/20 tracking-[0.06em]">
          {article.author || article.source}
        </span>
        <span className="font-mono text-[10px] text-white/10 mx-2">&middot;</span>
        <span className="font-mono text-[10px] text-white/20 tracking-[0.06em]">
          {formatDate(article.publishedAt)}
        </span>
      </div>
    </div>
  </a>
);

/* ═══════════════════════════════════════════════════
   FEATURED CARD — LEAD (full-width, image overlay)
═══════════════════════════════════════════════════ */
const FeaturedCardLarge = ({ article }: { article: NewsArticle }) => (
  <a
    href={article.sourceUrl || '#'}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex flex-col rounded-xl border border-white/[0.06] bg-[#0d0d0d] overflow-hidden transition-all duration-500 hover:border-white/[0.14] hover:-translate-y-[2px] hover:shadow-[0_12px_48px_-12px_rgba(0,0,0,0.9)]"
  >
    {/* Full image with overlay */}
    <div className="relative w-full aspect-[2/1] overflow-hidden bg-[#080808]">
      {article.thumbnailUrl ? (
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-[#0a0a0a]">
          <span className="font-mono text-[9px] text-white/15 uppercase tracking-[0.15em]">No Image</span>
        </div>
      )}

      {/* Gradient overlay — bottom half */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {/* Source badge — top-left */}
      <div className="absolute top-4 left-4 z-10">
        <span className={`inline-flex items-center rounded-full bg-black/60 backdrop-blur-md border px-3 py-1 text-[9px] font-mono uppercase tracking-[0.12em] ${sourceBadgeStyle(article.source)}`}>
          {article.source}
        </span>
      </div>

      {/* Featured badge — top-left next to source */}
      <div className="absolute top-4 right-4 z-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBFA13] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-black">
          <span className="w-1.5 h-1.5 rounded-full bg-black/40" />
          Featured
        </span>
      </div>

      {/* Title + meta overlaid on image */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
        {/* Category */}
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm bg-black/30 mb-4 ${categoryColor(article.category)}`}>
          {categoryLabel(article.category)}
        </span>

        {/* Title */}
        <h3 className="font-serif italic font-light text-white leading-[1.15] tracking-[-0.03em] mb-3 line-clamp-3"
          style={{ fontSize: 'clamp(1.4rem, 2.8vw, 2rem)' }}>
          {article.title}
        </h3>

        {/* Summary */}
        <p className="text-[13px] text-white/45 leading-[1.7] font-light line-clamp-2 mb-5 max-w-[640px]">
          {article.summary}
        </p>

        {/* Author + date bottom row */}
        <div className="flex items-center gap-0">
          <span className="font-mono text-[10px] text-white/30 tracking-[0.06em]">
            {article.author || article.source}
          </span>
          <span className="font-mono text-[10px] text-white/15 mx-2">&middot;</span>
          <span className="font-mono text-[10px] text-white/30 tracking-[0.06em]">
            {formatDate(article.publishedAt)}
          </span>
        </div>
      </div>
    </div>
  </a>
);

/* ═══════════════════════════════════════════════════
   FEATURED CARD — SECONDARY (horizontal, image left)
═══════════════════════════════════════════════════ */
const FeaturedCardCompact = ({ article }: { article: NewsArticle }) => (
  <a
    href={article.sourceUrl || '#'}
    target="_blank"
    rel="noopener noreferrer"
    className="group relative flex flex-row rounded-xl border border-white/[0.06] bg-[#0d0d0d] overflow-hidden transition-all duration-500 hover:border-white/[0.14] hover:bg-[#111111] hover:-translate-y-[1px] hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.8)] h-full"
  >
    {/* Thumbnail — left side */}
    <div className="relative w-[140px] sm:w-[200px] shrink-0 overflow-hidden bg-[#080808]">
      {article.thumbnailUrl ? (
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="font-mono text-[9px] text-white/15 uppercase tracking-[0.15em]">No Image</span>
        </div>
      )}

      {/* Source badge */}
      <div className="absolute top-2.5 left-2.5">
        <span className={`inline-flex items-center rounded-full bg-black/60 backdrop-blur-md border px-2 py-0.5 text-[7px] font-mono uppercase tracking-[0.1em] ${sourceBadgeStyle(article.source)}`}>
          {article.source}
        </span>
      </div>
    </div>

    {/* Content — right side */}
    <div className="flex flex-col flex-1 p-4 sm:p-5 justify-between">
      {/* Category tag */}
      <span className={`font-mono text-[7px] uppercase tracking-[0.2em] mb-2 ${categoryColor(article.category).split(' ').find(c => c.startsWith('text-')) || 'text-white/40'}`}>
        {categoryLabel(article.category)}
      </span>

      {/* Title */}
      <h3 className="text-[14px] font-semibold text-white leading-[1.35] tracking-tight mb-2 line-clamp-2 group-hover:text-white/90 transition-colors">
        {article.title}
      </h3>

      {/* Summary */}
      <p className="text-[11px] text-white/35 leading-[1.6] font-light line-clamp-2 mb-3">
        {article.summary}
      </p>

      {/* Meta */}
      <div className="flex items-center gap-0">
        <span className="font-mono text-[9px] text-white/20 tracking-[0.06em]">
          {article.author || article.source}
        </span>
        <span className="font-mono text-[9px] text-white/10 mx-2">&middot;</span>
        <span className="font-mono text-[9px] text-white/20 tracking-[0.06em]">
          {formatDate(article.publishedAt)}
        </span>
      </div>
    </div>

    {/* External link on hover */}
    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" className="text-white/30">
        <path d="M3.5 1.5H10.5V8.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10.5 1.5L1.5 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  </a>
);

/* ═══════════════════════════════════════════════════
   SKELETON CARD — Shimmer gradient animation
═══════════════════════════════════════════════════ */
const SkeletonCard = () => (
  <div className="rounded-xl border border-white/[0.04] bg-[#0d0d0d] overflow-hidden">
    <ShimmerBlock className="w-full aspect-[3/2] rounded-none" />
    <div className="p-5 space-y-3">
      <ShimmerBlock className="h-2.5 rounded w-16" />
      <ShimmerBlock className="h-4 rounded w-full" />
      <ShimmerBlock className="h-4 rounded w-3/4" />
      <ShimmerBlock className="h-3 rounded w-2/3" />
      <div className="pt-3 border-t border-white/[0.04] flex justify-between">
        <ShimmerBlock className="h-2.5 rounded w-20" />
        <ShimmerBlock className="h-2.5 rounded w-16" />
      </div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   FEATURED SKELETON — Shimmer
═══════════════════════════════════════════════════ */
const FeaturedSkeleton = () => (
  <div className="space-y-6 mb-16">
    {/* Lead */}
    <div className="rounded-xl border border-white/[0.04] bg-[#0d0d0d] overflow-hidden">
      <ShimmerBlock className="w-full aspect-[2/1] rounded-none" />
    </div>
    {/* Secondary row */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {[0, 1].map(i => (
        <div key={i} className="flex flex-row rounded-xl border border-white/[0.04] bg-[#0d0d0d] overflow-hidden h-[160px]">
          <ShimmerBlock className="w-[200px] shrink-0 h-full rounded-none" />
          <div className="p-5 space-y-3 flex-1">
            <ShimmerBlock className="h-2 rounded w-16" />
            <ShimmerBlock className="h-4 rounded w-full" />
            <ShimmerBlock className="h-3 rounded w-2/3" />
            <ShimmerBlock className="h-2 rounded w-1/2" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════ */
export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [email, setEmail] = useState('');

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        setArticles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* ── Filter ── */
  let filtered = articles;
  if (activeCategory !== 'all') {
    filtered = filtered.filter(a => a.category === activeCategory);
  }

  const featuredArticles = filtered.filter(a => a.featured).slice(0, 3);
  const allArticles = filtered.filter(a => !featuredArticles.includes(a));

  /* ── Stats ── */
  const totalArticles = articles.length;
  const sourceCount = new Set(articles.map(a => a.source)).size;
  const categoryCountMap: Record<string, number> = {};
  filtered.forEach(() => { /* counted below per category */ });
  CATEGORIES.forEach(c => {
    if (c.value === 'all') {
      categoryCountMap['all'] = articles.length;
    } else {
      categoryCountMap[c.value] = articles.filter(a => a.category === c.value).length;
    }
  });

  /* ── Last updated ── */
  const latestArticle = articles.length > 0
    ? articles.reduce((a, b) => new Date(a.publishedAt) > new Date(b.publishedAt) ? a : b)
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      {/* Shimmer keyframes */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes pulse-live {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>

      <Navbar />

      {/* ── HERO — Intelligence Terminal ── */}
      <section className="relative w-full bg-black pt-40 sm:pt-48 pb-16 sm:pb-20 px-5 sm:px-10 lg:px-14 overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Top-right glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#EBFA13]/[0.02] rounded-full blur-[200px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto relative">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="flex flex-col gap-6">
              {/* Terminal label + LIVE indicator */}
              <div className="flex items-center gap-4">
                <p className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                  Architecture Intelligence Terminal
                </p>
                <div className="flex items-center gap-1.5 rounded-full border border-[#EBFA13]/20 bg-[#EBFA13]/[0.06] px-2.5 py-0.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#EBFA13]"
                    style={{ animation: 'pulse-live 2s ease-in-out infinite' }}
                  />
                  <span className="font-mono text-[8px] text-[#EBFA13]/80 uppercase tracking-[0.15em]">Live</span>
                </div>
              </div>

              {/* Heading */}
              <h1
                className="font-serif text-white leading-[1.02] tracking-[-0.04em] font-light"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)', fontStyle: 'italic' }}
              >
                Architecture<br />
                Intelligence
              </h1>

              {/* Description */}
              <p className="text-white/40 text-[14px] leading-[1.7] font-light max-w-[520px]">
                Competition results, building news, technology, and urban design — aggregated from the world&#39;s leading sources in real time.
              </p>

              {/* Last updated */}
              {latestArticle && (
                <div className="flex items-center gap-2 mt-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/20">
                    <path d="M1 4v6h6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-mono text-[10px] text-white/25 tracking-[0.04em]">
                    Last updated: {timeAgo(latestArticle.publishedAt)}
                  </span>
                </div>
              )}
            </div>

            {/* Stats — glass cards */}
            <div className="flex gap-4 shrink-0">
              <div className="flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm px-6 py-5">
                <span className="font-mono text-[32px] sm:text-[38px] font-light text-[#EBFA13] tracking-[-0.03em] leading-none">
                  {totalArticles}
                </span>
                <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
                  Articles
                </span>
              </div>
              <div className="flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm px-6 py-5">
                <span className="font-mono text-[32px] sm:text-[38px] font-light text-white tracking-[-0.03em] leading-none">
                  {sourceCount}
                </span>
                <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
                  Sources
                </span>
              </div>
              <div className="flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm px-6 py-5">
                <span className="font-mono text-[32px] sm:text-[38px] font-light text-white/60 tracking-[-0.03em] leading-none">
                  {CATEGORIES.length - 1}
                </span>
                <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">
                  Categories
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORY FILTERS — Sticky bar with counts ── */}
      <section className="w-full border-t border-b border-white/[0.06] sticky top-0 z-40 backdrop-blur-xl bg-black/80">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-3.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {CATEGORIES.map(c => {
            const count = categoryCountMap[c.value] || 0;
            const isActive = activeCategory === c.value;
            return (
              <button
                key={c.value}
                onClick={() => setActiveCategory(c.value)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.02em] transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#EBFA13] text-black border-[#EBFA13] shadow-[0_0_20px_-4px_rgba(235,250,19,0.4)]'
                    : 'bg-transparent text-white/50 border-white/[0.08] hover:border-white/[0.2] hover:text-white/80'
                }`}
              >
                {c.label}
                <span className={`ml-1.5 font-mono text-[9px] ${isActive ? 'text-black/50' : 'text-white/25'}`}>
                  ({count})
                </span>
              </button>
            );
          })}

          {/* Filtered count */}
          <div className="ml-auto shrink-0 pl-4">
            <span className="font-mono text-[10px] text-white/20 tracking-[0.06em]">
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </section>

      <main className="flex-1 w-full bg-[#080808]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-12 sm:py-16">

          {/* ── Loading state — Shimmer skeletons ── */}
          {loading && (
            <>
              <FeaturedSkeleton />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            </>
          )}

          {/* ── Featured articles — Premium editorial layout ── */}
          {!loading && featuredArticles.length > 0 && (
            <>
              {/* Section label */}
              <div className="flex items-center gap-3 mb-8">
                <span
                  className="w-2 h-2 rounded-full bg-[#EBFA13]"
                  style={{ animation: 'pulse-live 2s ease-in-out infinite' }}
                />
                <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                  Featured Stories
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-white/[0.06] to-transparent ml-2" />
              </div>

              {/* Lead article — full-width */}
              <div className="mb-6">
                <FeaturedCardLarge article={featuredArticles[0]} />
              </div>

              {/* Secondary articles — side by side below */}
              {featuredArticles.length > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                  {featuredArticles.slice(1, 3).map(a => (
                    <FeaturedCardCompact key={a.id} article={a} />
                  ))}
                </div>
              )}

              {/* Divider between featured and latest */}
              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent mb-12" />
            </>
          )}

          {/* ── All articles grid — Premium cards ── */}
          {!loading && allArticles.length > 0 && (
            <>
              {/* Section label */}
              <div className="flex items-center gap-3 mb-8">
                <span className="w-2 h-2 rounded-full bg-white/30" />
                <span className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase">
                  Latest Intelligence
                </span>
                <span className="font-mono text-[10px] text-white/15 ml-2">({allArticles.length})</span>
                <div className="flex-1 h-px bg-gradient-to-r from-white/[0.06] to-transparent ml-2" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {allArticles.map(a => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </>
          )}

          {/* ── Empty state — Branded ── */}
          {!loading && filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              {/* Archion-style icon */}
              <div className="relative h-20 w-20 rounded-2xl border border-white/[0.06] bg-white/[0.02] flex items-center justify-center mb-8">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-white/15">
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M18 14h-8" />
                  <path d="M15 18h-5" />
                  <path d="M10 6h8v4h-8V6Z" />
                </svg>
                {/* Corner accent */}
                <div className="absolute -top-px -right-px w-3 h-3 border-t border-r border-white/[0.1] rounded-tr-2xl" />
                <div className="absolute -bottom-px -left-px w-3 h-3 border-b border-l border-white/[0.1] rounded-bl-2xl" />
              </div>
              <p className="font-serif italic font-light text-white/50 text-[18px] tracking-[-0.02em] mb-2">No articles found</p>
              <p className="text-white/20 text-[12px] font-light font-mono tracking-[0.06em]">Try selecting a different category</p>
            </div>
          )}
        </div>
      </main>

      {/* ── BOTTOM CTA — Newsletter signup / Stay Informed ── */}
      <section className="w-full bg-black border-t border-white/[0.06] px-5 sm:px-10 lg:px-14 py-20 sm:py-28 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#EBFA13]/[0.02] rounded-full blur-[180px] pointer-events-none" />

        <div className="max-w-[640px] mx-auto text-center relative">
          {/* Section label */}
          <p className="font-mono text-[9px] tracking-[0.3em] text-white/20 uppercase mb-6">
            Stay Informed
          </p>

          {/* Heading */}
          <h4
            className="font-serif font-light text-white leading-[1.1] tracking-[-0.04em] mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontStyle: 'italic' }}
          >
            Never miss a competition<br />deadline again.
          </h4>

          {/* Description */}
          <p className="text-white/35 text-[14px] font-light leading-[1.7] max-w-[440px] mx-auto mb-10">
            Get weekly briefings on new competitions, results, and architecture industry news delivered to your inbox.
          </p>

          {/* Email input + subscribe button */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3 max-w-[480px] mx-auto">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full h-[52px] bg-white/[0.04] border border-white/[0.08] rounded-xl px-5 text-[13px] text-white font-light tracking-[0.02em] placeholder:text-white/20 focus:outline-none focus:border-white/[0.16] focus:bg-white/[0.06] transition-all duration-300"
              />
            </div>
            <a
              href="/contact"
              className="shrink-0 inline-flex items-center justify-center gap-2.5 bg-[#EBFA13] hover:bg-white text-black text-[10px] tracking-[0.2em] uppercase font-semibold px-7 h-[52px] rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_-6px_rgba(235,250,19,0.3)]"
            >
              Subscribe
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M1.5 6H10.5M7 2.5L10.5 6L7 9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Trust line */}
          <p className="font-mono text-[9px] text-white/15 tracking-[0.15em] uppercase mt-6">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
