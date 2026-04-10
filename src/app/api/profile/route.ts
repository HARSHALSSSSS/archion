import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const [user, architectProfile, clientProfile] = await Promise.all([
    db.user.findUnique({ where: { id: userId } }),
    db.architectProfile.findUnique({ where: { userId } }),
    db.clientProfile.findUnique({ where: { userId } }),
  ]);

  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

  return NextResponse.json({ ...user, profile: architectProfile, clientProfile });
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, name, avatarUrl, firmName, firmSize, country, city, yearsExperience, specializations, bio, websiteUrl, linkedinUrl, profile } = body;

    if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    await db.user.update({
      where: { id: userId },
      data: { name: name || undefined, avatarUrl: avatarUrl || undefined },
    });

    const user = await db.user.findUnique({ where: { id: userId }, select: { role: true } });

    if (user?.role === 'client' && profile) {
      await db.clientProfile.upsert({
        where: { userId },
        update: {
          organizationName: profile.orgName || undefined,
          organizationType: profile.orgType || undefined,
          websiteUrl: profile.websiteUrl || undefined,
          description: profile.description || undefined,
        },
        create: {
          userId,
          organizationName: profile.orgName || '',
          organizationType: profile.orgType || 'studio',
          websiteUrl: profile.websiteUrl || null,
          description: profile.description || null,
        },
      });
    } else {
      await db.architectProfile.upsert({
        where: { userId },
        update: {
          firmName, firmSize, country, city,
          yearsExperience: yearsExperience ? parseInt(yearsExperience) : undefined,
          specializations, bio, websiteUrl, linkedinUrl,
        },
        create: {
          userId,
          firmName, firmSize, country, city,
          yearsExperience: yearsExperience ? parseInt(yearsExperience) : undefined,
          specializations, bio, websiteUrl, linkedinUrl,
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
