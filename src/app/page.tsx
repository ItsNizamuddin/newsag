import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import FaqAccordion from '@/components/FaqAccordion';

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How does the doorstep tailor service work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You book an appointment online via our contact page. A master tailor arrives at your residence or office with fabric sample books, measures your body proportions, and records your style preferences. After stitching, we bring the suit back for a final fitting trial.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does it take to tailor a custom suit?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Standard bespoke crafting takes between 10 to 14 business days. We also offer an express tailoring service for weddings and urgent events delivered in 5 to 7 days upon request.',
        },
      },
      {
        '@type': 'Question',
        name: 'What if my suit needs additional fitting adjustments?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We provide a 100% Perfect Fit Guarantee. If any adjustments are required during your final doorstep trial, our tailor takes the garment for complimentary adjustments within 30 days of delivery.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I choose my own fabric or bring my own material?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! While we carry over 500+ curated Italian and British wool swatches, you are also welcome to provide your own fabric, and our master tailors will craft it into a bespoke masterpiece.',
        },
      },
    ],
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Bespoke Suit Tailoring & Doorstep Measurement',
    provider: {
      '@type': 'ClothingStore',
      name: 'New Sag Door Step Tailor',
      telephone: '+91-7899966494',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '42, 1st Cross Rd, near Newton public school, 7th Sector, HSR Layout',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560068',
        addressCountry: 'IN',
      },
    },
    areaServed: {
      '@type': 'City',
      name: 'Bengaluru',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <main className="pt-24 bg-[#FAF9F6] text-[#0F172A]">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center py-16 overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#FAF3E0] via-[#FAF9F6] to-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B8860B]/10 border border-[#B8860B]/30 text-[#B8860B] text-xs font-bold uppercase tracking-widest">
                <span>✨ Premier Gents Tailor &amp; Doorstep Services</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                Master Gents Tailoring &amp; <span className="gradient-gold-text">Doorstep Alterations</span>
              </h1>

              <p className="text-slate-600 text-lg max-w-2xl leading-relaxed">
                From luxury bespoke suits and custom shirt tailoring to precision alterations, uniform tailoring, and embroidery. Serving <strong className="text-slate-900">1,000+ happy clients</strong>, <strong className="text-slate-900">10+ schools</strong>, and <strong className="text-slate-900">20+ hospitals</strong> across Bengaluru.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/contact"
                  className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  Book Doorstep Fitting
                </Link>
                <a
                  href="https://wa.me/919480301670?text=Hello%20New%20Sag%20Door%20Step%20Tailor,%20I%20want%20to%20book%20a%20doorstep%20fitting%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm uppercase tracking-wider px-6 py-4 rounded shadow transition-all flex items-center gap-2"
                >
                  💬 WhatsApp Us
                </a>
                <a
                  href="tel:+919480301670"
                  className="border border-[#B8860B]/40 text-[#B8860B] hover:bg-[#B8860B]/10 font-bold text-sm uppercase tracking-wider px-6 py-4 rounded transition-all flex items-center gap-2"
                >
                  📞 Call +91 94803 01670
                </a>
              </div>

              {/* Hero Milestones & Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-200">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">1,000+</h3>
                  <p className="text-xs text-slate-600 font-medium mt-1">Happy Clients</p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">10+</h3>
                  <p className="text-xs text-slate-600 font-medium mt-1">Schools Served</p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">20+</h3>
                  <p className="text-xs text-slate-600 font-medium mt-1">Hospitals</p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">5+</h3>
                  <p className="text-xs text-slate-600 font-medium mt-1">Hotels Partnered</p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#B8860B]/30 shadow-xl">
                <Image
                  src="/images/hero.png"
                  alt="Master Gents Tailor Suit by New Sag Door Step Tailor Bengaluru"
                  width={600}
                  height={540}
                  priority
                  className="w-full h-[520px] object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 glass-card p-5 rounded-xl border border-white shadow-xl hidden sm:flex items-center gap-4 max-w-xs">
                <div className="w-12 h-12 rounded-full bg-[#B8860B]/15 border border-[#B8860B] flex items-center justify-center text-xl text-[#B8860B]">
                  ✂️
                </div>
                <div>
                  <h4 className="font-serif text-slate-900 font-bold text-sm">HSR Layout Studio</h4>
                  <p className="text-xs text-slate-600">Doorstep visits across Bengaluru</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Showcase Section */}
      <section className="py-24 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Complete Service Catalog</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">Gents Tailoring &amp; Alteration Services</h2>
            <p className="text-slate-600 text-base">We provide end-to-end bespoke tailoring, precision alterations, bulk uniform crafting, and embroidery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#FAF9F6] border border-slate-200 p-8 rounded-xl hover:border-[#B8860B]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-[#B8860B]/10 border border-[#B8860B]/20 flex items-center justify-center text-2xl text-[#B8860B] mb-6">
                🤵
              </div>
              <h3 className="font-serif text-slate-900 text-xl font-bold mb-3">Suit Tailoring</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Custom 2-piece &amp; 3-piece bespoke suiting with floating canvas, premium shoulder drape, and personalized monograms.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-8 rounded-xl hover:border-[#B8860B]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-[#B8860B]/10 border border-[#B8860B]/20 flex items-center justify-center text-2xl text-[#B8860B] mb-6">
                👔
              </div>
              <h3 className="font-serif text-slate-900 text-xl font-bold mb-3">Shirt Tailoring</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Handcrafted executive and casual shirts tailored to your exact chest, neck, cuff, and sleeve length requirements.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-8 rounded-xl hover:border-[#B8860B]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-[#B8860B]/10 border border-[#B8860B]/20 flex items-center justify-center text-2xl text-[#B8860B] mb-6">
                📐
              </div>
              <h3 className="font-serif text-slate-900 text-xl font-bold mb-3">Men&apos;s &amp; Trouser Alterations</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Waist adjustment, tapering, re-hemming, and precision restyling for trousers, jeans, coats, and jackets.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-8 rounded-xl hover:border-[#B8860B]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-[#B8860B]/10 border border-[#B8860B]/20 flex items-center justify-center text-2xl text-[#B8860B] mb-6">
                🏫
              </div>
              <h3 className="font-serif text-slate-900 text-xl font-bold mb-3">Uniform Tailoring</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Trusted bulk uniform tailoring for 10+ schools, 20+ hospitals (lab coats, scrubs), and 5+ hospitality hotels.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-8 rounded-xl hover:border-[#B8860B]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-[#B8860B]/10 border border-[#B8860B]/20 flex items-center justify-center text-2xl text-[#B8860B] mb-6">
                👔
              </div>
              <h3 className="font-serif text-slate-900 text-xl font-bold mb-3">Shirt and Pant Stitching</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Custom stitching, fitting, and alteration for formal and casual shirts, trousers, and daily wear.
              </p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-8 rounded-xl hover:border-[#B8860B]/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-lg bg-[#B8860B]/10 border border-[#B8860B]/20 flex items-center justify-center text-2xl text-[#B8860B] mb-6">
                👕
              </div>
              <h3 className="font-serif text-slate-900 text-xl font-bold mb-3">T-Shirt (All Purpose / Custom)</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Custom T-shirt stitching, polo fitting, and custom designs for individuals, corporate events, and teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Track Record */}
      <section className="py-20 bg-[#F1F5F9] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Institutional Excellence</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">Trusted by Schools, Hospitals &amp; Hotels</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-3xl font-extrabold text-[#B8860B]">1,000+</h3>
              <p className="text-slate-900 font-semibold text-sm mt-2">Individual Clients</p>
              <p className="text-slate-600 text-xs mt-1">Doorstep Tailoring</p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-3xl font-extrabold text-[#B8860B]">10+</h3>
              <p className="text-slate-900 font-semibold text-sm mt-2">Educational Schools</p>
              <p className="text-slate-600 text-xs mt-1">Student Uniform Contracts</p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-3xl font-extrabold text-[#B8860B]">20+</h3>
              <p className="text-slate-900 font-semibold text-sm mt-2">Hospitals &amp; Clinics</p>
              <p className="text-slate-600 text-xs mt-1">Medical Uniforms &amp; Scrubs</p>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-3xl font-extrabold text-[#B8860B]">5+</h3>
              <p className="text-slate-900 font-semibold text-sm mt-2">Hotels &amp; Resorts</p>
              <p className="text-slate-600 text-xs mt-1">Staff Attire &amp; Drapery</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doorstep Fitting Process Stepper */}
      <section className="py-24 bg-[#FAF9F6]" id="doorstep">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <div className="space-y-4 mb-10">
                <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Doorstep Convenience</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">How Our Doorstep Tailoring Works</h2>
                <p className="text-slate-600 text-base">Get measurements, alterations, or custom stitching without leaving your home in Bengaluru.</p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 border border-[#B8860B] text-[#B8860B] font-serif font-bold text-lg flex items-center justify-center flex-shrink-0">
                    01
                  </div>
                  <div>
                    <h4 className="font-serif text-slate-900 text-lg font-bold">Book Online or Call 078999 66494</h4>
                    <p className="text-slate-600 text-sm mt-1">Schedule your requested tailoring or alteration service with your address.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 border border-[#B8860B] text-[#B8860B] font-serif font-bold text-lg flex items-center justify-center flex-shrink-0">
                    02
                  </div>
                  <div>
                    <h4 className="font-serif text-slate-900 text-lg font-bold">Doorstep Pickup &amp; Measurement</h4>
                    <p className="text-slate-600 text-sm mt-1">Our master tailor visits to record measurements or pick up garments for alteration.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 border border-[#B8860B] text-[#B8860B] font-serif font-bold text-lg flex items-center justify-center flex-shrink-0">
                    03
                  </div>
                  <div>
                    <h4 className="font-serif text-slate-900 text-lg font-bold">Studio Crafting &amp; Stitching</h4>
                    <p className="text-slate-600 text-sm mt-1">Garments are meticulously tailored, stitched, or restyled by experienced craftsmen.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-[#B8860B]/10 border border-[#B8860B] text-[#B8860B] font-serif font-bold text-lg flex items-center justify-center flex-shrink-0">
                    04
                  </div>
                  <div>
                    <h4 className="font-serif text-slate-900 text-lg font-bold">Doorstep Delivery &amp; Trial</h4>
                    <p className="text-slate-600 text-sm mt-1">We deliver the completed garments back to your doorstep with our 100% Fit Guarantee.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="relative rounded-2xl overflow-hidden border border-[#B8860B]/30 shadow-xl">
                <Image
                  src="/images/doorstep.png"
                  alt="Doorstep Tailoring Measurement by New Sag Door Step Tailor"
                  width={600}
                  height={540}
                  className="w-full h-[520px] object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Questions &amp; Answers</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-slate-600 text-base">Everything you need to know about our tailoring, alteration, and doorstep services.</p>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#FAF3E0] via-[#FAF9F6] to-[#FAF9F6] text-center border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">
            Need Expert Tailoring or Doorstep Alterations?
          </h2>
          <p className="text-slate-600 text-base max-w-xl mx-auto">
            Contact New Sag Door Step Tailor in HSR Layout, Bengaluru today. Call <strong className="text-slate-900">+91 94803 01670</strong> or message us on WhatsApp.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              Book Doorstep Appointment
            </Link>
            <a
              href="https://wa.me/919480301670?text=Hello%20New%20Sag%20Door%20Step%20Tailor,%20I%20want%20to%20book%20a%20doorstep%20fitting%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm uppercase tracking-wider px-8 py-4 rounded shadow transition-all flex items-center gap-2"
            >
              💬 WhatsApp Us
            </a>
            <a
              href="tel:+919480301670"
              className="border border-[#B8860B]/40 text-[#B8860B] hover:bg-[#B8860B]/10 font-bold text-sm uppercase tracking-wider px-8 py-4 rounded transition-all"
            >
              Call +91 94803 01670
            </a>
          </div>
        </div>
      </section>
    </main>
  </>
  );
}
