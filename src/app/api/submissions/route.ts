import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const submissions = await db.submission.findMany({
    where: { userId },
    include: { competition: true },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(submissions);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, competitionId, title, description } = body;

    if (!userId || !competitionId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if already submitted
    const existing = await db.submission.findFirst({
      where: { userId, competitionId, status: { not: 'draft' } },
    });
    if (existing) {
      return NextResponse.json({ error: 'You have already submitted to this competition' }, { status: 409 });
    }

    const submission = await db.submission.create({
      data: {
        userId,
        competitionId,
        title: title || '',
        description: description || '',
        status: 'draft',
      },
    });

    // Update competition entry count
    await db.competition.update({
      where: { id: competitionId },
      data: { currentEntries: { increment: 1 } },
    });

    // Update architect profile submission count
    await db.architectProfile.updateMany({
      where: { userId },
      data: { totalSubmissions: { increment: 1 } },
    });

    // Create notification for competition creator (if any)
    const competition = await db.competition.findUnique({ where: { id: competitionId } });
    if (competition?.creatorId) {
      await db.notification.create({
        data: {
          userId: competition.creatorId,
          type: 'submission_received',
          title: 'New submission received',
          body: `A new entry has been submitted to "${competition.title}".`,
          link: '/client/competitions',
        },
      });
    }

    return NextResponse.json(submission);
  } catch (error) {
    console.error('Create submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
