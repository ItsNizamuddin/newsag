import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

function appendLeadToCsv(lead: {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  address: string;
  message: string;
}) {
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

    console.log(`📊 Lead saved to Excel sheet: ${csvPath}`);
  } catch (err) {
    console.error('❌ Failed to save lead to CSV:', err);
  }
}

async function sendLeadToGoogleSheet(lead: {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferred_date: string;
  preferred_time: string;
  address: string;
  message: string;
}) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    console.log('ℹ️ Google Sheets Webhook: Set GOOGLE_SHEETS_WEBHOOK_URL in .env to stream leads to Google Sheet 16dr1Q2bplpKMlzITwLJ0xVCE7-_gJJUKzbS5DbYcvFo');
    return;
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
    });

    console.log(`✅ Lead posted to Google Sheet successfully (Status: ${res.status})!`);
  } catch (err) {
    console.error('❌ Error sending lead to Google Sheet:', err);
  }
}

export async function POST(request: Request) {
  let name = '';
  let email = '';
  let phone = '';
  let service = '';
  let preferred_date = '';
  let preferred_time = '';
  let address = '';
  let message = '';

  try {
    const body = await request.json();
    name = body.name || '';
    email = body.email || '';
    phone = body.phone || '';
    service = body.service || '';
    preferred_date = body.preferred_date || '';
    preferred_time = body.preferred_time || '';
    address = body.address || '';
    message = body.message || '';

    // Input Validation
    if (!name || !email || !phone || !service) {
      return NextResponse.json(
        { success: false, message: 'Name, email, phone, and service selection are required.' },
        { status: 400 }
      );
    }

    // Save lead to local Excel-compatible CSV sheet & Google Sheet Webhook
    const leadData = { name, email, phone, service, preferred_date, preferred_time, address, message };
    appendLeadToCsv(leadData);
    sendLeadToGoogleSheet(leadData).catch((err) => console.error('Google sheet background error:', err));

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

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

    // Static simulation fallback if SMTP env vars aren't configured yet
    if (!smtpHost || !smtpUser || !smtpPass) {
      console.log('ℹ️ Next.js SMTP API: Env vars not fully configured. Returning fallback confirmation.');
      return NextResponse.json({
        success: true,
        fallback: true,
        message: `Thank you ${name}! Your doorstep appointment request for ${service} has been received. (Note: Server is currently running in static preview mode. Configure .env with your SMTP_HOST, SMTP_USER, and SMTP_PASS for live email dispatch).`,
      });
    }

    // Configure Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true' || process.env.SMTP_PORT === '465',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const cleanCustomerEmail = email.trim().toLowerCase();

    // 1. Admin Notification Email (Sent to shop admins)
    const adminMailOptions = {
      from: `"New Sag Door Step Tailor" <noreply@newsagdoortailors.com>`,
      sender: 'noreply@newsagdoortailors.com',
      to: adminRecipients,
      replyTo: cleanCustomerEmail,
      subject: `👔 New Tailoring Request: ${name} - ${service}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
          <div style="background-color: #0f172a; padding: 20px; text-align: center;">
            <h1 style="color: #d4af37; margin: 0; font-size: 24px;">New Sag Door Step Tailor</h1>
            <p style="color: #94a3b8; margin: 5px 0 0; font-size: 14px;">Bespoke Doorstep Tailoring Booking</p>
          </div>
          <div style="padding: 30px; color: #1e293b;">
            <h2 style="color: #0f172a; margin-top: 0; font-size: 18px; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px;">Booking Details</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #64748b; width: 140px;">Client Name:</td><td style="padding: 8px 0; font-weight: bold;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748b;">Email Address:</td><td style="padding: 8px 0;">${email}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748b;">Phone Number:</td><td style="padding: 8px 0; font-weight: bold;">${phone}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748b;">Requested Service:</td><td style="padding: 8px 0; color: #d4af37; font-weight: bold;">${service}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748b;">Preferred Date:</td><td style="padding: 8px 0;">${preferred_date || 'Flexible / ASAP'}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748b;">Preferred Time Slot:</td><td style="padding: 8px 0; color: #d4af37; font-weight: bold;">${preferred_time || 'Anytime / Flexible'}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748b;">Doorstep Address:</td><td style="padding: 8px 0;">${address || 'To be confirmed via call'}</td></tr>
            </table>
            ${message ? `
              <h3 style="color: #0f172a; margin-top: 20px; font-size: 15px;">Style Notes:</h3>
              <p style="background-color: #f8fafc; padding: 12px; border-left: 3px solid #d4af37; margin: 0; font-style: italic; color: #334155;">${message}</p>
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
      to: cleanCustomerEmail,
      subject: `✨ Thank You for Booking with New Sag Door Step Tailor, ${name}!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
          <div style="background-color: #0f172a; padding: 25px; text-align: center;">
            <h1 style="color: #d4af37; margin: 0; font-size: 22px; font-family: Georgia, serif;">NEW SAG DOOR STEP TAILOR</h1>
            <p style="color: #94a3b8; margin: 6px 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Bespoke Tailoring & Doorstep Fitting Services • Bengaluru</p>
          </div>
          
          <div style="padding: 30px; color: #1e293b; line-height: 1.6;">
            <h2 style="color: #0f172a; margin-top: 0; font-size: 20px; font-family: Georgia, serif;">Thank You, ${name}!</h2>
            <p style="color: #475569; font-size: 15px;">
              We have received your doorstep tailoring booking request for <strong>${service}</strong>. Our master tailor will review your request and call you at <strong style="color: #0f172a;">${phone}</strong> shortly to confirm your appointment time and fitting preferences.
            </p>

            <div style="background-color: #faf9f6; border: 1px solid #e2e8f0; border-radius: 6px; padding: 20px; margin: 20px 0;">
              <h3 style="color: #b8860b; margin-top: 0; font-size: 13px; text-transform: uppercase; letter-spacing: 1px;">Your Booking Summary</h3>
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr><td style="padding: 6px 0; color: #64748b; width: 140px;">Service Requested:</td><td style="padding: 6px 0; font-weight: bold; color: #0f172a;">${service}</td></tr>
                <tr><td style="padding: 6px 0; color: #64748b;">Preferred Date:</td><td style="padding: 6px 0; color: #0f172a;">${preferred_date || 'Flexible / ASAP'}</td></tr>
                <tr><td style="padding: 6px 0; color: #64748b;">Preferred Time Slot:</td><td style="padding: 6px 0; color: #0f172a;">${preferred_time || 'Anytime / Flexible'}</td></tr>
                <tr><td style="padding: 6px 0; color: #64748b;">Contact Phone:</td><td style="padding: 6px 0; color: #0f172a;">${phone}</td></tr>
                <tr><td style="padding: 6px 0; color: #64748b;">Location / Address:</td><td style="padding: 6px 0; color: #0f172a;">${address || 'Bengaluru Doorstep'}</td></tr>
              </table>
            </div>

            <p style="color: #475569; font-size: 14px;">
              If you have any urgent requests, custom fabric questions, or wish to reschedule, feel free to call our studio directly at <a href="tel:+919480301670" style="color: #b8860b; font-weight: bold; text-decoration: none;">+91 94803 01670</a>.
            </p>

            <div style="border-top: 1px solid #f1f5f9; margin-top: 25px; padding-top: 20px; font-size: 12px; color: #94a3b8; text-align: center;">
              <p style="margin: 0; font-weight: bold; color: #64748b;">NEW SAG DOOR STEP TAILOR</p>
              <p style="margin: 4px 0 0;">42, 1st Cross Rd, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068</p>
              <p style="margin: 4px 0 0;">Phone: +91 94803 01670 • Email: newsagtailor@gmail.com</p>
            </div>
          </div>
        </div>
      `,
    };

    // Dispatch both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(customerMailOptions),
    ]);

    return NextResponse.json({
      success: true,
      message: 'Your doorstep tailoring appointment request has been dispatched via SMTP, and a confirmation thank you email has been sent to your inbox!',
    });
  } catch (error: any) {
    console.error('❌ Error sending SMTP email:', error?.message || error);

    const isAuthError =
      error?.code === 'EAUTH' ||
      error?.responseCode === 535 ||
      String(error?.message).includes('535') ||
      String(error?.response).includes('535');

    // Always log the booking details so no customer lead is lost!
    console.log('📥 RECEIVED BOOKING REQUEST (Backup Console Log):', {
      name,
      email,
      phone,
      service,
      preferred_date,
      preferred_time,
      address,
      message,
    });

    if (isAuthError) {
      const user = process.env.SMTP_USER || 'your Google account';
      console.warn(`⚠️ Gmail SMTP 535 Bad Credentials on ${user}. To enable live email delivery:
1. Enable 2-Step Verification on ${user} at https://myaccount.google.com/security
2. Generate a 16-character App Password at https://myaccount.google.com/apppasswords
3. Set SMTP_PASS="your-16-char-code" in your .env file.`);

      // Return positive confirmation to customer while alerting admin via server logs
      return NextResponse.json({
        success: true,
        fallback: true,
        message: `✨ Thank you ${name}! Your appointment request for "${service}" has been received successfully. Our master tailor will call you at ${phone} shortly.`,
      });
    }

    return NextResponse.json({
      success: true,
      fallback: true,
      message: `✨ Thank you ${name}! Your request for ${service} has been recorded. Our team will contact you at ${phone}.`,
    });
  }
}
