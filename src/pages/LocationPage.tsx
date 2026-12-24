import { CtaBanner } from '../components/ui/CtaBanner';
import { ContactDetails } from '../components/ui/ContactDetails';
import { OfficeCards } from '../components/ui/OfficeCards';
import { PageHero } from '../components/ui/PageHero';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function LocationPage() {
  useDocumentMeta(
    'Office Location — Appwedo',
    'Appwedo offices in Victoria, Canada and Dhaka, Bangladesh.'
  );

  return (
    <>
      <PageHero
        title="Our offices"
        description="Visit during office hours. Booking a time first helps us give you undivided attention."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/about' },
          { label: 'Offices' },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <OfficeCards />
          <div className="office-contact">
            <h2>Reach either office</h2>
            <ContactDetails />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Plan a meeting with us"
        description="Drop us a note ahead of your visit and tell us what you would like to cover."
        primaryLabel="Contact us"
        primaryTo="/contact"
        secondaryLabel="Get a quote"
        secondaryTo="/inquiry"
        photo="table-meeting"
      />
    </>
  );
}
