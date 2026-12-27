import React from 'react';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { PageHero } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Refund & Fitting Policy',
  description: 'Learn about New Sag Door Step Tailor 100% Perfect Fit Guarantee, 30-day complimentary alterations, and refund rules.',
  alternates: { canonical: '/refund-policy' },
};

export default function RefundPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Fitting & Refund Policy', path: '/refund-policy' }])} />
      <PageHero eyebrow="Our Promise" title="Refund & Fitting Policy" lead="Last updated: August 2026" crumbs={[{ name: 'Fitting & Refund Policy' }]} />

      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl space-y-8 text-slate-700 text-sm leading-relaxed shadow-sm">
            
            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">1. 100% Perfect Fit Guarantee</h2>
              <p>
                At <strong className="text-slate-900">New Sag Door Step Tailor</strong>, a good fit matters more than anything. Every custom suit delivered to your doorstep comes with our <strong className="text-slate-900">100% Perfect Fit Guarantee</strong>.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">2. 30-Day Complimentary Alterations</h2>
              <p>
                If your garment requires minor fit adjustments following your final doorstep trial (like changing sleeve length, trouser length or waist size), we provide <strong className="text-slate-900">complimentary alterations within 30 days</strong> of delivery. Our master tailor will collect the suit from your doorstep, perform adjustments in our workshop, and return it.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">3. Remake Policy</h2>
              <p>
                If a garment cannot be fixed to fit properly because of a cutting mistake on our side, New Sag Door Step Tailor will completely remake the garment with new fabric at zero additional cost to the client.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">4. Custom Order Refunds</h2>
              <p>
                Because custom clothes are cut and stitched only for your measurements, returns or cash refunds are not accepted once we have started cutting the fabric, unless we fail to meet our Perfect Fit Guarantee after reasonable alteration attempts.
              </p>
            </div>

            <div>
              <h2 className="font-display text-copper-deep text-2xl font-bold mb-3">5. Order Cancellation</h2>
              <p>
                Orders may be cancelled for a full refund prior to the master tailor starting fabric cutting (typically within 24 hours of fabric selection during your doorstep visit).
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
