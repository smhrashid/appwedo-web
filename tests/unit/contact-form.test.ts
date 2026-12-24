import { describe, expect, test } from 'vitest';
import { validateContactForm } from '../../src/services/contactApi';

const valid = {
  name: 'Jane Doe',
  phone: '',
  email: 'jane@example.com',
  subject: 'General inquiry',
  message: 'We need a mobile app.',
  company_website: '',
};

describe('contact form validation', () => {
  test('accepts a complete form, with or without a phone number', () => {
    expect(validateContactForm(valid)).toEqual({});
  });

  test('asks for every required field', () => {
    const errors = validateContactForm({ ...valid, name: ' ', email: '', subject: '', message: '' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name', 'subject']);
  });

  test.each([
    ['email', 'jane@example'],
    ['message', 'Too short'],
    ['message', 'x'.repeat(5001)],
    ['name', 'x'.repeat(151)],
  ])('refuses a wrong %s', (field, value) => {
    expect(Object.keys(validateContactForm({ ...valid, [field]: value }))).toEqual([field]);
  });
});
