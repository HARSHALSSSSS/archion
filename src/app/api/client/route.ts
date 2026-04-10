import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const [profile, competitions, commissions, notifications] = await Promise.all([
    db.clientProfile.findUnique({ where: { userId } }),
    db.competition.findMany({ where: { creatorId: userId }, orderBy: { createdAt: 'desc' } }),
    db.commission.findMany({
      where: { clientUserId: userId },
      include: { competition: true, milestones: { orderBy: { sortOrder: 'asc' } } },
      orderBy: { createdAt: 'desc' },
    }),
    db.notification.findMany({ where: { userId, read: false }, orderBy: { createdAt: 'desc' }, take: 10 }),
  ]);

  // Get submission counts for client's competitions
  const compIds = competitions.map(c => c.id);
  const submissionCounts = compIds.length > 0
    ? await db.submission.groupBy({ by: ['competitionId'], where: { competitionId: { in: compIds } }, _count: true })
    : [];

  return NextResponse.json({
    profile,
    competitions: competitions.map(c => ({
      ...c,
      submissionCount: submissionCounts.find(sc => sc.competitionId === c.id)?._count || 0,
    })),
    commissions,
    notifications,
    stats: {
      totalCompetitions: profile?.totalCompetitions || competitions.length,
      totalSpend: profile?.totalSpend || 0,
      activeCommissions: commissions.filter(c => c.status === 'in_progress').length,
      totalSubmissionsReceived: submissionCounts.reduce((sum, sc) => sum + sc._count, 0),
    },
  });
}
