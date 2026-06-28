'use client';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function buildPieData(transactions) {
  const map = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      const key = t.category.name;
      if (!map[key]) map[key] = { name: key, value: 0, color: t.category.color };
      map[key].value += t.amount;
    });
  return Object.values(map);
}

export default function CategoryPieChart({ transactions }) {
  const data = buildPieData(transactions);

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-5 flex items-center justify-center">
        <p className="text-sm text-gray-400">No expense data yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Spending by Category</h2>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
            {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
          </Pie>
          <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
