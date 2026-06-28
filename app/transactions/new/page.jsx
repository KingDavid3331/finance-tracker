import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Nav from '@/components/Nav';
import TransactionForm from '@/components/TransactionForm';

export default async function NewTransactionPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/signin');

  const categories = await prisma.category.findMany({
    where: { userId: session.user.id },
    orderBy: { name: 'asc' },
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Nav />
      <main className="flex-1 p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-6">Add Transaction</h1>
        <TransactionForm categories={categories} />
      </main>
    </div>
  );
}
