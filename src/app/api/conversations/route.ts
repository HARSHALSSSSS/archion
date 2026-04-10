import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const participations = await db.conversationParticipant.findMany({
    where: { userId },
    include: {
      conversation: {
        include: {
          participants: { include: { user: { select: { id: true, name: true, avatarUrl: true, role: true } } } },
          messages: { orderBy: { createdAt: 'desc' }, take: 1 },
        },
      },
    },
    orderBy: { joinedAt: 'desc' },
  });

  const conversations = participations.map(p => ({
    ...p.conversation,
    lastMessage: p.conversation.messages[0] || null,
    otherParticipants: p.conversation.participants.filter(pt => pt.userId !== userId).map(pt => pt.user),
    lastReadAt: p.lastReadAt,
  }));

  // Sort by last message time
  conversations.sort((a, b) => {
    const aTime = a.lastMessage?.createdAt ? new Date(a.lastMessage.createdAt).getTime() : 0;
    const bTime = b.lastMessage?.createdAt ? new Date(b.lastMessage.createdAt).getTime() : 0;
    return bTime - aTime;
  });

  return NextResponse.json(conversations);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, recipientId, type, title, competitionId, commissionId } = body;

    if (!userId || !recipientId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const conversation = await db.conversation.create({
      data: {
        type: type || 'direct',
        title: title || null,
        competitionId: competitionId || null,
        commissionId: commissionId || null,
      },
    });

    await db.conversationParticipant.createMany({
      data: [
        { conversationId: conversation.id, userId },
        { conversationId: conversation.id, userId: recipientId },
      ],
    });

    return NextResponse.json(conversation);
  } catch (error) {
    console.error('Create conversation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
