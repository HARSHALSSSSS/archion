import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: commissionId } = await params;
  try {
    const body = await request.json();
    const { milestoneId, action, userId } = body;

    if (!milestoneId || !action || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const milestone = await db.commissionMilestone.findUnique({ where: { id: milestoneId } });
    if (!milestone || milestone.commissionId !== commissionId) {
      return NextResponse.json({ error: 'Milestone not found' }, { status: 404 });
    }

    const updates: Record<string, unknown> = {};

    if (action === 'submit') {
      updates.status = 'submitted';
      updates.submittedAt = new Date();
    } else if (action === 'approve') {
      updates.status = 'approved';
      updates.approvedAt = new Date();
    } else if (action === 'request_revision') {
      updates.status = 'revision_requested';
    } else if (action === 'start') {
      updates.status = 'in_progress';
    } else if (action === 'pay') {
      updates.status = 'paid';
      updates.paidAt = new Date();
    }

    const updated = await db.commissionMilestone.update({
      where: { id: milestoneId },
      data: updates,
    });

    // Create notifications for milestone actions
    const commission = await db.commission.findUnique({ where: { id: commissionId } });
    if (commission) {
      const notifyUserId = action === 'submit' ? commission.clientUserId : commission.architectUserId;
      const titles: Record<string, string> = {
        submit: 'Milestone deliverable submitted',
        approve: 'Milestone approved',
        request_revision: 'Revision requested',
        pay: 'Payment released',
        start: 'Milestone started',
      };

      await db.notification.create({
        data: {
          userId: notifyUserId,
          type: 'milestone',
          title: titles[action] || 'Milestone updated',
          body: `"${milestone.title}" has been ${action === 'submit' ? 'submitted for review' : action === 'approve' ? 'approved' : action === 'pay' ? 'paid' : 'updated'}.`,
          link: commission.clientUserId === userId ? '/client/commissions' : '/dashboard/commissions',
        },
      });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Update milestone error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
