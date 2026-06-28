import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function GET(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const categoryId = searchParams.get('categoryId');

  const where = { userId: session.user.id };
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from);
    if (to) where.date.lte = new Date(to + 'T23:59:59');
  }
  if (categoryId) where.categoryId = categoryId;

  const transactions = await prisma.transaction.findMany({
    where,
    include: { category: true },
    orderBy: { date: 'desc' },
  });
  return NextResponse.json(transactions);
}

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { type, amount, categoryId, date, note } = await req.json();
  if (!type || !amount || !categoryId || !date)
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });

  const category = await prisma.category.findFirst({
    where: { id: categoryId, userId: session.user.id },
  });
  if (!category)
    return NextResponse.json({ error: 'Invalid category' }, { status: 400 });

  const transaction = await prisma.transaction.create({
    data: {
      userId: session.user.id,
      type,
      amount: parseFloat(amount),
      categoryId,
      date: new Date(date),
      note: note || '',
    },
    include: { category: true },
  });
  return NextResponse.json(transaction, { status: 201 });
}
