import { ContactForm } from '../components/ContactForm';
import { ContactDetails } from '../components/ui/ContactDetails';
import { PageHero } from '../components/ui/PageHero';
import { INQUIRY_SUBJECTS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const NEXT_STEPS = [
  'We review your product scope, users and timeline carefully.',
  'We respond within one business day with focused questions or next steps.',
  'You receive a clear, right-sized plan instead of a generic brochure.',
];

export function InquiryPage() {
  useDocumentMeta('Inquiry — Appwedo', 'Request a quote from Appwedo for web, app or API work.');

  return (
    <>
      <PageHero
        title="Get a quote"
        description="Share a little about the product you want, and we will come back with next steps."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact', to: '/contact' },
          { label: 'Get a quote' },
        ]}
      />

      <section className="section">
        <div className="wrap form-layout">
          <div>
            <h2>Tell us about your project</h2>
            <p className="form-intro">A short overview of your goals is enough to start.</p>
            <ContactForm
              idPrefix="inquiry"
              subjects={INQUIRY_SUBJECTS}
              subjectLabel="What do you need?"
              subjectPlaceholder="Select a capability"
              emailLabel="Work email"
              emailPlaceholder="you@company.com"
              messageLabel="Project details"
              messagePlaceholder="Describe the product, users, and timeline"
              messageRows={7}
              submitLabel="Submit inquiry"
            />
          </div>

          <aside className="aside-panel">
            <h2>What happens next</h2>
            <ol className="next-steps">
              {NEXT_STEPS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <h3>Prefer direct contact?</h3>
            <ContactDetails />
          </aside>
        </div>
      </section>
    </>
  );
}
