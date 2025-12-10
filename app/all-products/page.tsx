
'use client' ;
import { useState } from 'react';
import ProductCard from '../../components/ProductCard';
//import { products } from '../../data/products';
import { products } from '@/data/product';

export default function AllProductsPage() {
  const [bankFilter, setBankFilter] = useState('');
  const [minApr, setMinApr] = useState('');
  const [maxApr, setMaxApr] = useState('');
  const [minIncome, setMinIncome] = useState('');
  const [minCreditScore, setMinCreditScore] = useState('');

  // Filter products based on input
  const filteredProducts = products.filter((p) => {
    if (bankFilter && !p.bank.toLowerCase().includes(bankFilter.toLowerCase())) return false;
    if (minApr && p.rate_apr < Number(minApr)) return false;
    if (maxApr && p.rate_apr > Number(maxApr)) return false;
    if (minIncome && p.min_income < Number(minIncome)) return false;
    if (minCreditScore && p.min_credit_score < Number(minCreditScore)) return false;
    return true;
  });

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Loan Products</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <input
          type="text"
          placeholder="Bank Name"
          value={bankFilter}
          onChange={(e) => setBankFilter(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Min APR"
          value={minApr}
          onChange={(e) => setMinApr(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Max APR"
          value={maxApr}
          onChange={(e) => setMaxApr(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Min Income"
          value={minIncome}
          onChange={(e) => setMinIncome(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Min Credit Score"
          value={minCreditScore}
          onChange={(e) => setMinCreditScore(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      {/* Products Grid */}
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
