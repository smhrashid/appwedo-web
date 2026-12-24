import type { ContactApiResponse, ContactFormErrors, ContactFormValues } from '../types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function apiUrl(path: string): string {
  const base = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim() ?? '';
  if (!base) {
    return path;
  }
  return `${base.replace(/\/+$/, '')}${path}`;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name === '') {
    errors.name = ['Name is required.'];
  } else if (name.length > 150) {
    errors.name = ['Name must not exceed 150 characters.'];
  }

  if (email === '') {
    errors.email = ['Email is required.'];
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = ['Please enter a valid email address.'];
  } else if (email.length > 190) {
    errors.email = ['Email must not exceed 190 characters.'];
  }

  if (subject === '') {
    errors.subject = ['Subject is required.'];
  } else if (subject.length > 190) {
    errors.subject = ['Subject must not exceed 190 characters.'];
  }

  if (message === '') {
    errors.message = ['Message is required.'];
  } else if (message.length < 10) {
    errors.message = ['Message must be at least 10 characters.'];
  } else if (message.length > 5000) {
    errors.message = ['Message must not exceed 5000 characters.'];
  }

  return errors;
}

export async function fetchCsrfToken(): Promise<string | null> {
  try {
    const response = await fetch(apiUrl('/api/csrf'), {
      method: 'GET',
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return null;
    }

    const data: unknown = await response.json();
    if (
      typeof data === 'object' &&
      data !== null &&
      'csrf_token' in data &&
      typeof data.csrf_token === 'string'
    ) {
      return data.csrf_token;
    }

    return null;
  } catch {
    return null;
  }
}

async function sendContactRequest(
  values: ContactFormValues,
  csrfToken: string | null
): Promise<{ status: number; data: ContactApiResponse | null }> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  if (csrfToken) {
    headers['X-CSRF-Token'] = csrfToken;
  }

  const response = await fetch(apiUrl('/api/contact'), {
    method: 'POST',
    credentials: 'same-origin',
    headers,
    body: JSON.stringify({
      ...values,
      _csrf_token: csrfToken ?? '',
    }),
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return { status: response.status, data: null };
  }

  try {
    const data = (await response.json()) as ContactApiResponse;
    return { status: response.status, data };
  } catch {
    return { status: response.status, data: null };
  }
}

export async function submitContactForm(
  values: ContactFormValues,
  csrfToken: string | null
): Promise<ContactApiResponse> {
  try {
    const firstAttempt = await sendContactRequest(values, csrfToken);

    // An expired token comes back with a fresh one: 403 from our API, 419 from some frameworks.
    if ([403, 419].includes(firstAttempt.status) && firstAttempt.data?.csrf_token) {
      const retryAttempt = await sendContactRequest(values, firstAttempt.data.csrf_token);
      if (retryAttempt.data) {
        return retryAttempt.data;
      }
    }

    if (firstAttempt.data) {
      return firstAttempt.data;
    }

    return {
      ok: false,
      message: 'Unable to reach the contact service right now. Please try again later or email info@appwedo.com.',
    };
  } catch {
    return {
      ok: false,
      message: 'Network error while sending your message. Please check your connection and try again.',
    };
  }
}
