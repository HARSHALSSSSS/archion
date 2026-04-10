import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const user = await db.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, avatarUrl: true },
  });

  if (!user) {
    return NextResponse.json({ error: 'Architect not found' }, { status: 404 });
  }

  const profile = await db.architectProfile.findUnique({
    where: { userId: id },
  });

  if (!profile) {
    return NextResponse.json({ error: 'Architect profile not found' }, { status: 404 });
  }

  const portfolio = await db.portfolioProject.findMany({
    where: { userId: id },
    orderBy: { sortOrder: 'asc' },
  });

  return NextResponse.json({ ...user, profile, portfolio });
}
