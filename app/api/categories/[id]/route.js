import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function DELETE(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const category = await prisma.category.findFirst({
    where: { id: params.id, userId: session.user.id },
  });
  if (!category) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  if (category.isDefault) return NextResponse.json({ error: 'Cannot delete default category' }, { status: 400 });

  const inUse = await prisma.transaction.findFirst({ where: { categoryId: params.id } });
  if (inUse) return NextResponse.json({ error: 'Category is in use by transactions' }, { status: 400 });

  await prisma.category.delete({ where: { id: params.id } });
  return NextResponse.json({ ok: true });
}
