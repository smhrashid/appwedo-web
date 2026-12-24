import { Link } from 'react-router-dom';
import { getProductCategoryLabel } from '../../data/products';
import type { ProductItem } from '../../types';
import { LiveBadge } from './LiveBadge';
import { Photo } from './Photo';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link className="tile" to={`/product/${product.slug}`}>
      <div className="tile-photo">
        <Photo name={product.photo} decorative />
        {product.liveBadge && <LiveBadge label={product.liveBadge} />}
      </div>
      <div className="tile-body">
        <span className="tile-meta">{getProductCategoryLabel(product.category)}</span>
        <h3>{product.title}</h3>
        <p>{product.short}</p>
      </div>
    </Link>
  );
}
