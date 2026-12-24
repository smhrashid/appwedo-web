import { Link } from 'react-router-dom';
import type { PhotoKey } from '../../data/photos';
import { ArrowRightIcon } from './Icons';
import { Photo } from './Photo';

interface CtaBannerProps {
  title: string;
  description: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  photo?: PhotoKey;
}

export function CtaBanner({
  title,
  description,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
  photo = 'open-office',
}: CtaBannerProps) {
  return (
    <section className="cta">
      <div className="wrap cta-grid">
        <div className="cta-copy">
          <h2>{title}</h2>
          <p>{description}</p>
          <div className="btn-row">
            <Link className="btn btn-ink" to={primaryTo}>
              {primaryLabel}
              <ArrowRightIcon size={17} />
            </Link>
            {secondaryLabel && secondaryTo && (
              <Link className="btn btn-outline-ink" to={secondaryTo}>
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
        <div className="cta-photo">
          <Photo name={photo} sizes="(min-width: 900px) 45vw, 100vw" decorative />
        </div>
      </div>
    </section>
  );
}
