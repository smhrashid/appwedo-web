import { useSearchParams } from 'react-router-dom';
import { CtaBanner } from '../components/ui/CtaBanner';
import { PageHero } from '../components/ui/PageHero';
import { ProductGrid } from '../components/ui/ProductGrid';
import { SectionHeader } from '../components/ui/SectionHeader';
import {
  isProductCategoryKey,
  PRODUCT_CATEGORIES,
  PRODUCT_FAMILIES,
  PRODUCTS,
} from '../data/products';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import type { ProductCategoryKey, ProductItem } from '../types';

/** Products in the given categories, with live ones first. */
function productsIn(categories: ProductCategoryKey[]): ProductItem[] {
  return PRODUCTS.filter((product) => categories.includes(product.category)).sort(
    (a, b) => Number(Boolean(b.liveBadge)) - Number(Boolean(a.liveBadge))
  );
}

export function ProductsPage() {
  useDocumentMeta(
    'Products — Appwedo',
    'Insurance management, claims & Prescription AI, telemedicine, hospital/pharmacy ERP, UI/UX, CMS, mobile apps and APIs from Appwedo.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get('category');
  const selected: ProductCategoryKey = isProductCategoryKey(requested) ? requested : 'all';

  function selectCategory(key: ProductCategoryKey) {
    setSearchParams(key === 'all' ? {} : { category: key }, {
      replace: true,
      preventScrollReset: true,
    });
  }

  return (
    <>
      <PageHero
        title="Products"
        description="Insurance platforms, digital health suites, payment APIs, mobile apps and CMS tools, ready to tailor."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
        photo="app-analytics"
      />

      <div className="filter-bar">
        <div className="wrap filter-scroll" role="group" aria-label="Filter products by category">
          {PRODUCT_CATEGORIES.map((category) => (
            <button
              key={category.key}
              type="button"
              aria-pressed={selected === category.key}
              onClick={() => selectCategory(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {selected === 'all' ? (
        PRODUCT_FAMILIES.map((family, index) => (
          <section
            key={family.title}
            className={`section section-compact${index % 2 === 1 ? ' section-mist' : ''}`}
          >
            <div className="wrap">
              <SectionHeader title={family.title} description={family.description} />
              <ProductGrid products={productsIn(family.categories)} />
            </div>
          </section>
        ))
      ) : (
        <section className="section section-compact">
          <div className="wrap">
            <SectionHeader
              title={PRODUCT_CATEGORIES.find((category) => category.key === selected)?.label}
            />
            <ProductGrid products={productsIn([selected])} />
          </div>
        </section>
      )}

      <CtaBanner
        title="Want to adapt one of these for your team?"
        description="We configure, extend and integrate every product around how your organisation actually works."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="Explore services"
        secondaryTo="/service"
      />
    </>
  );
}
