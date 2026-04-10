import { NextRequest, NextResponse } from 'next/server';
import { runAllDueSources } from '@/lib/scraper';

export const maxDuration = 300; // 5 min — generous for multi-source scraping
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const startTime = Date.now();
    const result = await runAllDueSources();
    const totalDuration = Date.now() - startTime;

    const summary = {
      ok: true,
      triggeredAt: new Date().toISOString(),
      totalDurationMs: totalDuration,
      activeSources: result.totalSources,
      scraped: result.scraped,
      skipped: result.skipped,
      results: result.results.map((r) => ({
        source: r.sourceName,
        success: r.success,
        found: r.found ?? 0,
        new: r.new ?? 0,
        updated: r.updated ?? 0,
        durationMs: r.durationMs ?? 0,
        ...(r.error ? { error: r.error } : {}),
      })),
    };

    console.log('[cron/scrape]', JSON.stringify(summary));

    return NextResponse.json(summary);
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Cron scrape failed';
    console.error('[cron/scrape] Fatal error:', msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  return GET(request);
}
