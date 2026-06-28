'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

const links = [
  { href: '/', label: 'Dashboard' },
  { href: '/transactions', label: 'Transactions' },
  { href: '/categories', label: 'Categories' },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="w-52 bg-white border-r border-gray-100 flex flex-col py-6 px-4 gap-1 shrink-0">
      <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-4 px-2">Finance</p>
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
            pathname === href
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          {label}
        </Link>
      ))}
      <button
        onClick={() => signOut({ callbackUrl: '/auth/signin' })}
        className="mt-auto px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 text-left"
      >
        Sign Out
      </button>
    </nav>
  );
}
