import { NextRequest, NextResponse } from 'next/server';
import { runScraper } from '@/lib/scraper';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sourceId } = body;

    if (!sourceId) return NextResponse.json({ error: 'Source ID required' }, { status: 400 });

    const result = await runScraper(sourceId);

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Scraper failed';
    console.error('Scraper run error:', msg);
    return NextResponse.json({ error: msg, success: false }, { status: 500 });
  }
}
