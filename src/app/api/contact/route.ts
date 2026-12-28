import { NextResponse, after } from 'next/server';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';
import { site } from '@/lib/site';
import { dateError, emailError, phoneError } from '@/lib/booking';
import { allow } from '@/lib/rate-limit';

// Escape user input before placing it in email HTML.
const escapeHtml = (str: string) =>
  str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const clean = (value: unknown, max: number) => String(value ?? '').trim().slice(0, max);

type Lead = {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  address: string;
  message: string;
};

// Each save/send step returns true only when it really worked.
function appendLeadToCsv(lead: Lead): boolean {
  try {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const csvPath = path.join(dataDir, 'leads.csv');
    const fileExists = fs.existsSync(csvPath);

    const escapeCsv = (str: string) => `"${String(str || '').replace(/"/g, '""')}"`;
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

    const row = [
      escapeCsv(timestamp),
      escapeCsv(lead.name),
      escapeCsv(lead.email),
      escapeCsv(lead.phone),
      escapeCsv(lead.service),
      escapeCsv(lead.preferred_date),
      escapeCsv(lead.preferred_time),
      escapeCsv(lead.address),
      escapeCsv(lead.message),
    ].join(',') + '\n';

    if (!fileExists) {
      const headers = [
        'Timestamp',
        'Full Name',
        'Email Address',
        'Phone Number',
        'Service Required',
        'Preferred Date',
        'Preferred Time Slot',
        'Doorstep Address',
        'Notes',
      ].map(escapeCsv).join(',') + '\n';

      // UTF-8 BOM (\uFEFF) forces Microsoft Excel to open CSV with UTF-8 encoding
      fs.writeFileSync(csvPath, '\uFEFF' + headers + row, 'utf-8');
    } else {
      fs.appendFileSync(csvPath, row, 'utf-8');
    }

    return true;
  } catch (err) {
    console.error('❌ Failed to save lead to CSV:', err);
    return false;
  }
}

async function sendLeadToGoogleSheet(lead: Lead): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('Google Sheet: GOOGLE_SHEETS_WEBHOOK_URL is not set, skipping.');
    return false;
  }

  try {
    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const payload: Record<string, string> = {
      timestamp,
      name: lead.name || '',
      email: lead.email || '',
      phone: lead.phone || '',
      service: lead.service || '',
      preferred_date: lead.preferred_date || '',
      preferred_time: lead.preferred_time || '',
      preferred_time_slot: lead.preferred_time || '',
      time_slot: lead.preferred_time || '',
      address: lead.address || '',
      message: lead.message || '',
    };

    const queryParams = new URLSearchParams(payload).toString();
    const targetUrl = webhookUrl.includes('?') ? `${webhookUrl}&${queryParams}` : `${webhookUrl}?${queryParams}`;

    const res = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: AbortSignal.timeout(10_000),
    });

    // Apps Script shows its login and error pages as HTML, often with status 200.
    const isHtml = (res.headers.get('content-type') ?? '').includes('text/html');
    if (!res.ok || isHtml) {
      console.error(`❌ Google Sheet did not confirm the lead (status ${res.status}${isHtml ? ', HTML page' : ''}).`);
      return false;
    }
    return true;
  } catch (err) {
    console.error('❌ Error sending lead to Google Sheet:', err);
    return false;
  }
}

