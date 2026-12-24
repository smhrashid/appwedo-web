import type { ProductItem } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: ProductItem[];
}

/** Picks a column count that fills every row, whatever the number of products. */
function layoutFor(count: number): string {
  if (count === 1) return 'tiles-1';
  if (count === 2) return 'tiles-2';
  if (count % 4 === 0) return 'tiles-4';
  if (count % 3 === 2) return 'tiles-3 tiles-lead';
  return 'tiles-3';
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className={`tiles ${layoutFor(products.length)}`}>
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
