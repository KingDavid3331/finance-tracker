import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import Nav from '@/components/Nav';
import SummaryCards from '@/components/SummaryCards';
import MonthlyChart from '@/components/MonthlyChart';
import CategoryPieChart from '@/components/CategoryPieChart';
import Link from 'next/link';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/auth/signin');

  const transactions = await prisma.transaction.findMany({
    where: { userId: session.user.id },
    include: { category: true },
    orderBy: { date: 'desc' },
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Nav />
      <main className="flex-1 p-6 flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
          <Link
            href="/transactions/new"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm"
          >
            + Add Transaction
          </Link>
        </div>
        <SummaryCards transactions={transactions} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MonthlyChart transactions={transactions} />
          <CategoryPieChart transactions={transactions} />
        </div>
      </main>
    </div>
  );
}
