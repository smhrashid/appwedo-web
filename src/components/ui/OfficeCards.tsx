import { COMPANY } from '../../data/company';
import { mapUrl } from '../../utils/links';
import { ExternalLinkIcon } from './Icons';
import { Photo } from './Photo';

export function OfficeCards() {
  return (
    <div className="offices">
      {COMPANY.offices.map((office) => (
        <article key={office.label} className="office">
          <div className="office-photo">
            <Photo name={office.photo} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <h3>
            {office.city}, {office.label}
          </h3>
          <p>{office.address}</p>
          <a className="text-link" href={mapUrl(office.address)} target="_blank" rel="noopener noreferrer">
            Open in Google Maps
            <ExternalLinkIcon size={15} />
          </a>
        </article>
      ))}
    </div>
  );
}
