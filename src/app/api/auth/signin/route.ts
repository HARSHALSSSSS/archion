import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const { email, role: requestedRole, name: requestedName } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email required' }, { status: 400 });
    }

    let user = await db.user.findUnique({ where: { email } });

    if (!user) {
      const role = requestedRole || 'architect';
      user = await db.user.create({
        data: {
          email,
          name: requestedName || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase()),
          role,
          subscriptionTier: 'free',
          onboardingDone: false,
        },
      });

      // Create role-specific profile
      if (role === 'architect') {
        await db.architectProfile.create({ data: { userId: user.id } });
      } else if (role === 'client') {
        await db.clientProfile.create({
          data: {
            userId: user.id,
            organizationName: user.name + ' Organization',
            organizationType: 'developer',
          },
        });
      }
    }

    await db.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    return NextResponse.json({
      id: user.id,
      email: user.email,
      name: user.name,
      avatarUrl: user.avatarUrl,
      role: user.role,
      subscriptionTier: user.subscriptionTier,
      onboardingDone: user.onboardingDone,
    });
  } catch (error) {
    console.error('Sign in error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
