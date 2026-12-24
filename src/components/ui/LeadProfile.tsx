import { Link } from 'react-router-dom';
import type { TeamMember } from '../../types';
import { assetUrl } from '../../utils/assets';
import { ArrowRightIcon, GitHubIcon } from './Icons';

const CREDENTIALS = [
  '20+ years in IT',
  'Master’s in Actuarial Science',
  'MSc in Networking (UK)',
  'Bank and MFS payment APIs',
];

interface LeadProfileProps {
  member: TeamMember;
}

export function LeadProfile({ member }: LeadProfileProps) {
  return (
    <article className="lead">
      <div className="lead-photo">
        <img src={assetUrl(member.image)} alt={member.name} width={711} height={711} loading="lazy" />
      </div>
      <div>
        <h3>{member.name}</h3>
        <p className="lead-role">{member.designation}</p>
        <p>{member.tagline ?? member.bio}</p>
        <ul className="chips">
          {CREDENTIALS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="btn-row">
          <Link className="btn btn-primary" to={`/team/${member.slug}`}>
            Full profile
            <ArrowRightIcon size={16} />
          </Link>
          {member.githubUrl && (
            <a className="btn btn-outline" href={member.githubUrl} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={17} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
