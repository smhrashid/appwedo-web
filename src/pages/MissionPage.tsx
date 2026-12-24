import { CtaBanner } from '../components/ui/CtaBanner';
import { CheckIcon } from '../components/ui/Icons';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const IN_PRACTICE = [
  'Web, app and API in one studio',
  'Requirements before code',
  'Testing and maintenance as part of delivery',
  'Hosting and portal operations when you need them',
];

export function MissionPage() {
  useDocumentMeta(
    'Mission & Vision — Appwedo',
    'Appwedo’s mission is to ship quality web, app and API products and export that work worldwide.'
  );

  return (
    <>
      <PageHero
        title="Mission and vision"
        description="Identify the work that matters, ship it well, and keep a solid client base around the globe."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/about' },
          { label: 'Mission and vision' },
        ]}
        photo="sticky-note-planning"
      />

      <section className="section">
        <div className="wrap split">
          <h2>Our mission is to build products people can trust</h2>
          <div className="prose">
            <p className="prose-lead">
              At Appwedo we develop innovative products and services that provide complete
              communication and information solutions.
            </p>
            <p>
              Among them: web design and development, tailor-made applications, ERPs, CRMs,
              e-commerce, B2B and B2C applications, managed hosting and internet portal management.
            </p>
            <p>
              The foremost focus is to identify software engineering requirements, testing,
              designing, maintenance and project design, so we can create a solid, satisfied client
              base. Those clients are the proof of the quality of the work.
            </p>
            <ul className="check-list check-list-2">
              {IN_PRACTICE.map((item) => (
                <li key={item}>
                  <CheckIcon size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-forest">
        <div className="wrap split">
          <h2>Our vision is to export quality software worldwide</h2>
          <div className="prose">
            <p className="prose-lead">
              Our priority is to lead in the technology we explore, and to develop advanced
              information technologies for multi-user operation.
            </p>
            <p>
              The business philosophy is straightforward: highest quality, total client satisfaction,
              timely delivery, and the best quality-to-price ratio we can honestly offer. We want
              products that feel easy to use, built by a positive, focused team.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Looking for a long-term software partner?"
        description="Talk to our team about your roadmap, platform or integration goals."
        primaryLabel="Get a quote"
        primaryTo="/inquiry"
        secondaryLabel="Meet the team"
        secondaryTo="/team"
      />
    </>
  );
}