function createMailer() {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass, SMTP_PORT: port, SMTP_SECURE: secure } = process.env;
  if (!host || !user || !pass) {
    console.warn('Email: SMTP settings are missing, skipping.');
    return null;
  }
  return nodemailer.createTransport({
    host,
    port: parseInt(port || '587', 10),
    secure: secure === 'true' || port === '465',
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

async function sendMail(options: nodemailer.SendMailOptions): Promise<boolean> {
  try {
    const mailer = createMailer();
    if (!mailer) return false;
    await mailer.sendMail(options);
    return true;
  } catch (err) {
    console.error('❌ Error sending email:', err instanceof Error ? err.message : err);
    return false;
  }
}

function buildEmails(lead: Lead) {
  const smtpUser = process.env.SMTP_USER;

  // Hardcoded admin recipient emails directly in code:
  const adminRecipients = Array.from(
    new Set(
      [
        'princenifaz123@gmail.com',
        'nniwazuddin@gmail.com',
        // 'nizudin120@gmail.com',
        'newsagtailor@gmail.com',
        smtpUser,
      ]
        .filter(Boolean)
        .map((e) => String(e).trim().toLowerCase())
    )
  );

  const h = {
    name: escapeHtml(lead.name),
    email: escapeHtml(lead.email),
    phone: escapeHtml(lead.phone),
    service: escapeHtml(lead.service),
    preferred_date: escapeHtml(lead.preferred_date),
    preferred_time: escapeHtml(lead.preferred_time),
    address: escapeHtml(lead.address),
    message: escapeHtml(lead.message),
  };

  // 1. Admin Notification Email (Sent to shop admins)
  const adminMailOptions = {
    from: `"New Sag Door Step Tailor" <noreply@newsagdoortailors.com>`,
    sender: 'noreply@newsagdoortailors.com',
    to: adminRecipients,
    replyTo: lead.email || undefined,
    subject: `New Tailoring Request: ${lead.name} - ${lead.service}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
        <div style="background-color: #0f172a; padding: 20px; text-align: center;">
          <h1 style="color: #d4af37; margin: 0; font-size: 24px;">New Sag Door Step Tailor</h1>
          <p style="color: #94a3b8; margin: 5px 0 0; font-size: 14px;">New Booking Request</p>
        </div>
        <div style="padding: 30px; color: #1e293b;">
          <h2 style="color: #0f172a; margin-top: 0; font-size: 18px; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px;">Booking Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Client Name:</td><td style="padding: 8px 0; font-weight: bold;">${h.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Email Address:</td><td style="padding: 8px 0;">${h.email || 'Not given'}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Phone Number:</td><td style="padding: 8px 0; font-weight: bold;">${h.phone}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Requested Service:</td><td style="padding: 8px 0; color: #d4af37; font-weight: bold;">${h.service}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Preferred Date:</td><td style="padding: 8px 0;">${h.preferred_date || 'Flexible / ASAP'}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Preferred Time Slot:</td><td style="padding: 8px 0; color: #d4af37; font-weight: bold;">${h.preferred_time || 'Anytime / Flexible'}</td></tr>
            <tr><td style="padding: 8px 0; color: #64748b;">Doorstep Address:</td><td style="padding: 8px 0;">${h.address || 'To be confirmed via call'}</td></tr>
          </table>
          ${h.message ? `
            <h3 style="color: #0f172a; margin-top: 20px; font-size: 15px;">Style Notes:</h3>
            <p style="background-color: #f8fafc; padding: 12px; border-left: 3px solid #d4af37; margin: 0; font-style: italic; color: #334155;">${h.message}</p>
          ` : ''}
        </div>
      </div>
    `,
  };

  // 2. Customer Thank You & Confirmation Email (Sent ONLY to the customer)
  const customerMailOptions = {
    from: `"New Sag Door Step Tailor (No-Reply)" <noreply@newsagdoortailors.com>`,
    sender: 'noreply@newsagdoortailors.com',
    replyTo: 'noreply@newsagdoortailors.com',
    to: lead.email,
    subject: `Thank you for booking with ${site.name}, ${lead.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
        <div style="background-color: #0f172a; padding: 25px; text-align: center;">
          <h1 style="color: #d4af37; margin: 0; font-size: 22px; font-family: Georgia, serif;">NEW SAG DOOR STEP TAILOR</h1>
          <p style="color: #94a3b8; margin: 6px 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Tailoring & Home Visit Services • Bengaluru</p>
        </div>
        
        <div style="padding: 30px; color: #1e293b; line-height: 1.6;">
          <h2 style="color: #0f172a; margin-top: 0; font-size: 20px; font-family: Georgia, serif;">Thank You, ${h.name}!</h2>
          <p style="color: #475569; font-size: 15px;">
            We have received your doorstep tailoring booking request for <strong>${h.service}</strong>. Our master tailor will review your request and call you at <strong style="color: #0f172a;">${h.phone}</strong> shortly to confirm your appointment time and fitting preferences.
          </p>

          <div style="background-color: #faf9f6; border: 1px solid #e2e8f0; border-radius: 6px; padding: 20px; margin: 20px 0;">
            <h3 style="color: #b8860b; margin-top: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Your Booking Summary</h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #64748b; width: 140px;">Service Requested:</td><td style="padding: 6px 0; font-weight: bold; color: #0f172a;">${h.service}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Preferred Date:</td><td style="padding: 6px 0; color: #0f172a;">${h.preferred_date || 'Flexible / ASAP'}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Preferred Time Slot:</td><td style="padding: 6px 0; color: #0f172a;">${h.preferred_time || 'Anytime / Flexible'}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Contact Phone:</td><td style="padding: 6px 0; color: #0f172a;">${h.phone}</td></tr>
              <tr><td style="padding: 6px 0; color: #64748b;">Location / Address:</td><td style="padding: 6px 0; color: #0f172a;">${h.address || 'Bengaluru Doorstep'}</td></tr>
            </table>
          </div>

          <p style="color: #475569; font-size: 14px;">
            If you have any urgent requests, custom fabric questions, or wish to reschedule, feel free to call our studio directly at <a href="tel:${site.phone.tel}" style="color: #b8860b; font-weight: bold; text-decoration: none;">${site.phone.display}</a>.
          </p>

          <div style="border-top: 1px solid #f1f5f9; margin-top: 25px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center;">
            <p style="margin: 0; font-weight: bold; color: #64748b;">NEW SAG DOOR STEP TAILOR</p>
            <p style="margin: 4px 0 0;">${site.fullAddress}</p>
            <p style="margin: 4px 0 0;">Phone: ${site.phone.display} / ${site.phoneAlt.display} • Email: ${site.email}</p>
          </div>
        </div>
      </div>
    `,
  };

  return { adminMailOptions, customerMailOptions };
}

const MINUTE = 60_000;

const fail = (message: string, status: number) => NextResponse.json({ success: false, message }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail('Could not read your request. Please try again.', 400);

  // Bots fill the hidden honeypot field: pretend success, store nothing.
  if (body.website_honeypot) {
    return NextResponse.json({ success: true, message: 'Thank you! Your request has been received.' });
  }

  const lead: Lead = {
    name: clean(body.name, 100),
    email: clean(body.email, 150).toLowerCase(),
    phone: clean(body.phone, 20),
    service: clean(body.service, 100),
    preferred_date: clean(body.preferred_date, 20),
    preferred_time: clean(body.preferred_time, 60),
    address: clean(body.address, 500),
    message: clean(body.message, 2000),
  };

  if (!lead.name || !lead.phone || !lead.service) {
    return fail('Please provide your name, phone number and the service you need.', 400);
  }
  const invalid = phoneError(lead.phone) ?? emailError(lead.email) ?? dateError(lead.preferred_date);
  if (invalid) return fail(invalid, 400);

  // The last x-forwarded-for entry is the one added by our own proxy; earlier ones can be faked.
  const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',').pop()?.trim();
  if (ip && !allow(`ip:${ip}`, 5, 10 * MINUTE)) {
    return fail(`Too many requests. Please try again in a few minutes, or call us on ${site.phone.display}.`, 429);
  }

  const { adminMailOptions, customerMailOptions } = buildEmails(lead);
  const saved = [
    appendLeadToCsv(lead),
    ...(await Promise.all([sendLeadToGoogleSheet(lead), sendMail(adminMailOptions)])),
  ];

  if (!saved.some(Boolean)) {
    // Last resort: keep the lead in the server logs, and tell the customer to contact us directly.
    console.error('❌ LEAD NOT SAVED ANYWHERE, follow up by hand:', lead);
    return fail(`Sorry, we could not send your request. Please WhatsApp us or call ${site.phone.display}.`, 503);
  }

  // Confirmation email: optional, and capped so the form can't be used to send mail to strangers.
  if (lead.email && allow(`mail:${lead.email}`, 2, 60 * MINUTE) && allow('mail:all', 30, 60 * MINUTE)) {
    after(() => sendMail(customerMailOptions));
  }

  return NextResponse.json({ success: true, message: 'Thank you! Your request has been received.' });
}
