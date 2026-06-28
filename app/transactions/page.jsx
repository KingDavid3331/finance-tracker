import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Nav from '@/components/Nav';
import TransactionList from '@/components/TransactionList';
import TransactionFilters from '@/components/TransactionFilters';
import Link from 'next/link';
import { Suspense } from 'react';

export default async function TransactionsPage({ searchParams }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/signin');

  const { from, to, categoryId } = searchParams ?? {};
  const where = { userId: session.user.id };
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from);
    if (to) where.date.lte = new Date(to + 'T23:59:59');
  }
  if (categoryId) where.categoryId = categoryId;

  const [transactions, categories] = await Promise.all([
    prisma.transaction.findMany({
      where,
      include: { category: true },
      orderBy: { date: 'desc' },
    }),
    prisma.category.findMany({
      where: { userId: session.user.id },
      orderBy: { name: 'asc' },
    }),
  ]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Nav />
      <main className="flex-1 p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Transactions</h1>
          <Link
            href="/transactions/new"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm"
          >
            + Add
          </Link>
        </div>
        <Suspense>
          <TransactionFilters categories={categories} />
        </Suspense>
        <TransactionList transactions={transactions} />
      </main>
    </div>
  );
}
