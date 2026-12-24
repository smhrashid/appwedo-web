import { Link } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';
import { ContactDetails } from '../components/ui/ContactDetails';
import { ArrowRightIcon } from '../components/ui/Icons';
import { PageHero } from '../components/ui/PageHero';
import { COMPANY, CONTACT_SUBJECTS, FAQ_ITEMS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ContactPage() {
  useDocumentMeta('Contact Us — Appwedo', 'Contact Appwedo about web, app and API projects.');

  return (
    <>
      <PageHero
        title="Contact us"
        description="Reach the Appwedo team about a new product, an integration, or support for something we already built."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        photo="table-meeting"
      />

      <section className="section">
        <div className="wrap form-layout">
          <div>
            <h2>Send a message</h2>
            <p className="form-intro">
              We typically reply within one business day. For urgent production issues, please call.
            </p>
            <ContactForm
              idPrefix="contact"
              subjects={CONTACT_SUBJECTS}
              subjectPlaceholder="Select a subject"
              emailPlaceholder="you@company.com"
              messagePlaceholder="How can we help you?"
              messageRows={6}
              submitLabel="Send message"
            />
          </div>

          <aside className="aside-panel">
            <h2>Talk to us directly</h2>
            <ContactDetails />
            {COMPANY.offices.map((office) => (
              <address key={office.label}>
                <strong>
                  {office.city}, {office.label}
                </strong>
                {office.address}
              </address>
            ))}
            <Link className="text-link" to="/location">
              Maps and directions
              <ArrowRightIcon size={16} />
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section-mist">
        <div className="wrap split">
          <h2>Common questions</h2>
          <div className="faq">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} open={item.defaultOpen}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
