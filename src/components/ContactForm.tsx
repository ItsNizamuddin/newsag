'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import Icon from './Icon';
import { serviceOptions } from '@/lib/services';
import { dateError, emailError, phoneError, todayInIndia } from '@/lib/booking';
import { site, whatsappLink } from '@/lib/site';

const timeSlots = [
  'Morning (09:00 AM - 12:00 PM)',
  'Afternoon (12:00 PM - 03:00 PM)',
  'Late Afternoon (03:00 PM - 06:00 PM)',
  'Evening (06:00 PM - 08:00 PM)',
  'Anytime / Flexible',
];

const field =
  'w-full rounded-xl border border-sand bg-ivory/60 px-4 py-3.5 text-[0.95rem] text-forest transition placeholder:text-muted/60 focus:border-copper focus:bg-paper focus:ring-2 focus:ring-copper/20 focus:outline-none';
const label = 'mb-2 block text-xs font-bold tracking-wider text-forest/80 uppercase';

export default function ContactForm({
  defaultService = '',
  title = 'Book a doorstep visit',
}: {
  defaultService?: string;
  title?: string;
}) {
  const empty = {
    name: '',
    email: '',
    phone: '',
    service: defaultService,
    preferred_date: '',
    preferred_time: '',
    address: '',
    message: '',
    website_honeypot: '',
  };
  const [formData, setFormData] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<{ name: string; phone: string; service: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  // True when sending failed (not a typing mistake): offer WhatsApp with the details filled in.
  const [sendFailed, setSendFailed] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSendFailed(false);

    if (!formData.name || !formData.phone || !formData.service) {
      setError('Please fill in all required fields marked with *.');
      return;
    }
    const invalid = phoneError(formData.phone) ?? emailError(formData.email.trim()) ?? dateError(formData.preferred_date);
    if (invalid) {
      setError(invalid);
      return;
    }

    setLoading(true);
    const summary = { name: formData.name, phone: formData.phone, service: formData.service };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(summary);
        setFormData(empty);
      } else {
        setSendFailed(res.status !== 400);
        setError(data.message || `Could not send your request. Please call us on ${site.phone.display}.`);
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setSendFailed(true);
      setError(`We could not confirm your request was sent. Check your internet and try again, or send it on WhatsApp. You can also call ${site.phone.display}.`);
    } finally {
      setLoading(false);
    }
  };

  const whatsappDetails = [
    'Hello, I would like to book a tailoring appointment.',
    `Name: ${formData.name}`,
    `Phone: ${formData.phone}`,
    `Service: ${formData.service}`,
    formData.preferred_date && `Date: ${formData.preferred_date}`,
    formData.preferred_time && `Time: ${formData.preferred_time}`,
    formData.address && `Address: ${formData.address}`,
    formData.message && `Notes: ${formData.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  if (submitted) {
    return (
      <div className="rounded-3xl border border-sand bg-paper p-8 text-center shadow-xl shadow-forest/5 sm:p-12" role="status">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
          <Icon name="check" className="size-8" />
        </div>
        <h2 className="mt-6 font-display text-3xl font-semibold text-forest">Thank you, {submitted.name}!</h2>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
          Your request for <strong className="text-forest">{submitted.service}</strong> has been received. We will call you on{' '}
          <strong className="text-forest">{submitted.phone}</strong> shortly to confirm the appointment.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink(`Hello, I just booked a ${submitted.service} appointment on your website. My name is ${submitted.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-6 py-3 text-sm font-semibold text-white"
          >
            <Icon name="whatsapp" /> Message us on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="rounded-full border border-forest/15 px-6 py-3 text-sm font-semibold text-forest hover:border-copper"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-sand bg-paper p-6 shadow-xl shadow-forest/5 sm:p-10">
      <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">{title}</h2>
      <p className="mt-2 text-sm text-muted">
        Takes under a minute. We&apos;ll call to confirm. Urgent?{' '}
        <a href={`tel:${site.phone.tel}`} className="font-semibold text-copper-deep underline underline-offset-4">
          Call {site.phone.display}
        </a>
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {/* Honeypot: hidden from people, filled by bots */}
        <input
          type="text"
          name="website_honeypot"
          value={formData.website_honeypot}
          onChange={handleChange}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-name" className={label}>Full name *</label>
            <input id="cf-name" type="text" name="name" required autoComplete="name" maxLength={100} value={formData.name} onChange={handleChange} placeholder="Your name" className={field} />
          </div>
          <div>
            <label htmlFor="cf-phone" className={label}>Phone *</label>
            <input id="cf-phone" type="tel" name="phone" required autoComplete="tel" inputMode="tel" maxLength={20} value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" className={field} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-email" className={label}>Email (optional)</label>
            <input id="cf-email" type="email" name="email" autoComplete="email" maxLength={150} value={formData.email} onChange={handleChange} placeholder="you@example.com" className={field} />
          </div>
          <div>
            <label htmlFor="cf-service" className={label}>Service *</label>
            <select id="cf-service" name="service" required value={formData.service} onChange={handleChange} className={field}>
              <option value="">Select a service…</option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-date" className={label}>Preferred date</label>
            <input
              id="cf-date"
              type="date"
              name="preferred_date"
              min={todayInIndia()}
              value={formData.preferred_date}
              onChange={handleChange}
              onClick={(e) => {
                try {
                  e.currentTarget.showPicker?.();
                } catch {
                  // showPicker not supported
                }
              }}
              className={`${field} cursor-pointer`}
            />
            <p className="mt-1.5 text-xs text-muted">Open {site.hours.label}</p>
          </div>
          <div>
            <label htmlFor="cf-time" className={label}>Preferred time</label>
            <select id="cf-time" name="preferred_time" value={formData.preferred_time} onChange={handleChange} className={`${field} cursor-pointer`}>
              <option value="">Select a time slot…</option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="cf-address" className={label}>Address for doorstep visit</label>
          <textarea id="cf-address" name="address" rows={2} autoComplete="street-address" maxLength={500} value={formData.address} onChange={handleChange} placeholder="Flat / house, street, area — e.g. Sector 2, HSR Layout" className={field} />
        </div>

        <div>
          <label htmlFor="cf-message" className={label}>Anything else?</label>
          <textarea id="cf-message" name="message" rows={3} maxLength={2000} value={formData.message} onChange={handleChange} placeholder="Alterations needed, event date, bulk quantity, fabric details…" className={field} />
        </div>

        {/* Next to the button, so it is visible on phones after tapping submit */}
        {error && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
            {sendFailed && (
              <a
                href={whatsappLink(whatsappDetails)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex w-fit items-center gap-2 rounded-full bg-[#1f9d55] px-5 py-2.5 font-semibold text-white"
              >
                <Icon name="whatsapp" /> Send on WhatsApp
              </a>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-forest py-4 text-sm font-semibold text-ivory shadow-lg shadow-forest/15 transition hover:bg-forest-soft disabled:opacity-60"
        >
          {loading ? (
            <>
              <svg className="size-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.4 0 0 5.4 0 12h4Z" />
              </svg>
              Sending…
            </>
          ) : (
            <>
              <Icon name="calendar" className="size-5 text-copper-bright" /> Request appointment
            </>
          )}
        </button>
        <p className="text-center text-xs text-muted">We use your details only to arrange your appointment.</p>
      </form>
    </div>
  );
}
