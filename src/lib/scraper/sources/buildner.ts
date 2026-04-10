import type { ScrapedCompetition } from '../index';

const BASE_URL = 'https://architecturecompetitions.com';

export async function scrapeBuildner(): Promise<ScrapedCompetition[]> {
  const { load } = await import('cheerio');

  const res = await fetch(BASE_URL, {
    headers: {
      'User-Agent': 'Archion Competition Aggregator/1.0 (https://archion.com)',
      'Accept': 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) throw new Error(`Buildner: HTTP ${res.status}`);

  const html = await res.text();
  const $ = load(html);
  const competitions: ScrapedCompetition[] = [];
  const seen = new Set<string>();

  // Only grab links that clearly point to individual competition pages
  // Buildner URLs follow patterns like /competition-name or /competitions/name
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href') || '';
    const text = $(el).text().trim();

    // Must be a relative path or same-domain link
    const isInternal = href.startsWith('/') || href.includes('architecturecompetitions.com');
    if (!isInternal) return;

    // Filter OUT non-competition pages
    const skipPatterns = [
      '/login', '/register', '/signup', '/cart', '/checkout', '/account',
      '/about', '/contact', '/faq', '/privacy', '/terms', '/cookie',
      '/blog', '/news', '/press', '/media', '/team', '/jobs', '/careers',
      '/sponsors', '/partners', '/jury', '/results', '#', 'javascript:',
      '.pdf', '.jpg', '.png', '.svg', '/tag/', '/category/',
      '/page/', '/search', '/filter',
    ];
    if (skipPatterns.some(p => href.toLowerCase().includes(p))) return;

    // Must have reasonable title text (8-150 chars, not a single word like "Home")
    if (text.length < 10 || text.length > 150) return;
    if (text.split(' ').length < 2) return; // Need at least 2 words

    // Skip common navigation/UI text
    const skipTexts = ['read more', 'learn more', 'see all', 'view all', 'load more',
      'next', 'previous', 'back', 'home', 'menu', 'close', 'sign in', 'register',
      'subscribe', 'follow us', 'share', 'download'];
    if (skipTexts.some(t => text.toLowerCase() === t)) return;

    // The link text should contain architecture-related keywords or look like a competition title
    const lowerText = text.toLowerCase();
    const hasKeywords = ['competition', 'contest', 'award', 'prize', 'challenge',
      'design', 'architecture', 'housing', 'museum', 'pavilion', 'tower',
      'school', 'library', 'bridge', 'memorial', 'center', 'centre',
      'urban', 'landscape', 'interior', 'cultural', 'residential',
      'public', 'community', 'sustainable', 'timber', 'concrete'].some(kw => lowerText.includes(kw));

    // Either has keywords OR the URL path looks like a competition slug
    const pathSegments = href.replace(BASE_URL, '').split('/').filter(Boolean);
    const lastSegment = pathSegments[pathSegments.length - 1] || '';
    const looksLikeSlug = lastSegment.includes('-') && lastSegment.length > 10;

    if (!hasKeywords && !looksLikeSlug) return;

    // Hard limit — only take the most relevant results
    if (competitions.length >= 30) return;

    const fullUrl = href.startsWith('http') ? href : `${BASE_URL}${href}`;

    // Deduplicate
    if (seen.has(fullUrl)) return;
    seen.add(fullUrl);

    const parentEl = $(el).closest('article, .card, .item, .competition, div');
    const desc = parentEl.find('p, .description, .excerpt').first().text().trim();
    const img = parentEl.find('img').first().attr('src') || parentEl.find('img').first().attr('data-src');

    competitions.push({
      title: text,
      description: desc || `Architecture competition: ${text}`,
      type: classifyCompetition(text, desc),
      deadline: extractDeadline(parentEl.text()) || new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      sourceUrl: fullUrl,
      thumbnailUrl: img?.startsWith('http') ? img : (img ? `${BASE_URL}${img}` : undefined),
      prizeTotal: extractPrize(parentEl.text()),
      entryFee: extractFee(parentEl.text()),
      organizerName: 'Buildner',
      tags: extractTags(text, desc),
    });
  });

  return competitions;
}

function classifyCompetition(title: string, desc: string): string {
  const text = `${title} ${desc}`.toLowerCase();
  if (text.includes('student') || text.includes('university') || text.includes('academic')) return 'student';
  if (text.includes('realization') || text.includes('build') || text.includes('commission')) return 'realization';
  if (text.includes('invited') || text.includes('shortlist')) return 'invited';
  return 'ideas';
}

function extractDeadline(text: string): string | null {
  const patterns = [
    /deadline[:\s]*(\w+\s+\d{1,2},?\s+\d{4})/i,
    /(\d{1,2}\s+\w+\s+\d{4})/,
    /(\w+\s+\d{1,2},?\s+\d{4})/,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      const date = new Date(match[1]);
      if (!isNaN(date.getTime()) && date > new Date()) return date.toISOString();
    }
  }
  return null;
}

function extractPrize(text: string): number | undefined {
  const match = text.match(/(?:prize|€|\$)\s*:?\s*(\d[\d,]+)/i);
  if (match) {
    const amount = parseInt(match[1].replace(/,/g, ''));
    if (amount > 100 && amount < 10000000) return amount;
  }
  return undefined;
}

function extractFee(text: string): number | undefined {
  const match = text.match(/(?:fee|entry|registration)\s*:?\s*(?:€|\$)\s*(\d+)/i);
  if (match) {
    const fee = parseInt(match[1]);
    if (fee > 0 && fee < 1000) return fee;
  }
  return undefined;
}

function extractTags(title: string, desc: string): string {
  const text = `${title} ${desc}`.toLowerCase();
  const tags: string[] = [];
  const keywords = ['housing', 'museum', 'pavilion', 'school', 'library', 'bridge', 'tower',
    'sustainability', 'urban', 'landscape', 'interior', 'memorial', 'cultural', 'residential',
    'community', 'public', 'mixed-use', 'timber', 'concrete'];
  for (const kw of keywords) {
    if (text.includes(kw)) tags.push(kw);
  }
  return tags.join(',');
}
