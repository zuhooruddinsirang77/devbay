import { services } from '@/data/site';
export type ContactInput = { name: string; company: string; email: string; phone: string; service: string; details: string; website: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;
export function validateContact(data: Record<string, unknown>): { input: ContactInput; errors: ContactErrors } {
  const string = (key: string) => typeof data[key] === 'string' ? data[key].trim() : '';
  const input: ContactInput = { name: string('name'), company: string('company'), email: string('email'), phone: string('phone'), service: string('service'), details: string('details'), website: string('website') };
  const errors: ContactErrors = {};
  if (input.name.length < 2 || input.name.length > 100) errors.name = 'Enter your full name (2–100 characters).';
  if (!input.company || input.company.length > 150) errors.company = 'Enter your company name (up to 150 characters).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email) || input.email.length > 254) errors.email = 'Enter a valid email address.';
  if (input.phone && (!/^[+\d\s().-]{6,30}$/.test(input.phone))) errors.phone = 'Enter a valid phone number or leave this field empty.';
  if (!services.some(s => s.slug === input.service) && input.service !== 'not-sure') errors.service = 'Select a service of interest.';
  if (input.details.length < 20 || input.details.length > 5000) errors.details = 'Describe your project in 20–5,000 characters.';
  if (input.website) errors.website = 'Unable to accept this submission.';
  return { input, errors };
}
