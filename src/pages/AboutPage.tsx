import { Link } from 'react-router-dom';
import { CtaBanner } from '../components/ui/CtaBanner';
import { ArrowRightIcon } from '../components/ui/Icons';
import { OfficeCards } from '../components/ui/OfficeCards';
import { PageHero } from '../components/ui/PageHero';
import { Photo } from '../components/ui/Photo';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const OBJECTIVES = [
  'A steady source of high-quality customers.',
  'Strong IT work across Canada, the USA, North America and Europe.',
  'Direct participation through our own people in how the work is run.',
  'An edge in delivery from quality and accuracy of product design.',
  'Exposure of web, app and API design in the Canadian market through a real local presence.',
];

const VALUES = [
  {
    title: 'Quality first',
    description:
      'Highest quality product, total client satisfaction, timely delivery, and a fair quality-to-price ratio.',
  },
  {
    title: 'Useful by default',
    description:
      'We emphasise user-friendliness through a focused team: products people can run without a specialist standing by.',
  },
  {
    title: 'Stay after launch',
    description:
      'Requirements, testing, design, maintenance and project design are all part of the same relationship.',
  },
];

export function AboutPage() {
  useDocumentMeta(
    'About Us — Appwedo',
    'Appwedo is a software company for web, app and API work, with studios in Dhaka and Victoria.'
  );

  return (
    <>
      <PageHero
        title="Software built in Dhaka and Victoria"
        description="We solve business problems related to websites, apps and APIs, with offices in Bangladesh and Canada."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About us' }]}
        photo="developers-table"
      />

      <section className="section">
        <div className="wrap split">
          <h2>Built to take software to the next level</h2>
          <div className="prose">
            <p className="prose-lead">
              Appwedo is a software development company committed to solving large business problems
              around websites, apps and APIs. The main office is in Kalabagan, Dhaka, with a Canadian
              office in Victoria, British Columbia.
            </p>
            <p>
              We bring fresh concepts, current trends and work that is easy to maintain. Alongside
              custom web, mobile and microservice API work, we build digital health and insurance
              management platforms, covering micro-insurance administration, automated claims with
              Prescription AI, telemedicine, and hospital, diagnostic and pharmacy ERP systems.
            </p>
            <p>
              We also design and integrate microservice APIs for flexibility, reliability and speed,
              and expand into cloud, infrastructure, automation and security as clients need it.
            </p>
            <p>
              The aim is a footprint in Canada and North America for businesses that need web, app
              and API work that actually attracts their customers, with competitive rates and
              reliable delivery.
            </p>
            <Link className="text-link" to="/mission">
              Read our mission and vision
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-forest">
        <div className="wrap">
          <SectionHeader title="How we work" />
          <div className="columns-3">
            {VALUES.map((value) => (
              <div key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-media">
          <div className="media">
            <Photo name="developers-laptops" sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div>
            <h2>A durable client base, not a one-off project shop</h2>
            <ul className="ruled-list">
              {OBJECTIVES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap">
          <SectionHeader title="Where to find us" />
          <OfficeCards />
        </div>
      </section>

      <CtaBanner
        title="Work with Appwedo"
        description="Whether you need a new product or a cleaner API for what you already run, start with a conversation."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="Meet the team"
        secondaryTo="/team"
      />
    </>
  );
}
