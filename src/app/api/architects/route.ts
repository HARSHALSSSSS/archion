import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');
  const specialization = searchParams.get('specialization');

  const profiles = await db.architectProfile.findMany({
    include: {
      user: { select: { id: true, name: true, email: true, avatarUrl: true, subscriptionTier: true } },
    },
    orderBy: { qualityScore: 'desc' },
  });

  let filtered = profiles;

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(p =>
      p.user.name.toLowerCase().includes(q) ||
      (p.firmName && p.firmName.toLowerCase().includes(q)) ||
      (p.city && p.city.toLowerCase().includes(q)) ||
      (p.specializations && p.specializations.toLowerCase().includes(q))
    );
  }

  if (specialization && specialization !== 'all') {
    filtered = filtered.filter(p =>
      p.specializations && p.specializations.toLowerCase().includes(specialization.toLowerCase())
    );
  }

  return NextResponse.json(filtered);
}
