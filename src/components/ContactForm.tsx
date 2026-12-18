'use client';
import { useState } from 'react';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { company } from '@/data/company';
import { services } from '@/data/site';
import { validateContact, type ContactErrors } from '@/lib/contact';
export default function ContactForm({ initialService = '' }: { initialService?: string }) {
  const [errors, setErrors] = useState<ContactErrors>({}), [status, setStatus] = useState(''), [busy, setBusy] = useState(false), [sent, setSent] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()), result = validateContact(data);
    setErrors(result.errors); setStatus('');
    if (Object.keys(result.errors).length) { document.getElementById(Object.keys(result.errors)[0])?.focus(); return; }
    setBusy(true);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(result.input), signal: AbortSignal.timeout(15000) });
      const body = await response.json();
      if (!response.ok) { setErrors(body.errors || {}); setStatus(body.message || 'Your enquiry could not be sent. Please try again.'); }
      else { setSent(true); setStatus('Thank you. Your message has been delivered, and we will reply by email.'); }
    } catch { setStatus(`Your message has not been sent: we could not reach the server. Your details are still here. Please try again, or email us at ${company.email}.`); }
    finally { setBusy(false); }
  }
  function field(id: string, label: string, type = 'text', optional = false) { const error = errors[id as keyof ContactErrors]; return <div className="form-field"><label htmlFor={id}>{label}{optional && <span> (optional)</span>}</label><input id={id} name={id} type={type} autoComplete={id === 'name' ? 'name' : id === 'company' ? 'organization' : id === 'email' ? 'email' : 'tel'} required={!optional} maxLength={id === 'email' ? 254 : id === 'phone' ? 30 : 150} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} /><p className="field-error" id={`${id}-error`}>{error}</p></div>; }
  return <form className="contact-form" onSubmit={submit} noValidate><div className="form-grid">{field('name', 'Full name')}{field('company', 'Company')}{field('email', 'Email', 'email')}{field('phone', 'Phone number', 'tel', true)}</div><div className="form-field"><label htmlFor="service">Service of interest</label><select id="service" name="service" defaultValue={services.some(s => s.slug === initialService) ? initialService : ''} required aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined}><option value="" disabled>Select a service</option>{services.map(s => <option key={s.slug} value={s.slug}>{s.title}</option>)}<option value="not-sure">Not sure yet</option></select><p className="field-error" id="service-error">{errors.service}</p></div><div className="form-field"><label htmlFor="details">Tell us about your project</label><textarea id="details" name="details" rows={5} required minLength={20} maxLength={5000} aria-invalid={!!errors.details} aria-describedby="details-help details-error" /><small id="details-help">Your idea, your goals and what you would like to build (at least 20 characters).</small><p className="field-error" id="details-error">{errors.details}</p></div><div className="honeypot" aria-hidden="true"><label htmlFor="website">Leave this field blank</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div><p className="form-policy">We use your details only to answer your enquiry. See our <a href="/privacy">Privacy Policy</a>.</p><button className="px-btn" type="submit" disabled={busy || sent}>{busy ? 'Sending' : sent ? 'Message Delivered' : 'Send Message'}{busy ? <Loader2 className="spin" size={18} /> : <ArrowUpRight size={18} />}</button><p role="status" aria-live="polite" className={`form-status ${sent ? 'success' : ''}`}>{status}</p></form>;
}
