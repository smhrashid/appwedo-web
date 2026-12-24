import { Link, useParams } from 'react-router-dom';
import { CtaBanner } from '../components/ui/CtaBanner';
import { ArrowRightIcon, CheckIcon } from '../components/ui/Icons';
import { PageHero } from '../components/ui/PageHero';
import { ProductGrid } from '../components/ui/ProductGrid';
import { SectionHeader } from '../components/ui/SectionHeader';
import { getRelatedProducts } from '../data/products';
import { findServiceBySlug } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const service = findServiceBySlug(slug);

  useDocumentMeta(service ? `${service.title} — Appwedo` : 'Service not found', service?.short);

  if (!service) {
    return <NotFoundPage title="Service not found" />;
  }

  const related = getRelatedProducts(service.slug);

  return (
    <>
      <PageHero
        title={service.title}
        description={service.hero}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/service' },
          { label: service.title },
        ]}
        photo={service.photo}
        actions={
          <Link className="btn btn-primary" to="/inquiry">
            Get a quote
            <ArrowRightIcon size={17} />
          </Link>
        }
      />

      <section className="section">
        <div className="wrap split">
          <h2>{service.short}</h2>
          <div className="prose">
            <p className="prose-lead">{service.description}</p>
            <h3>What’s included</h3>
            <ul className="check-list">
              {service.features.map((feature) => (
                <li key={feature}>
                  <CheckIcon size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <SectionHeader title="Related products" />
          <ProductGrid products={related} />
        </div>
      </section>

      <CtaBanner
        title="Tell us what you need to build"
        description="Share your goals and timeline, and we will respond with clear next steps."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="All services"
        secondaryTo="/service"
      />
    </>
  );
}
