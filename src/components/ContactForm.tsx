import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import {
  fetchCsrfToken,
  submitContactForm,
  validateContactForm,
} from '../services/contactApi';
import type { ContactFormErrors, ContactFormField, ContactFormValues } from '../types';
import { ArrowRightIcon, CheckIcon } from './ui/Icons';

interface ContactFormProps {
  subjects: string[];
  subjectLabel?: string;
  subjectPlaceholder: string;
  emailLabel?: string;
  emailPlaceholder: string;
  messageLabel?: string;
  messagePlaceholder: string;
  messageRows: number;
  submitLabel: string;
  idPrefix: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
  company_website: '',
};

export function ContactForm({
  subjects,
  subjectLabel = 'Subject',
  subjectPlaceholder,
  emailLabel = 'Email address',
  emailPlaceholder,
  messageLabel = 'Message',
  messagePlaceholder,
  messageRows,
  submitLabel,
  idPrefix,
}: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [csrfToken, setCsrfToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void fetchCsrfToken().then((token) => {
      if (active && token) {
        setCsrfToken(token);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (name !== 'company_website' && errors[name as ContactFormField]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    if (values.company_website.trim() === '') {
      const clientErrors = validateContactForm(values);
      if (Object.keys(clientErrors).length > 0) {
        setErrors(clientErrors);
        return;
      }
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await submitContactForm(values, csrfToken);

      if (response.csrf_token) {
        setCsrfToken(response.csrf_token);
      }

      if (response.ok) {
        setSuccessMessage(response.message);
        setValues(INITIAL_VALUES);
      } else {
        if (response.errors) {
          setErrors(response.errors);
        }
        setErrorMessage(response.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const nameId = `${idPrefix}_name`;
  const phoneId = `${idPrefix}_phone`;
  const emailId = `${idPrefix}_email`;
  const subjectId = `${idPrefix}_subject`;
  const messageId = `${idPrefix}_message`;
  const honeypotId = `${idPrefix}_company_website`;

  return (
    <>
      {successMessage && (
        <div className="alert alert-ok" role="status">
          <CheckIcon size={18} />
          <span>{successMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="alert alert-bad" role="alert">
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-trap" aria-hidden="true">
          <label htmlFor={honeypotId}>Leave this field empty</label>
          <input
            type="text"
            id={honeypotId}
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
            value={values.company_website}
            onChange={handleChange}
          />
        </div>

        <div className="form-grid form-2">
          <div className="field-group">
            <label className="field-label" htmlFor={nameId}>
              Full name <span className="field-req">*</span>
            </label>
            <input
              id={nameId}
              className={`field${errors.name ? ' is-invalid' : ''}`}
              type="text"
              name="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${nameId}_error` : undefined}
              autoComplete="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Jane Doe"
            />
            {errors.name && (
              <div className="err" id={`${nameId}_error`}>
                {errors.name[0]}
              </div>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor={phoneId}>
              Phone number
            </label>
            <input
              id={phoneId}
              className={`field${errors.phone ? ' is-invalid' : ''}`}
              type="tel"
              name="phone"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${phoneId}_error` : undefined}
              autoComplete="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder="+1 (250) 555-0199"
            />
            {errors.phone && (
              <div className="err" id={`${phoneId}_error`}>
                {errors.phone[0]}
              </div>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor={emailId}>
              {emailLabel} <span className="field-req">*</span>
            </label>
            <input
              id={emailId}
              className={`field${errors.email ? ' is-invalid' : ''}`}
              type="email"
              name="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}_error` : undefined}
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              placeholder={emailPlaceholder}
            />
            {errors.email && (
              <div className="err" id={`${emailId}_error`}>
                {errors.email[0]}
              </div>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor={subjectId}>
              {subjectLabel} <span className="field-req">*</span>
            </label>
            <select
              id={subjectId}
              className={`select${errors.subject ? ' is-invalid' : ''}`}
              name="subject"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? `${subjectId}_error` : undefined}
              value={values.subject}
              onChange={handleChange}
            >
              <option value="">{subjectPlaceholder}</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            {errors.subject && (
              <div className="err" id={`${subjectId}_error`}>
                {errors.subject[0]}
              </div>
            )}
          </div>

          <div className="field-group form-full">
            <label className="field-label" htmlFor={messageId}>
              {messageLabel} <span className="field-req">*</span>
            </label>
            <textarea
              id={messageId}
              className={`area${errors.message ? ' is-invalid' : ''}`}
              name="message"
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${messageId}_error` : undefined}
              rows={messageRows}
              value={values.message}
              onChange={handleChange}
              placeholder={messagePlaceholder}
            />
            {errors.message && (
              <div className="err" id={`${messageId}_error`}>
                {errors.message[0]}
              </div>
            )}
          </div>

          <div className="form-full">
            <button
              className="btn btn-primary btn-full"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending…' : submitLabel}
              {!isSubmitting && <ArrowRightIcon size={16} />}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
