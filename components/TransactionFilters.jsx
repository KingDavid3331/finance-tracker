'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function TransactionFilters({ categories }) {
  const router = useRouter();
  const params = useSearchParams();
  const [from, setFrom] = useState(params.get('from') || '');
  const [to, setTo] = useState(params.get('to') || '');
  const [categoryId, setCategoryId] = useState(params.get('categoryId') || '');

  function applyFilters() {
    const q = new URLSearchParams();
    if (from) q.set('from', from);
    if (to) q.set('to', to);
    if (categoryId) q.set('categoryId', categoryId);
    router.push(`/transactions?${q.toString()}`);
  }

  function clearFilters() {
    setFrom(''); setTo(''); setCategoryId('');
    router.push('/transactions');
  }

  return (
    <div className="flex flex-wrap gap-3 items-end bg-white rounded-xl shadow p-4">
      <div>
        <label className="block text-xs text-gray-400 mb-1">From</label>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">To</label>
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Category</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <button
        onClick={applyFilters}
        className="bg-indigo-600 text-white px-4 py-1.5 rounded text-sm hover:bg-indigo-700 transition"
      >
        Filter
      </button>
      <button
        onClick={clearFilters}
        className="border border-gray-300 text-gray-500 px-4 py-1.5 rounded text-sm hover:bg-gray-50 transition"
      >
        Clear
      </button>
    </div>
  );
}
