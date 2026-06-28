export default function SummaryCards({ transactions }) {
  const fmt = (n) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expenses;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className={`rounded-xl shadow p-5 bg-white border-l-4 ${balance >= 0 ? 'border-green-500' : 'border-red-500'}`}>
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Balance</p>
        <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(balance)}</p>
      </div>
      <div className="rounded-xl shadow p-5 bg-white border-l-4 border-green-400">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Income</p>
        <p className="text-2xl font-bold text-green-600">{fmt(income)}</p>
      </div>
      <div className="rounded-xl shadow p-5 bg-white border-l-4 border-red-400">
        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Expenses</p>
        <p className="text-2xl font-bold text-red-600">{fmt(expenses)}</p>
      </div>
    </div>
  );
}
