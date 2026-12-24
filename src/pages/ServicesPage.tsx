import { CtaBanner } from '../components/ui/CtaBanner';
import { PageHero } from '../components/ui/PageHero';
import { ProcessSteps } from '../components/ui/ProcessSteps';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceCard } from '../components/ui/ServiceCard';
import { getIndustryServices, getStudioServices } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ServicesPage() {
  useDocumentMeta(
    'Services — Appwedo',
    'Web application, mobile app, API, UI/UX, CMS, technical support, insurance platforms, claims & Prescription AI, telemedicine, and hospital/pharmacy ERP.'
  );

  return (
    <>
      <PageHero
        title="Services"
        description="Core software engineering, paired with specialist platforms for digital health, claims and insurance."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        photo="pair-programming"
      />

      <section className="section">
        <div className="wrap">
          <SectionHeader
            title="Software studio"
            description="Custom web applications, mobile apps, APIs, UI/UX, CMS engineering and year-round support."
          />
          <div className="tiles tiles-3">
            {getStudioServices().map((service) => (
              <ServiceCard key={service.slug} service={service} showFeatures />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-forest">
        <div className="wrap">
          <SectionHeader
            title="Industry platforms"
            description="Operational platforms for insurers, clinics, hospitals, diagnostic labs, pharmacies and member programs."
          />
          <div className="tiles tiles-2">
            {getIndustryServices().map((service) => (
              <ServiceCard key={service.slug} service={service} showFeatures />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <SectionHeader
            title="How every project moves forward"
            description="Clear requirements, iterative design and dependable care after launch."
          />
          <ProcessSteps />
        </div>
      </section>

      <CtaBanner
        title="Need a mix of these, not just one?"
        description="Most clients do. Tell us the outcome, and we will propose the smallest set of services that gets you there."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="Contact us"
        secondaryTo="/contact"
      />
    </>
  );
}
