import React from 'react';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { PageHero } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions governing doorstep tailoring appointments, custom stitching orders, payments, and client commitments for New Sag Door Step Tailor.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Terms & Conditions', path: '/terms' }])} />
      <PageHero eyebrow="Client Agreement" title="Terms & Conditions" lead="Last updated: August 2026" crumbs={[{ name: 'Terms & Conditions' }]} />

      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl space-y-8 text-slate-700 text-sm leading-relaxed shadow-sm">
            
            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">1. Order Agreement</h2>
              <p>
                By placing an order or scheduling a doorstep appointment with <strong className="text-slate-900">New Sag Door Step Tailor</strong>, you agree to these Terms &amp; Conditions. Each garment is crafted to your individual body measurements and fabric choices.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">2. Doorstep Measurement Visits</h2>
              <p>
                Doorstep measurement visits are conducted at the agreed address provided during booking. We require a minimum 24-hour notice for appointment rescheduling or cancellation.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">3. Production Timeline &amp; Fitting Sessions</h2>
              <p>
                A custom suit usually takes 10 to 14 business days from fabric selection to final doorstep trial. Express 5-to-7 day production is available for wedding parties subject to fabric availability.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">4. Client Provided Fabric</h2>
              <p>
                When clients provide their own fabric for tailoring, New Sag Door Step Tailor inspects the material prior to cutting. We are not responsible for pre-existing flaws or insufficient yardage provided by the client.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">5. Intellectual Property</h2>
              <p>
                All brand logos, photography, garment patterns, and digital content on this website are the exclusive property of New Sag Door Step Tailor.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
