import { Link } from 'react-router-dom';
import type { ServiceItem } from '../../types';
import { CheckIcon } from './Icons';
import { Photo } from './Photo';

interface ServiceCardProps {
  service: ServiceItem;
  showFeatures?: boolean;
}

export function ServiceCard({ service, showFeatures = false }: ServiceCardProps) {
  return (
    <Link className="tile" to={`/service/${service.slug}`}>
      <div className="tile-photo">
        <Photo name={service.photo} decorative />
      </div>
      <div className="tile-body">
        <h3>{service.title}</h3>
        <p>{service.short}</p>
        {showFeatures && (
          <ul className="check-list">
            {service.features.slice(0, 3).map((feature) => (
              <li key={feature}>
                <CheckIcon size={17} />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
