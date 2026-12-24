import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { PhotoKey } from '../../data/photos';
import { Photo } from './Photo';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  actions?: ReactNode;
  /** Short status line shown above the title. */
  status?: ReactNode;
  photo?: PhotoKey;
}

export function PageHero({ title, description, breadcrumbs, actions, status, photo }: PageHeroProps) {
  return (
    <section className={`page-hero${photo ? ' has-photo' : ''}`}>
      <div className="wrap page-hero-grid">
        <div className="page-hero-copy">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, index) => (
              <Fragment key={`${crumb.label}-${index}`}>
                {index > 0 && <span aria-hidden="true">/</span>}
                {crumb.to ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </Fragment>
            ))}
          </nav>
          {status}
          <h1>{title}</h1>
          <p className="lede">{description}</p>
          {actions && <div className="btn-row">{actions}</div>}
        </div>

        {photo && (
          <div className="page-hero-photo">
            <Photo name={photo} sizes="(min-width: 900px) 46vw, 100vw" priority />
          </div>
        )}
      </div>
    </section>
  );
}
