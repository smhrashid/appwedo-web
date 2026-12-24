import { CtaBanner } from '../components/ui/CtaBanner';
import { LeadProfile } from '../components/ui/LeadProfile';
import { PageHero } from '../components/ui/PageHero';
import { TeamCard } from '../components/ui/TeamCard';
import { getLeadDirector, getOtherTeamMembers } from '../data/team';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function TeamPage() {
  useDocumentMeta(
    'Team — Appwedo',
    'Meet Appwedo’s Lead Director & CTO, management, engineering, and consulting team.'
  );

  const leadDirector = getLeadDirector();

  return (
    <>
      <PageHero
        title="Leadership and team"
        description="Guided by our Lead Director and CTO, and backed by experienced management, engineering and consulting specialists."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Company', to: '/about' },
          { label: 'Team' },
        ]}
      />

      <section className="section">
        <div className="wrap">
          <LeadProfile member={leadDirector} />
          <div className="people">
            {getOtherTeamMembers(leadDirector.slug).map((member) => (
              <TeamCard key={member.slug} member={member} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want to speak with our team?"
        description="Send us your question and we will connect you with the right specialist."
        primaryLabel="Contact us"
        primaryTo="/contact"
        secondaryLabel="Get a quote"
        secondaryTo="/inquiry"
      />
    </>
  );
}
