import { Link } from 'react-router-dom';
import { CtaBanner } from '../components/ui/CtaBanner';
import { ArrowRightIcon, MailIcon, PhoneIcon } from '../components/ui/Icons';
import { PageHero } from '../components/ui/PageHero';
import { COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SupportPage() {
  useDocumentMeta('Support — Appwedo', 'Support desk for Appwedo web, app and API systems.');

  return (
    <>
      <PageHero
        title="Support"
        description="Production care for the web, app and API systems we build and maintain."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Support' }]}
        photo="headset"
        actions={
          <>
            <a className="btn btn-primary" href={`tel:${COMPANY.phoneHref}`}>
              <PhoneIcon size={17} />
              Call {COMPANY.phone}
            </a>
            <a className="btn btn-outline" href={`mailto:${COMPANY.email}`}>
              <MailIcon size={17} />
              Email support
            </a>
          </>
        }
      />

      <section className="section">
        <div className="wrap columns-3">
          <div>
            <h2>Call for outages</h2>
            <p>Use the phone line for outages and issues that cannot wait for email.</p>
            <a className="text-link" href={`tel:${COMPANY.phoneHref}`}>
              {COMPANY.phone}
            </a>
          </div>
          <div>
            <h2>Email everything else</h2>
            <p>Send the environment, last change, and what you expected to see.</p>
            <a className="text-link" href={`mailto:${COMPANY.email}`}>
              {COMPANY.email}
            </a>
          </div>
          <div>
            <h2>Yearly support plans</h2>
            <p>Priority fixes, updates and a named engineering contact.</p>
            <Link className="text-link" to="/service/technical-support">
              About technical support
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Prefer to write it down?"
        description="Describe the system and the problem in our contact form, and the team will follow up."
        primaryLabel="Open contact form"
        primaryTo="/contact"
        photo="typing-laptop"
      />
    </>
  );
}
