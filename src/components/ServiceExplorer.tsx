import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '../types';
import { ArrowRightIcon } from './ui/Icons';
import { Photo } from './ui/Photo';

interface ServiceExplorerProps {
  services: ServiceItem[];
}

/** Service list whose photo follows the row being pointed at or focused. */
export function ServiceExplorer({ services }: ServiceExplorerProps) {
  const [activeSlug, setActiveSlug] = useState(services[0].slug);

  return (
    <div className="explorer">
      <ul className="explorer-list">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              className={service.slug === activeSlug ? 'is-active' : undefined}
              to={`/service/${service.slug}`}
              onMouseEnter={() => setActiveSlug(service.slug)}
              onFocus={() => setActiveSlug(service.slug)}
            >
              <span>
                <strong>{service.title}</strong>
                <span>{service.short}</span>
              </span>
              <ArrowRightIcon size={20} />
            </Link>
          </li>
        ))}
      </ul>
      <div className="explorer-photo" aria-hidden="true">
        {services.map((service) => (
          <Photo
            key={service.slug}
            name={service.photo}
            sizes="(min-width: 1024px) 45vw, 1px"
            className={service.slug === activeSlug ? 'is-active' : undefined}
            decorative
          />
        ))}
      </div>
    </div>
  );
}
