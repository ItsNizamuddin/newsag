import React from 'react';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { PageHero } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for New Sag Door Step Tailor. Learn how we collect, protect, and handle your personal data and body measurement profiles.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Privacy Policy', path: '/privacy' }])} />
      <PageHero eyebrow="Legal Transparency" title="Privacy Policy" lead="Last updated: August 2026" crumbs={[{ name: 'Privacy Policy' }]} />

      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl space-y-8 text-slate-700 text-sm leading-relaxed shadow-sm">
            
            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">1. Information We Collect</h2>
              <p>
                When you schedule a doorstep fitting appointment or contact <strong className="text-slate-900">New Sag Door Step Tailor</strong>, we collect personal information necessary to complete your tailoring order. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3 text-slate-600">
                <li>Contact details: Name, email address, telephone number.</li>
                <li>Doorstep service details: Residence or office address for fitting visits.</li>
                <li>Body measurements and fitting notes taken by our tailor.</li>
                <li>Style preferences, fabric selections, and order history.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">2. How We Use Your Data</h2>
              <p>
                Your information is used strictly to provide our tailoring services, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3 text-slate-600">
                <li>Scheduling and executing doorstep measurement and fitting visits.</li>
                <li>Cutting, stitching, and customizing your garments according to your measurements.</li>
                <li>Communicating order status updates, SMTP confirmation emails, and delivery logistics.</li>
                <li>Maintaining your confidential measurement pattern for convenient future re-orders.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">3. Data Security &amp; Measurement Protection</h2>
              <p>
                We maintain strict confidentiality over your body measurements and personal records. We never sell, rent, or trade your personal information or fitting data to third parties. All measurement archives are secured in encrypted databases.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">4. Cookies &amp; Web Analytics</h2>
              <p>
                Our website utilizes essential session cookies to enhance site navigation and security. We do not track invasive cross-site advertising data.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">5. Your Data Rights</h2>
              <p>
                You have the right to request access to your stored measurement profile, request updates, or ask for the deletion of your personal contact records at any time by emailing <a href={`mailto:${site.email}`} className="text-copper-deep font-bold underline">{site.email}</a>.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
