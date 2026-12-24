import { Link } from 'react-router-dom';
import { HeroSlider } from '../components/HeroSlider';
import { ServiceExplorer } from '../components/ServiceExplorer';
import { CtaBanner } from '../components/ui/CtaBanner';
import { LeadProfile } from '../components/ui/LeadProfile';
import { OfficeCards } from '../components/ui/OfficeCards';
import { ProcessSteps } from '../components/ui/ProcessSteps';
import { ProductGrid } from '../components/ui/ProductGrid';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceCard } from '../components/ui/ServiceCard';
import { TeamCard } from '../components/ui/TeamCard';
import { TECH_GROUPS } from '../data/company';
import { findProductBySlug, PRODUCTS } from '../data/products';
import { getIndustryServices, getStudioServices } from '../data/services';
import { getLeadDirector, getOtherTeamMembers } from '../data/team';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const FEATURED_PRODUCTS = [
  'insurance-management-platform',
  'imp-mobile-app',
  'payment-gateway-hub',
  'prescription-ai',
  'lockobell',
].flatMap((slug) => findProductBySlug(slug) ?? []);

export function HomePage() {
  useDocumentMeta(
    'Appwedo — Web, Mobile, API, FinTech, Digital Health & Insurance Software',
    'Appwedo builds web applications, mobile apps, RESTful payment APIs, insurance management platforms, actuarial calculators, claims & Prescription AI, telemedicine, and hospital/pharmacy ERP systems.'
  );

  const leadDirector = getLeadDirector();

  return (
    <>
      <HeroSlider />

      <section className="section">
        <div className="wrap">
          <SectionHeader
            title="One studio for web, mobile and API"
            description="For companies that need a website, an app, an API, or all three working as one system."
          />
          <ServiceExplorer services={getStudioServices()} />
        </div>
      </section>

      <section className="section section-forest">
        <div className="wrap">
          <SectionHeader
            title="Platforms for insurance and healthcare"
            description="Built for insurers, clinics, hospitals, diagnostic labs, pharmacies and the people they serve."
            action={
              <Link className="btn btn-outline-light" to="/service">
                All services
              </Link>
            }
          />
          <div className="tiles tiles-4">
            {getIndustryServices().map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeader
            title="Products you can start from"
            description="Some are live today, and each one can be adapted to the way your organisation works."
            action={
              <Link className="btn btn-outline" to="/product">
                All {PRODUCTS.length} products
              </Link>
            }
          />
          <ProductGrid products={FEATURED_PRODUCTS} />
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <SectionHeader
            title="From requirements to long-term care"
            description="Every engagement follows the same four stages, so there are no surprises between kickoff and launch."
          />
          <ProcessSteps />
          <dl className="tech">
            {TECH_GROUPS.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeader
            title="The people you will work with"
            description="Led by deep actuarial, banking API and enterprise software experience."
            action={
              <Link className="btn btn-outline" to="/team">
                Meet the team
              </Link>
            }
          />
          <LeadProfile member={leadDirector} />
          <div className="people">
            {getOtherTeamMembers(leadDirector.slug).map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <SectionHeader
            title="Two offices, one team"
            description="Our main studio is in Dhaka, with a Canadian office in Victoria, British Columbia."
          />
          <OfficeCards />
        </div>
      </section>

      <CtaBanner
        title="Ready to build your next product?"
        description="Tell us about the web app, mobile app, API or platform you need. We will come back with a clear plan."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="Contact us"
        secondaryTo="/contact"
      />
    </>
  );
}
