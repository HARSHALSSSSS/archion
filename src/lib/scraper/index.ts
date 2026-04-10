import { db } from '@/lib/db';
import { scrapeBuildner } from './sources/buildner';
import { scrapeBustler } from './sources/bustler';
import { scrapeArchDaily } from './sources/archdaily';

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=600&h=400&fit=crop&q=80',
];

export interface ScrapedCompetition {
  title: string;
  description: string;
  type: string; // ideas, student, realization, invited
  deadline: string; // ISO date
  prizeTotal?: number;
  prizeCurrency?: string;
  entryFee?: number;
  location?: string;
  sourceUrl: string;
  thumbnailUrl?: string;
  organizerName?: string;
  tags?: string;
}

type ScraperFunction = (config?: string | null) => Promise<ScrapedCompetition[]>;

const SCRAPERS: Record<string, ScraperFunction> = {
  buildner: scrapeBuildner,
  bustler: scrapeBustler,
  archdaily: scrapeArchDaily,
};

export async function runScraper(sourceId: string) {
  const source = await db.scraperSource.findUnique({ where: { id: sourceId } });
  if (!source) throw new Error('Source not found');

  // Create log entry
  const log = await db.scrapeLog.create({
    data: { sourceId, status: 'started' },
  });

  const startTime = Date.now();

  try {
    // Get the scraper function for this source
    const scraperKey = source.name.toLowerCase().replace(/\s+/g, '');
    const scraperFn = SCRAPERS[scraperKey];

    let competitions: ScrapedCompetition[] = [];

    if (scraperFn) {
      competitions = await scraperFn(source.scraperConfig);
    } else {
      // Generic HTML scraper fallback — fetch the page and extract basic info
      competitions = await genericScrape(source.baseUrl, source.scraperConfig);
    }

    // Deduplicate against existing competitions
    let newCount = 0;
    let updatedCount = 0;

    for (const comp of competitions) {
      const existing = await db.competition.findFirst({
        where: {
          OR: [
            { sourceUrl: comp.sourceUrl },
            { title: comp.title, source: source.name.toLowerCase().replace(/\s+/g, '_') },
          ],
        },
      });

      if (!existing) {
        // Create new competition
        const slug = comp.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);

        await db.competition.create({
          data: {
            slug,
            title: comp.title,
            description: comp.description,
            type: comp.type || 'ideas',
            status: 'open',
            visibility: 'public',
            source: source.name.toLowerCase().replace(/\s+/g, '_'),
            sourceUrl: comp.sourceUrl,
            prizeTotal: comp.prizeTotal || null,
            prizeCurrency: comp.prizeCurrency || 'USD',
            entryFee: comp.entryFee || 0,
            submissionDeadline: new Date(comp.deadline),
            location: comp.location || null,
            discipline: 'architecture',
            thumbnailUrl: comp.thumbnailUrl || FALLBACK_IMAGES[newCount % FALLBACK_IMAGES.length],
            organizerName: comp.organizerName || source.name,
            organizerUrl: source.baseUrl,
            tags: comp.tags || null,
            publishedAt: new Date(),
          },
        });
        newCount++;
      } else {
        // Update deadline if changed
        const newDeadline = new Date(comp.deadline);
        if (existing.submissionDeadline.getTime() !== newDeadline.getTime()) {
          await db.competition.update({
            where: { id: existing.id },
            data: { submissionDeadline: newDeadline },
          });
          updatedCount++;
        }
      }
    }

    const duration = Date.now() - startTime;

    // Update log
    await db.scrapeLog.update({
      where: { id: log.id },
      data: {
        status: 'completed',
        competitionsFound: competitions.length,
        competitionsNew: newCount,
        competitionsUpdated: updatedCount,
        durationMs: duration,
        completedAt: new Date(),
      },
    });

    // Update source
    await db.scraperSource.update({
      where: { id: sourceId },
      data: {
        lastScrapedAt: new Date(),
        totalCompetitions: source.totalCompetitions + newCount,
        lastError: null,
        status: 'active',
      },
    });

    return { found: competitions.length, new: newCount, updated: updatedCount, durationMs: duration, source: source.name };
  } catch (error) {
    const duration = Date.now() - startTime;
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';

    await db.scrapeLog.update({
      where: { id: log.id },
      data: {
        status: 'failed',
        errorMessage: errorMsg,
        durationMs: duration,
        completedAt: new Date(),
      },
    });

    await db.scraperSource.update({
      where: { id: sourceId },
      data: { lastError: errorMsg, status: 'error' },
    });

    throw error;
  }
}

export async function runAllDueSources(): Promise<{
  totalSources: number;
  scraped: number;
  skipped: number;
  results: Array<{ sourceId: string; sourceName: string; success: boolean; found?: number; new?: number; updated?: number; durationMs?: number; error?: string }>;
}> {
  const now = new Date();

  const activeSources = await db.scraperSource.findMany({
    where: { status: 'active' },
    orderBy: { lastScrapedAt: 'asc' },
  });

  const results: Array<{ sourceId: string; sourceName: string; success: boolean; found?: number; new?: number; updated?: number; durationMs?: number; error?: string }> = [];
  let skipped = 0;

  for (const source of activeSources) {
    const intervalMs = (source.scrapeIntervalHrs || 12) * 60 * 60 * 1000;
    const lastScraped = source.lastScrapedAt ? new Date(source.lastScrapedAt).getTime() : 0;
    const isDue = (now.getTime() - lastScraped) >= intervalMs;

    if (!isDue) {
      skipped++;
      continue;
    }

    try {
      const result = await runScraper(source.id);
      results.push({
        sourceId: source.id,
        sourceName: source.name,
        success: true,
        found: result.found,
        new: result.new,
        updated: result.updated,
        durationMs: result.durationMs,
      });
    } catch (err) {
      results.push({
        sourceId: source.id,
        sourceName: source.name,
        success: false,
        error: err instanceof Error ? err.message : 'Unknown error',
      });
    }
  }

  return {
    totalSources: activeSources.length,
    scraped: results.length,
    skipped,
    results,
  };
}

// Generic scraper — tries to extract competition info from any page
async function genericScrape(url: string, config: string | null): Promise<ScrapedCompetition[]> {
  const { load } = await import('cheerio');

  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Archion Competition Aggregator/1.0 (https://archion.com)',
      'Accept': 'text/html,application/xhtml+xml',
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);

  const html = await res.text();
  const $ = load(html);

  // Try to extract competition links from the page
  const competitions: ScrapedCompetition[] = [];
  const parsedConfig = config ? JSON.parse(config) : {};

  const listingSelector = parsedConfig.listingSelector || 'article, .competition, .post, .entry';
  const titleSelector = parsedConfig.titleSelector || 'h2, h3, .title';

  $(listingSelector).each((_, el) => {
    const title = $(el).find(titleSelector).first().text().trim();
    const link = $(el).find('a').first().attr('href');

    if (title && title.length > 5) {
      const fullUrl = link?.startsWith('http') ? link : new URL(link || '', url).toString();
      competitions.push({
        title,
        description: $(el).find('p, .description, .excerpt').first().text().trim() || title,
        type: 'ideas',
        deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(), // Default 90 days
        sourceUrl: fullUrl,
        organizerName: new URL(url).hostname.replace('www.', ''),
      });
    }
  });

  return competitions;
}
