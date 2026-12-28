import { site } from './site';

// Booking checks shared by the form (browser) and /api/contact (server).
// Each returns an error message, or null when the value is fine.

export function phoneError(phone: string): string | null {
  const value = phone.trim();
  const digits = value.replace(/\D/g, '');
  const indian = /^(?:0|91|0091)?[6-9]\d{9}$/.test(digits) || /^0[1-9]\d{9}$/.test(digits);
  const international = value.startsWith('+') && !digits.startsWith('91') && digits.length >= 8 && digits.length <= 15;
  return /^[+\d\s().-]+$/.test(value) && (indian || international)
    ? null
    : 'Please enter a valid phone number, for example 98765 43210.';
}

export function emailError(email: string): string | null {
  // Commas etc. are refused so one entry can never become several recipients.
  return !email || /^[^\s@,;:<>()"]+@[^\s@,;:<>()"]+\.[^\s@,;:<>()"]+$/.test(email)
    ? null
    : 'Please enter a valid email address, or leave it empty.';
}

/** Today's date in Bengaluru as YYYY-MM-DD. */
export function todayInIndia() {
  return new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function dateError(date: string): string | null {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
    return 'Please choose a valid date.';
  }
  if (date < todayInIndia()) return 'Please choose today or a later date.';
  const day = parsed.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  if (!(site.hours.days as readonly string[]).includes(day)) {
    return `We are closed on ${day}s. Please choose another day.`;
  }
  return null;
}
