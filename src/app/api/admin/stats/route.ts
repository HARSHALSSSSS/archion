import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  const stats = await db.platformStat.findMany({
    orderBy: [{ date: 'asc' }, { metric: 'asc' }],
  });

  // Group by metric
  const grouped: Record<string, { date: string; value: number }[]> = {};
  for (const s of stats) {
    if (!grouped[s.metric]) grouped[s.metric] = [];
    grouped[s.metric].push({ date: s.date.toISOString().slice(0, 7), value: s.value });
  }

  return NextResponse.json(grouped);
}
