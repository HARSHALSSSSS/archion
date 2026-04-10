import type { ScrapedCompetition } from '../index';

const BASE_URL = 'https://bustler.net';
const COMPS_URL = 'https://bustler.net/competitions';

export async function scrapeBustler(): Promise<ScrapedCompetition[]> {
  const { load } = await import('cheerio');

  const res = await fetch(COMPS_URL, {
    headers: {
      'User-Agent': 'Archion Competition Aggregator/1.0 (https://archion.com)',
      'Accept': 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) throw new Error(`Bustler: HTTP ${res.status}`);

  const html = await res.text();
  const $ = load(html);
  const competitions: ScrapedCompetition[] = [];

  // Bustler uses article/card-based layouts for competitions
  const selectors = [
    '.competition-listing',
    '.node-competition',
    'article',
    '.views-row',
    '.card',
  ];

  for (const selector of selectors) {
    const elements = $(selector);
    if (elements.length > 0) {
      elements.each((_, el) => {
        const $el = $(el);
        const title = $el.find('h2 a, h3 a, .title a, h2, h3').first().text().trim();
        const link = $el.find('h2 a, h3 a, .title a, a').first().attr('href');
        const img = $el.find('img').first().attr('src');
        const desc = $el.find('p, .field-body, .summary, .teaser').first().text().trim();
        const dateText = $el.find('.date, .deadline, time').first().text().trim();

        if (title && title.length > 8 && title.length < 200) {
          const fullUrl = link?.startsWith('http') ? link : `${BASE_URL}${link}`;

          competitions.push({
            title,
            description: desc || title,
            type: classifyType(title + ' ' + desc),
            deadline: parseDate(dateText) || new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
            sourceUrl: fullUrl,
            thumbnailUrl: img?.startsWith('http') ? img : (img ? `${BASE_URL}${img}` : undefined),
            organizerName: 'Bustler',
            tags: 'architecture,competition',
          });
        }
      });
      break;
    }
  }

  // Fallback link extraction
  if (competitions.length === 0) {
    $('a[href*="competition"], a[href*="award"]').each((_, el) => {
      const href = $(el).attr('href') || '';
      const text = $(el).text().trim();
      if (text.length > 10 && text.length < 200 && !href.includes('login')) {
        const fullUrl = href.startsWith('http') ? href : `${BASE_URL}${href}`;
        if (!competitions.find(c => c.sourceUrl === fullUrl)) {
          competitions.push({
            title: text,
            description: text,
            type: 'ideas',
            deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
            sourceUrl: fullUrl,
            organizerName: 'Bustler',
          });
        }
      }
    });
  }

  return competitions;
}

function classifyType(text: string): string {
  const t = text.toLowerCase();
  if (t.includes('student')) return 'student';
  if (t.includes('build') || t.includes('commission') || t.includes('realization')) return 'realization';
  if (t.includes('invited')) return 'invited';
  return 'ideas';
}

function parseDate(text: string): string | null {
  if (!text) return null;
  const d = new Date(text);
  if (!isNaN(d.getTime()) && d > new Date()) return d.toISOString();
  return null;
}
