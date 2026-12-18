import { NextRequest, NextResponse } from 'next/server';
import { company } from '@/data/company';
import { validateContact } from '@/lib/contact';
export const runtime = 'nodejs';
const attempts = new Map<string, { count: number; reset: number }>();
export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  const expectedOrigin = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin : request.nextUrl.origin;
  if (origin && origin !== expectedOrigin) return NextResponse.json({ message: 'This origin is not allowed.' }, { status: 403 });
  if (!request.headers.get('content-type')?.includes('application/json')) return NextResponse.json({ message: 'Send a JSON enquiry.' }, { status: 415 });
  if (Number(request.headers.get('content-length')) > 20000) return NextResponse.json({ message: 'The enquiry is too large.' }, { status: 413 });
  let data: unknown;
  try { const raw = await request.text(); if (raw.length > 20000) return NextResponse.json({ message: 'The enquiry is too large.' }, { status: 413 }); data = JSON.parse(raw); } catch { return NextResponse.json({ message: 'The enquiry could not be read.' }, { status: 400 }); }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return NextResponse.json({ message: 'Enter your project details.' }, { status: 400 });
  const { input, errors } = validateContact(data as Record<string, unknown>);
  if (Object.keys(errors).length) return NextResponse.json({ message: 'Check the highlighted fields.', errors }, { status: 400 });
  const now = Date.now();
  for (const [key, value] of attempts) if (value.reset < now) attempts.delete(key);
  const identifier = input.email.toLowerCase();
  const attempt = attempts.get(identifier) || { count: 0, reset: now + 600000 };
  if (attempt.count >= 3) return NextResponse.json({ message: 'Please wait a few minutes before sending another enquiry.' }, { status: 429, headers: { 'Retry-After': '600' } });
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ message: `Your message has not been sent: the form is unavailable right now. Please email us at ${company.email}.` }, { status: 503 });
  if (!webhook.startsWith('https://')) return NextResponse.json({ message: `Your message has not been sent: the form is unavailable right now. Please email us at ${company.email}.` }, { status: 503 });
  attempts.set(identifier, { ...attempt, count: attempt.count + 1 });
  try {
    const response = await fetch(webhook, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(process.env.CONTACT_WEBHOOK_TOKEN ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` } : {}) }, body: JSON.stringify({ ...input, website: undefined, source: 'DevBay website', submittedAt: new Date().toISOString() }), signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('Delivery rejected');
    return NextResponse.json({ message: 'Your enquiry has been delivered.' });
  } catch { return NextResponse.json({ message: `We could not confirm that your message arrived. Please try again, or email us at ${company.email}.` }, { status: 502 }); }
}
