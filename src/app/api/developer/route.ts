import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const architects = await db.architectProfile.findMany({
    include: { user: { select: { name: true, email: true, avatarUrl: true } } },
    orderBy: { qualityScore: 'desc' },
    take: 20,
  });

  const submissions = await db.submission.findMany({
    include: {
      competition: true,
      user: { select: { name: true, avatarUrl: true } },
    },
    orderBy: { submittedAt: 'desc' },
    take: 50,
  });

  const commissions = await db.commission.findMany({
    where: { OR: [{ clientId: userId }, { architectId: userId }] },
    include: {
      architect: { include: { user: { select: { name: true } } } },
      client: { include: { user: { select: { name: true } } } },
      milestones: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json({
    architects,
    submissions,
    commissions,
    stats: {
      totalArchitects: architects.length,
      totalSubmissions: submissions.length,
      activeProjects: commissions.filter(c => c.status === 'active').length,
      pendingApplications: submissions.filter(s => s.status === 'submitted').length,
    },
  });
}
