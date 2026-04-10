import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const sourceId = request.nextUrl.searchParams.get('sourceId');

  const where: Record<string, unknown> = {};
  if (sourceId) where.sourceId = sourceId;

  const logs = await db.scrapeLog.findMany({
    where,
    include: { source: { select: { name: true } } },
    orderBy: { startedAt: 'desc' },
    take: 50,
  });

  return NextResponse.json(logs);
}
