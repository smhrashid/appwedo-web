import { Link } from 'react-router-dom';
import { CtaBanner } from '../components/ui/CtaBanner';
import { ArrowRightIcon } from '../components/ui/Icons';
import { PageHero } from '../components/ui/PageHero';
import { Photo } from '../components/ui/Photo';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const UX_PRINCIPLES = [
  {
    title: 'Iterative',
    description: 'Short design cycles that improve the product step by step alongside engineering.',
  },
  {
    title: 'Interactive',
    description: 'Clickable flows and realistic prototypes so teams validate decisions early.',
  },
  {
    title: 'Collaborative',
    description:
      'We work directly with your product owners and developers instead of handing off static files.',
  },
  {
    title: 'Frictionless',
    description:
      'Clear navigation and thoughtful hierarchy so users complete tasks without hesitation.',
  },
];

export function UiuxPage() {
  useDocumentMeta(
    'UI/UX Design — Appwedo',
    'UI/UX design services from Appwedo: iterative, collaborative product design.'
  );

  return (
    <>
      <PageHero
        title="UI/UX design"
        description="Iterative, collaborative product design that keeps users moving without friction."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/service' },
          { label: 'UI/UX design' },
        ]}
        photo="wireframes"
        actions={
          <>
            <Link className="btn btn-primary" to="/inquiry">
              Start a design project
              <ArrowRightIcon size={17} />
            </Link>
            <Link className="btn btn-outline" to="/service/uiux">
              What’s included
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="wrap split split-media">
          <div className="media">
            <Photo name="colour-wireframes" sizes="(min-width: 900px) 50vw, 100vw" />
          </div>
          <div className="prose">
            <h2>Interfaces people understand immediately</h2>
            <p className="prose-lead">
              We run the UI/UX process, work with the development team, and take an agile approach to
              improvements.
            </p>
            <p>
              User experience design is more than a buzzword: it is required for modern products.
              People rarely praise a great experience; they only complain when something gets in the
              way.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-forest">
        <div className="wrap">
          <SectionHeader
            title="How our UX process works"
            description="Practical product design built around engineering delivery and real user tasks."
          />
          <div className="columns-4">
            {UX_PRINCIPLES.map((principle) => (
              <div key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a sharper interface for your web or mobile app?"
        description="Share your product link or concept and we will outline a focused UI/UX engagement."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="All services"
        secondaryTo="/service"
      />
    </>
  );
}
