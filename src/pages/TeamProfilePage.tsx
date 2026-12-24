import { Link, useParams } from 'react-router-dom';
import { CtaBanner } from '../components/ui/CtaBanner';
import { ArrowRightIcon, CheckIcon, GitHubIcon } from '../components/ui/Icons';
import { ProductGrid } from '../components/ui/ProductGrid';
import { SectionHeader } from '../components/ui/SectionHeader';
import { TeamCard } from '../components/ui/TeamCard';
import { PRODUCTS } from '../data/products';
import { findTeamMemberBySlug, getOtherTeamMembers } from '../data/team';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { assetUrl } from '../utils/assets';
import { NotFoundPage } from './NotFoundPage';

type ProfileListKey = 'education' | 'expertise' | 'experience' | 'services' | 'certificates';

const PROFILE_SECTIONS: Array<{ key: ProfileListKey; heading: string }> = [
  { key: 'expertise', heading: 'Areas of expertise' },
  { key: 'experience', heading: 'Experience' },
  { key: 'services', heading: 'Responsibilities' },
  { key: 'education', heading: 'Education' },
  { key: 'certificates', heading: 'Certifications' },
];

export function TeamProfilePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const member = findTeamMemberBySlug(slug);

  useDocumentMeta(
    member ? `${member.name} — Appwedo` : 'Profile not found',
    member ? `${member.name}, ${member.designation} at Appwedo.` : undefined
  );

  if (!member) {
    return <NotFoundPage title="Profile not found" />;
  }

  const sections = PROFILE_SECTIONS.filter(({ key }) => member[key].length > 0);
  const products = PRODUCTS.filter((product) => member.productSlugs?.includes(product.slug));

  return (
    <>
      <section className="page-hero">
        <div className="wrap profile-hero">
          <div className="profile-photo">
            <img src={assetUrl(member.image)} alt={member.name} width={700} height={700} />
          </div>
          <div className="page-hero-copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/team">Team</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{member.name}</span>
            </nav>
            <h1>{member.name}</h1>
            <p className="lede">{member.designation}</p>
            {(member.experienceYears || member.location) && (
              <p className="profile-meta">
                {[member.experienceYears, member.location].filter(Boolean).join(' · ')}
              </p>
            )}
            <div className="btn-row">
              <Link className="btn btn-primary" to="/contact">
                Contact Appwedo
                <ArrowRightIcon size={17} />
              </Link>
              {member.githubUrl && (
                <a
                  className="btn btn-outline"
                  href={member.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon size={17} />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="split">
              <h2>Profile</h2>
              <p className="prose-lead">{member.bio}</p>
            </div>
            {sections.map(({ key, heading }) => (
              <div key={key} className="split profile-row">
                <h3>{heading}</h3>
                <ul className="check-list">
                  {member[key].map((item) => (
                    <li key={item}>
                      <CheckIcon size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {products.length > 0 && (
        <section className="section section-mist">
          <div className="wrap">
            <SectionHeader title="Products architected" />
            <ProductGrid products={products} />
          </div>
        </section>
      )}

      {member.repositories && member.repositories.length > 0 && (
        <section className="section section-forest">
          <div className="wrap">
            <SectionHeader
              title="Open source and reference builds"
              action={
                member.githubUrl && (
                  <a
                    className="btn btn-outline-light"
                    href={member.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubIcon size={17} />
                    All repositories
                  </a>
                )
              }
            />
            <div className="repos">
              {member.repositories.map((repo) => (
                <a key={repo.name} href={repo.url} target="_blank" rel="noopener noreferrer">
                  <h3>{repo.label}</h3>
                  <p>{repo.summary}</p>
                  <small>{repo.language}</small>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHeader title="More of the team" />
          <div className="people">
            {getOtherTeamMembers(member.slug).map((other) => (
              <TeamCard key={other.slug} member={other} />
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
