import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const [profile, submissions, portfolio, notifications, competitions] = await Promise.all([
    db.architectProfile.findUnique({ where: { userId } }),
    db.submission.findMany({ where: { userId }, include: { competition: true }, orderBy: { createdAt: 'desc' } }),
    db.portfolioProject.findMany({ where: { userId }, orderBy: { sortOrder: 'asc' } }),
    db.notification.findMany({ where: { userId, read: false }, orderBy: { createdAt: 'desc' }, take: 10 }),
    db.competition.findMany({ where: { status: 'open' }, orderBy: { submissionDeadline: 'asc' }, take: 6 }),
  ]);

  const activeSubmissions = submissions.filter(s => s.status === 'submitted' || s.status === 'under_review');
  const draftSubmissions = submissions.filter(s => s.status === 'draft');
  const scoredSubmissions = submissions.filter(s => s.status === 'scored' || s.status === 'winner');

  return NextResponse.json({
    profile,
    stats: {
      totalSubmissions: profile?.totalSubmissions || submissions.length,
      totalWins: profile?.totalWins || 0,
      activeSubmissions: activeSubmissions.length,
      portfolioProjects: portfolio.length,
      qualityScore: profile?.qualityScore || null,
    },
    submissions,
    activeSubmissions,
    draftSubmissions,
    scoredSubmissions,
    portfolio,
    notifications,
    recommendedCompetitions: competitions,
  });
}
