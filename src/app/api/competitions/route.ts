import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const status = searchParams.get('status') || 'open';
  const search = searchParams.get('search');
  const sort = searchParams.get('sort') || 'deadline';

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (type && type !== 'all') where.type = type;
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { description: { contains: search } },
      { location: { contains: search } },
      { tags: { contains: search } },
    ];
  }

  const orderBy: Record<string, string> = {};
  if (sort === 'deadline') orderBy.submissionDeadline = 'asc';
  else if (sort === 'prize') orderBy.prizeTotal = 'desc';
  else orderBy.createdAt = 'desc';

  const competitions = await db.competition.findMany({
    where,
    orderBy,
    include: { _count: { select: { submissions: true } } },
  });

  return NextResponse.json(competitions);
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, featured, status } = body;
    if (!id) return NextResponse.json({ error: 'Missing competition id' }, { status: 400 });

    const data: Record<string, unknown> = {};
    if (typeof featured === 'boolean') data.featured = featured;
    if (status) data.status = status;

    const competition = await db.competition.update({ where: { id }, data });
    return NextResponse.json(competition);
  } catch (error) {
    console.error('Update competition error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      creatorId, title, type, description, location, discipline,
      prizeTotal, prizeCurrency, prizeBreakdown, entryFee,
      registrationOpens, submissionDeadline, resultsDate,
      requirements, evaluationCriteria, anonymized, tags,
    } = body;

    if (!title || !type || !description || !submissionDeadline) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Generate slug from title
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);

    const competition = await db.competition.create({
      data: {
        slug,
        title,
        type,
        description,
        location: location || null,
        discipline: discipline || 'architecture',
        prizeTotal: prizeTotal ? parseFloat(prizeTotal) : null,
        prizeCurrency: prizeCurrency || 'USD',
        prizeBreakdown: prizeBreakdown ? JSON.stringify(prizeBreakdown) : null,
        entryFee: entryFee ? parseFloat(entryFee) : 0,
        registrationOpens: registrationOpens ? new Date(registrationOpens) : null,
        submissionDeadline: new Date(submissionDeadline),
        resultsDate: resultsDate ? new Date(resultsDate) : null,
        requirements: requirements ? JSON.stringify(requirements) : null,
        evaluationCriteria: evaluationCriteria ? JSON.stringify(evaluationCriteria) : null,
        anonymized: anonymized !== false,
        tags: tags || null,
        source: 'archion',
        status: 'open',
        visibility: 'public',
        creatorId: creatorId || null,
        organizerName: 'Archion',
        publishedAt: new Date(),
      },
    });

    // Update client profile stats
    if (creatorId) {
      await db.clientProfile.updateMany({
        where: { userId: creatorId },
        data: { totalCompetitions: { increment: 1 } },
      });
    }

    return NextResponse.json(competition);
  } catch (error) {
    console.error('Create competition error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
