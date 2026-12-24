import { COMPANY } from '../../data/company';
import { ClockIcon, MailIcon, PhoneIcon } from './Icons';

export function ContactDetails() {
  return (
    <ul className="contact-list">
      <li>
        <PhoneIcon size={19} />
        <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phone}</a>
      </li>
      <li>
        <MailIcon size={19} />
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </li>
      <li>
        <ClockIcon size={19} />
        <span>{COMPANY.hours}</span>
      </li>
    </ul>
  );
}
