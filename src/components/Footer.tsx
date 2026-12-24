import { Link } from 'react-router-dom';
import { COMPANY } from '../data/company';
import { FOOTER_COLUMNS } from '../data/navigation';
import { assetUrl } from '../utils/assets';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Link className="brand" to="/" aria-label="Appwedo home">
              <img src={assetUrl('asset/img/appwedo-logo.png')} alt="" width={170} height={165} />
              <span>appwedo</span>
            </Link>
            <p className="foot-tagline">{COMPANY.tagline}</p>
            <p>
              Web applications, mobile apps, APIs, digital health and insurance platforms for clients
              in Bangladesh, Canada and beyond.
            </p>
            <p className="foot-contact">
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phone}</a>
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="foot-offices">
          {COMPANY.offices.map((office) => (
            <address key={office.label}>
              <strong>{office.city}</strong>
              {office.address}
            </address>
          ))}
          <p>
            <strong>Hours</strong>
            {COMPANY.hours}
          </p>
        </div>

        <p className="foot-legal">
          &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
