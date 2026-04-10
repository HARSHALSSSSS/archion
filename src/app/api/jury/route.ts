import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  // For the jury dashboard, we show all competitions with open submissions
  // In production, juries would be assigned to specific competitions
  const competitions = await db.competition.findMany({
    where: { status: { in: ['open', 'submissions_closed'] } },
    orderBy: { submissionDeadline: 'asc' },
  });

  // Get all submissions that need scoring
  const submissions = await db.submission.findMany({
    where: { status: { in: ['submitted', 'under_review', 'scored'] } },
    include: { competition: true },
    orderBy: { submittedAt: 'desc' },
  });

  const pendingReview = submissions.filter(s => s.status === 'submitted' || s.status === 'under_review');
  const scored = submissions.filter(s => s.status === 'scored');

  return NextResponse.json({
    competitions: competitions.map(c => ({
      ...c,
      submissionCount: submissions.filter(s => s.competitionId === c.id).length,
      pendingCount: pendingReview.filter(s => s.competitionId === c.id).length,
      scoredCount: scored.filter(s => s.competitionId === c.id).length,
    })),
    submissions: pendingReview,
    scoredSubmissions: scored,
    stats: {
      assignedCompetitions: competitions.length,
      pendingReviews: pendingReview.length,
      completedReviews: scored.length,
      totalSubmissions: submissions.length,
    },
  });
}

// Score a submission
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { submissionId, scores, totalScore, comments, juryUserId } = body;

    if (!submissionId || totalScore === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Update submission with score
    const submission = await db.submission.update({
      where: { id: submissionId },
      data: {
        status: 'scored',
        finalScore: parseFloat(totalScore),
        aiAnalysis: JSON.stringify({
          juryScores: scores,
          comments,
          scoredBy: juryUserId,
          scoredAt: new Date().toISOString(),
        }),
      },
    });

    // Notify the architect that their submission was scored
    const competition = await db.competition.findUnique({ where: { id: submission.competitionId } });
    await db.notification.create({
      data: {
        userId: submission.userId,
        type: 'submission_scored',
        title: 'Your submission has been scored',
        body: `Your entry for "${competition?.title || 'a competition'}" received a score of ${parseFloat(totalScore).toFixed(1)}.`,
        link: '/dashboard/submissions',
      },
    });

    // Notify competition creator
    if (competition?.creatorId) {
      await db.notification.create({
        data: {
          userId: competition.creatorId,
          type: 'scoring_complete',
          title: 'Submission scored',
          body: `A jury member scored a submission for "${competition.title}".`,
          link: '/client/competitions',
        },
      });
    }

    return NextResponse.json(submission);
  } catch (error) {
    console.error('Score submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
