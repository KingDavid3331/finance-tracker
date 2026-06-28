'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TransactionList({ transactions }) {
  const router = useRouter();

  async function handleDelete(id) {
    if (!confirm('Delete this transaction?')) return;
    await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
    router.refresh();
  }

  const fmt = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-xs text-gray-400 uppercase">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Note</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-500">
                {new Date(t.date).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: t.category.color + '22', color: t.category.color }}
                >
                  {t.category.name}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{t.note || '—'}</td>
              <td className={`px-4 py-3 text-sm font-semibold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
              </td>
              <td className="px-4 py-3 flex gap-3">
                <Link
                  href={`/transactions/${t.id}/edit`}
                  className="text-xs text-indigo-400 hover:text-indigo-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="text-xs text-red-400 hover:text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {transactions.length === 0 && (
        <p className="text-center text-sm text-gray-400 py-8">No transactions yet.</p>
      )}
    </div>
  );
}
