
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/product';

export default function Page() {
  const top5 = products.slice(0, 5); // first 5 products
  const bestMatch = top5[0]; // first product is the Best Match

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Top 5 Loans</h1>

      {/* Best Match Card */}
      <h2 className="text-xl font-semibold mb-2">Best Match</h2>
      <div className="mb-6">
        <ProductCard product={bestMatch} />
      </div>

      {/* Other Top 4 */}
      <h2 className="text-xl font-semibold mb-2">Other Matches</h2>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {top5.slice(1).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}

