import { Link, useParams } from 'react-router-dom';
import { CtaBanner } from '../components/ui/CtaBanner';
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  GitHubIcon,
  PlayStoreIcon,
} from '../components/ui/Icons';
import { LiveBadge } from '../components/ui/LiveBadge';
import { PageHero } from '../components/ui/PageHero';
import { ProductGrid } from '../components/ui/ProductGrid';
import { SectionHeader } from '../components/ui/SectionHeader';
import { findProductBySlug, getProductCategoryLabel, getSimilarProducts } from '../data/products';
import { findServiceBySlug } from '../data/services';
import { getLeadDirector } from '../data/team';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { getVisibleLinks } from '../utils/links';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = findProductBySlug(slug);

  useDocumentMeta(product ? `${product.title} — Appwedo` : 'Product not found', product?.short);

  if (!product) {
    return <NotFoundPage title="Product not found" />;
  }

  const links = getVisibleLinks(product.externalLinks);
  const service = findServiceBySlug(product.service);
  const peers = getSimilarProducts(product);
  const leadDirector = getLeadDirector();
  const isLeadProject = leadDirector.productSlugs?.includes(product.slug) ?? false;

  return (
    <>
      <PageHero
        title={product.title}
        description={product.short}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/product' },
          { label: product.title },
        ]}
        photo={product.photo}
        status={product.liveBadge && <LiveBadge label={product.liveBadge} />}
        actions={
          <>
            {links.map((link, index) => (
              <a
                key={link.url}
                className={`btn ${index === 0 ? 'btn-primary' : 'btn-outline'}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.kind === 'playstore' ? <PlayStoreIcon size={17} /> : <ExternalLinkIcon size={17} />}
                {link.label}
              </a>
            ))}
            <Link className={`btn ${links.length > 0 ? 'btn-outline' : 'btn-primary'}`} to="/inquiry">
              Get a quote
              <ArrowRightIcon size={17} />
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="wrap split">
          <h2>What it does</h2>
          <div className="prose">
            <p className="prose-lead">{product.description}</p>
            <dl className="facts">
              <div>
                <dt>Category</dt>
                <dd>{getProductCategoryLabel(product.category)}</dd>
              </div>
              {service && (
                <div>
                  <dt>Service</dt>
                  <dd>
                    <Link to={`/service/${service.slug}`}>{service.title}</Link>
                  </dd>
                </div>
              )}
              {product.techTags && (
                <div>
                  <dt>Built with</dt>
                  <dd>{product.techTags.join(', ')}</dd>
                </div>
              )}
              {isLeadProject && (
                <div>
                  <dt>Architect</dt>
                  <dd>
                    <Link to={`/team/${leadDirector.slug}`}>{leadDirector.name}</Link>
                  </dd>
                </div>
              )}
              {product.githubUrl && (
                <div>
                  <dt>Source</dt>
                  <dd>
                    <a href={product.githubUrl} target="_blank" rel="noopener noreferrer">
                      <GitHubIcon size={17} /> View on GitHub
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {peers.length > 0 && (
        <section className="section section-mist">
          <div className="wrap">
            <SectionHeader title="Related products" />
            <ProductGrid products={peers} />
          </div>
        </section>
      )}

      <CtaBanner
        title="Could this work for your team?"
        description="Tell us a little about your users and timeline. We will come back with clear next steps."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="All products"
        secondaryTo="/product"
      />
    </>
  );
}
