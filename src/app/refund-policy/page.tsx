import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund & Fitting Policy | New Sag Door Step Tailor',
  description: 'Learn about New Sag Door Step Tailor 100% Perfect Fit Guarantee, 30-day complimentary alterations, and bespoke garment policies.',
};

export default function RefundPolicyPage() {
  return (
    <main className="pt-28 pb-20 bg-[#FAF9F6] text-[#0F172A]">
      <section className="bg-white border-b border-slate-200 py-16 text-center shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Our Promise</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900">Refund &amp; Fitting Policy</h1>
          <p className="text-slate-600 text-sm">Last updated: August 2026</p>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl space-y-8 text-slate-700 text-sm leading-relaxed shadow-sm">
            
            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">1. 100% Perfect Fit Guarantee</h2>
              <p>
                At <strong className="text-slate-900">New Sag Door Step Tailor</strong>, customer satisfaction and anatomical fit perfection are paramount. Every custom suit delivered to your doorstep comes with our <strong className="text-slate-900">100% Perfect Fit Guarantee</strong>.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">2. 30-Day Complimentary Alterations</h2>
              <p>
                If your garment requires minor fit adjustments following your final doorstep trial (such as sleeve length tweaking, trouser hem adjustment, or waist tapering), we provide <strong className="text-slate-900">complimentary alterations within 30 days</strong> of delivery. Our master tailor will collect the suit from your doorstep, perform adjustments in our atelier, and return it.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">3. Remake Policy</h2>
              <p>
                In the rare event that a bespoke garment cannot be altered to achieve a proper fit due to an unresolvable cutting error, New Sag Door Step Tailor will completely remake the garment with new fabric at zero additional cost to the client.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">4. Custom Order Refunds</h2>
              <p>
                Because custom bespoke garments are individually cut and hand-stitched specifically to your body measurements, returns or cash refunds are not accepted once fabric cutting has commenced, unless we fail to meet our Perfect Fit Guarantee after reasonable alteration attempts.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">5. Order Cancellation</h2>
              <p>
                Orders may be cancelled for a full refund prior to the master tailor starting fabric cutting (typically within 24 hours of fabric selection during your doorstep visit).
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
