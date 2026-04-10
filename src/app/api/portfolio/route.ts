import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  if (!userId) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  const projects = await db.portfolioProject.findMany({
    where: { userId },
    orderBy: { sortOrder: 'asc' },
  });

  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, title, description, yearCompleted, location, typology, scale, areaSqm, materials, status } = body;

    if (!userId || !title) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const count = await db.portfolioProject.count({ where: { userId } });

    const project = await db.portfolioProject.create({
      data: {
        userId,
        title,
        description: description || null,
        yearCompleted: yearCompleted ? parseInt(yearCompleted) : null,
        location: location || null,
        typology: typology || null,
        scale: scale || null,
        areaSqm: areaSqm ? parseInt(areaSqm) : null,
        materials: materials || null,
        status: status || 'completed',
        sortOrder: count,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error('Create portfolio project error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, userId, title, description, yearCompleted, location, typology, scale, areaSqm, materials, status } = body;

    if (!id || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const project = await db.portfolioProject.update({
      where: { id },
      data: {
        title: title || undefined,
        description: description || null,
        yearCompleted: yearCompleted ? parseInt(yearCompleted) : null,
        location: location || null,
        typology: typology || null,
        scale: scale || null,
        areaSqm: areaSqm ? parseInt(areaSqm) : null,
        materials: materials || null,
        status: status || undefined,
      },
    });

    return NextResponse.json(project);
  } catch (error) {
    console.error('Update portfolio project error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
