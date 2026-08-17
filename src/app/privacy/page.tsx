import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | New Sag Door Step Tailor',
  description: 'Privacy Policy for New Sag Door Step Tailor. Learn how we collect, protect, and handle your personal data and body measurement profiles.',
};

export default function PrivacyPage() {
  return (
    <main className="pt-28 pb-20 bg-[#FAF9F6] text-[#0F172A]">
      <section className="bg-white border-b border-slate-200 py-16 text-center shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Legal Transparency</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-slate-600 text-sm">Last updated: August 2026</p>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl space-y-8 text-slate-700 text-sm leading-relaxed shadow-sm">
            
            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">1. Information We Collect</h2>
              <p>
                When you schedule a doorstep fitting appointment or contact <strong className="text-slate-900">New Sag Door Step Tailor</strong>, we collect personal information necessary to fulfill your bespoke tailoring order. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3 text-slate-600">
                <li>Contact details: Name, email address, telephone number.</li>
                <li>Doorstep service details: Residence or office address for fitting visits.</li>
                <li>Anatomical body measurement profiles and posture notes taken by master tailors.</li>
                <li>Style preferences, fabric selections, and order history.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">2. How We Use Your Data</h2>
              <p>
                Your information is used strictly to deliver our luxury bespoke tailoring services, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3 text-slate-600">
                <li>Scheduling and executing doorstep measurement and fitting visits.</li>
                <li>Cutting, stitching, and customizing your garments according to your exact anatomical profile.</li>
                <li>Communicating order status updates, SMTP confirmation emails, and delivery logistics.</li>
                <li>Maintaining your confidential measurement pattern for convenient future re-orders.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">3. Data Security &amp; Measurement Protection</h2>
              <p>
                We maintain strict confidentiality over your body measurements and personal records. We never sell, rent, or trade your personal information or fitting data to third parties. All measurement archives are secured in encrypted databases.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">4. Cookies &amp; Web Analytics</h2>
              <p>
                Our website utilizes essential session cookies to enhance site navigation and security. We do not track invasive cross-site advertising data.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">5. Your Data Rights</h2>
              <p>
                You have the right to request access to your stored measurement profile, request updates, or ask for the deletion of your personal contact records at any time by emailing <a href="mailto:privacy@newsagdoortailors.com" className="text-[#B8860B] font-bold underline">privacy@newsagdoortailors.com</a>.
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
