import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const sources = await db.scraperSource.findMany({
    include: { logs: { orderBy: { startedAt: 'desc' }, take: 5 } },
    orderBy: { name: 'asc' },
  });
  return NextResponse.json(sources);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, baseUrl, scraperType, scraperConfig, scrapeIntervalHrs } = body;

    if (!name || !baseUrl) {
      return NextResponse.json({ error: 'Name and URL required' }, { status: 400 });
    }

    const source = await db.scraperSource.create({
      data: {
        name,
        baseUrl,
        scraperType: scraperType || 'html',
        scraperConfig: scraperConfig || null,
        scrapeIntervalHrs: scrapeIntervalHrs || 24,
        status: 'active',
      },
    });

    return NextResponse.json(source);
  } catch (error) {
    console.error('Create source error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, baseUrl, scraperConfig, scrapeIntervalHrs } = body;

    if (!id) return NextResponse.json({ error: 'Source ID required' }, { status: 400 });

    const updates: Record<string, unknown> = {};
    if (status) updates.status = status;
    if (baseUrl) updates.baseUrl = baseUrl;
    if (scraperConfig) updates.scraperConfig = scraperConfig;
    if (scrapeIntervalHrs) updates.scrapeIntervalHrs = scrapeIntervalHrs;

    const source = await db.scraperSource.update({ where: { id }, data: updates });
    return NextResponse.json(source);
  } catch (error) {
    console.error('Update source error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
