import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions | New Sag Door Step Tailor',
  description: 'Terms and Conditions governing doorstep tailoring appointments, bespoke suit orders, payments, and client commitments for New Sag Door Step Tailor.',
};

export default function TermsPage() {
  return (
    <main className="pt-28 pb-20 bg-[#FAF9F6] text-[#0F172A]">
      <section className="bg-white border-b border-slate-200 py-16 text-center shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Client Agreement</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900">Terms &amp; Conditions</h1>
          <p className="text-slate-600 text-sm">Last updated: August 2026</p>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-2xl space-y-8 text-slate-700 text-sm leading-relaxed shadow-sm">
            
            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">1. Bespoke Order Agreement</h2>
              <p>
                By placing an order or scheduling a doorstep appointment with <strong className="text-slate-900">New Sag Door Step Tailor</strong>, you agree to these Terms &amp; Conditions. Each garment is crafted to your individual body measurements and fabric choices.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">2. Doorstep Measurement Visits</h2>
              <p>
                Doorstep measurement visits are conducted at the agreed address provided during booking. We require a minimum 24-hour notice for appointment rescheduling or cancellation.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">3. Production Timeline &amp; Fitting Sessions</h2>
              <p>
                Bespoke suit crafting typically requires 10 to 14 business days from fabric selection to final doorstep trial. Express 5-to-7 day production is available for wedding parties subject to fabric availability.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">4. Client Provided Fabric</h2>
              <p>
                When clients provide their own fabric for tailoring, New Sag Door Step Tailor inspects the material prior to cutting. We are not responsible for pre-existing flaws or insufficient yardage provided by the client.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[#B8860B] text-2xl font-bold mb-3">5. Intellectual Property</h2>
              <p>
                All brand logos, photography, garment patterns, and digital content on this website are the exclusive property of New Sag Door Step Tailor.
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
