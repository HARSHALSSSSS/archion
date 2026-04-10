import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role');
  const search = searchParams.get('search');
  const status = searchParams.get('status');

  const where: Record<string, unknown> = {};
  if (role && role !== 'all') where.role = role;
  if (status && status !== 'all') where.status = status;
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { email: { contains: search } },
    ];
  }

  const users = await db.user.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, name: true, email: true, avatarUrl: true, role: true,
      status: true, subscriptionTier: true, onboardingDone: true,
      createdAt: true, lastLoginAt: true,
    },
  });

  return NextResponse.json(users);
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status, role } = body;

    if (!id) return NextResponse.json({ error: 'User ID required' }, { status: 400 });

    const updates: Record<string, unknown> = {};
    if (status) updates.status = status;
    if (role) updates.role = role;

    const user = await db.user.update({ where: { id }, data: updates });
    return NextResponse.json(user);
  } catch (error) {
    console.error('Update user error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
