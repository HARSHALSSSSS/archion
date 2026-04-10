import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');

  const where: Record<string, unknown> = {};
  if (category && category !== 'all') where.category = category;

  const articles = await db.newsArticle.findMany({
    where,
    orderBy: { publishedAt: 'desc' },
  });

  return NextResponse.json(articles);
}
