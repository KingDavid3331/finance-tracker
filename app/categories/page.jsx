'use client';
import { useEffect, useState } from 'react';
import Nav from '@/components/Nav';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#6366f1');
  const [error, setError] = useState('');

  useEffect(() => { loadCategories(); }, []);

  async function loadCategories() {
    const res = await fetch('/api/categories');
    const data = await res.json();
    setCategories(data);
  }

  async function handleAdd(e) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error);
      return;
    }
    setName('');
    loadCategories();
  }

  async function handleDelete(id) {
    const res = await fetch(`/api/categories/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error);
      return;
    }
    loadCategories();
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Nav />
      <main className="flex-1 p-6 max-w-lg">
        <h1 className="text-xl font-bold text-gray-900 mb-6">Categories</h1>

        <form onSubmit={handleAdd} className="flex gap-2 mb-6">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category name"
            required
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-10 h-10 rounded cursor-pointer border border-gray-300"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
          >
            Add
          </button>
        </form>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <ul className="flex flex-col gap-2">
          {categories.map((c) => (
            <li key={c.id} className="flex items-center justify-between bg-white rounded-lg shadow px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: c.color }} />
                <span className="text-sm text-gray-700">{c.name}</span>
                {c.isDefault && <span className="text-xs text-gray-400">(default)</span>}
              </div>
              {!c.isDefault && (
                <button
                  onClick={() => handleDelete(c.id)}
                  className="text-xs text-red-400 hover:text-red-600"
                >
                  Delete
                </button>
              )}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
