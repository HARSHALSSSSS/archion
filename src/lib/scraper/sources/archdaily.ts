import type { ScrapedCompetition } from '../index';

const BASE_URL = 'https://www.archdaily.com';
const COMPS_URL = 'https://www.archdaily.com/tag/competitions';

export async function scrapeArchDaily(): Promise<ScrapedCompetition[]> {
  const { load } = await import('cheerio');

  const res = await fetch(COMPS_URL, {
    headers: {
      'User-Agent': 'Archion Competition Aggregator/1.0 (https://archion.com)',
      'Accept': 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) throw new Error(`ArchDaily: HTTP ${res.status}`);

  const html = await res.text();
  const $ = load(html);
  const competitions: ScrapedCompetition[] = [];

  // ArchDaily uses article cards
  $('article, .afd-search-list__item, .js-article, [data-id]').each((_, el) => {
    const $el = $(el);
    const title = $el.find('h2, h3, .afd-title, .title').first().text().trim();
    const link = $el.find('a').first().attr('href');
    const img = $el.find('img').first().attr('src') || $el.find('img').first().attr('data-src');
    const desc = $el.find('p, .afd-description').first().text().trim();

    // Filter for competition-related articles
    const text = `${title} ${desc}`.toLowerCase();
    const isCompetition = text.includes('competition') || text.includes('contest') ||
      text.includes('call for') || text.includes('prize') || text.includes('award') ||
      text.includes('open call');

    if (title && title.length > 10 && title.length < 250 && isCompetition) {
      const fullUrl = link?.startsWith('http') ? link : `${BASE_URL}${link}`;

      competitions.push({
        title: title.replace(/\s+/g, ' '),
        description: desc || title,
        type: 'ideas',
        deadline: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000).toISOString(),
        sourceUrl: fullUrl,
        thumbnailUrl: img || undefined,
        organizerName: 'ArchDaily',
        tags: 'architecture,competition',
      });
    }
  });

  return competitions;
}
