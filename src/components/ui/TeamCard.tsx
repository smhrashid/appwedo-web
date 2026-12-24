import { Link } from 'react-router-dom';
import type { TeamMember } from '../../types';
import { assetUrl } from '../../utils/assets';

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <Link className="person" to={`/team/${member.slug}`}>
      <div className="person-photo">
        <img src={assetUrl(member.image)} alt="" width={700} height={700} loading="lazy" />
      </div>
      <h3>{member.name}</h3>
      <p>{member.designation}</p>
    </Link>
  );
}
