import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const submission = await db.submission.findUnique({
    where: { id },
    include: { competition: true },
  });

  if (!submission) {
    return NextResponse.json({ error: 'Submission not found' }, { status: 404 });
  }

  return NextResponse.json(submission);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const body = await request.json();
    const { title, description, files, status } = body;

    const existing = await db.submission.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Submission not found' }, { status: 404 });
    }

    const data: Record<string, unknown> = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (files !== undefined) data.files = files;
    if (status !== undefined) {
      data.status = status;
      if (status === 'submitted' && existing.status !== 'submitted') {
        data.submittedAt = new Date();
      }
    }

    const updated = await db.submission.update({
      where: { id },
      data,
      include: { competition: true },
    });

    // Create notification for the architect when submission status changes
    if (status === 'submitted' && existing.status !== 'submitted') {
      await db.notification.create({
        data: {
          userId: existing.userId,
          type: 'submission_confirmed',
          title: 'Submission confirmed',
          body: `Your entry "${updated.title || 'Untitled'}" has been submitted to "${updated.competition?.title}". Anonymous code: ${updated.anonymousCode}`,
          link: '/dashboard/submissions',
        },
      });
    }

    // Notify architect when scored
    if (status === 'scored' && existing.status !== 'scored') {
      await db.notification.create({
        data: {
          userId: existing.userId,
          type: 'submission_scored',
          title: 'Your submission has been scored',
          body: `Your entry for "${updated.competition?.title}" received a score of ${updated.finalScore}.`,
          link: '/dashboard/submissions',
        },
      });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update submission error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
