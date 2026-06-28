import { redirect, notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Nav from '@/components/Nav';
import TransactionForm from '@/components/TransactionForm';

export default async function EditTransactionPage({ params }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/signin');

  const transaction = await prisma.transaction.findFirst({
    where: { id: params.id, userId: session.user.id },
  });
  if (!transaction) notFound();

  const categories = await prisma.category.findMany({
    where: { userId: session.user.id },
    orderBy: { name: 'asc' },
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Nav />
      <main className="flex-1 p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-6">Edit Transaction</h1>
        <TransactionForm categories={categories} initial={transaction} />
      </main>
    </div>
  );
}
