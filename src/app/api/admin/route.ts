import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const user = await db.user.findUnique({ where: { id: userId } });
  if (!user || user.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const [userCount, competitionCount, submissionCount, sources, recentUsers, platformStats, notifications] = await Promise.all([
    db.user.count(),
    db.competition.count(),
    db.submission.count(),
    db.scraperSource.findMany({ orderBy: { name: 'asc' } }),
    db.user.findMany({ orderBy: { createdAt: 'desc' }, take: 10, select: { id: true, name: true, email: true, role: true, status: true, subscriptionTier: true, createdAt: true, lastLoginAt: true } }),
    db.platformStat.findMany({ orderBy: [{ date: 'asc' }, { metric: 'asc' }] }),
    db.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);

  const revenue = platformStats.filter(s => s.metric === 'revenue_monthly');
  const totalRevenue = revenue.length > 0 ? revenue[revenue.length - 1].value : 0;

  return NextResponse.json({
    stats: {
      totalUsers: userCount,
      totalCompetitions: competitionCount,
      totalSubmissions: submissionCount,
      activeSources: sources.filter(s => s.status === 'active').length,
      monthlyRevenue: totalRevenue,
    },
    sources,
    recentUsers,
    platformStats,
    notifications,
  });
}
