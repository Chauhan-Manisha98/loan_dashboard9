
'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-100 p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">Loan Picks Dashboard</h1>
      <div className="flex gap-4">
        <Link href="/">Dashboard</Link>
        <Link href="/all-products">All Products</Link>
      </div>
    </nav>
  );
}
