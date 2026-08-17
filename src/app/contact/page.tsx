import React from 'react';
import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us & Book Doorstep Tailor | New Sag Door Step Tailor Bengaluru',
  description: 'Contact New Sag Door Step Tailor in HSR Layout, Bengaluru. Book private doorstep measurement appointments or call +91 94803 01670.',
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact New Sag Door Step Tailor',
    description: 'Book doorstep fitting appointments or contact master tailors at New Sag Door Step Tailor in HSR Layout, Bengaluru.',
    mainEntity: {
      '@type': 'ClothingStore',
      name: 'New Sag Door Step Tailor',
      telephone: '+91-9480301670',
      email: 'newsagtailor@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '42, 1st Cross Rd, near Newton public school, 7th Sector, HSR Layout',
        addressLocality: 'Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560068',
        addressCountry: 'IN',
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://newsagdoortailors.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Contact & Booking',
        item: 'https://newsagdoortailors.com/contact',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="pt-28 pb-20 bg-[#FAF9F6] text-[#0F172A]">
        {/* Subpage Header */}
        <section className="bg-white border-b border-slate-200 py-16 text-center shadow-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Get in Touch</span>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900">Book Your Private Fitting</h1>
            <p className="text-slate-600 text-base max-w-2xl mx-auto">
              Schedule a doorstep appointment in Bengaluru or visit our HSR Layout studio.
            </p>
          </div>
        </section>

        {/* Main Form & Information Section */}
        <section className="py-20 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

              {/* Left: Interactive SMTP Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>

              {/* Right: Contact Information Cards */}
              <div className="lg:col-span-5 space-y-6">

                <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                  <h3 className="font-serif text-[#B8860B] text-xl font-bold mb-4">📞 Direct Call &amp; WhatsApp</h3>
                  <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                    Speak directly with our concierge team for immediate doorstep consultations across Bengaluru.
                  </p>
                  <div className="space-y-3">
                    <a href="tel:+919480301670" className="block text-slate-900 font-extrabold text-xl hover:text-[#B8860B] transition-colors">
                      +91 94803 01670
                    </a>
                    <a
                      href="https://wa.me/919480301670"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider hover:bg-emerald-500/20 transition-all"
                    >
                      💬 Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm space-y-3 text-sm text-slate-700">
                  <h3 className="font-serif text-[#B8860B] text-xl font-bold mb-2">📍 Tailoring Studio &amp; Hours</h3>
                  <p><strong className="text-slate-900">Address:</strong> 42, 1st Cross Rd, near Newton public school, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068</p>
                  <p><strong className="text-slate-900">Doorstep Service Hours:</strong> Mon - Sat: 9:00 AM - 8:00 PM</p>
                  <p><strong className="text-slate-900">Studio Fitting:</strong> By Prior Reservation Only</p>
                </div>

                <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                  <h3 className="font-serif text-[#B8860B] text-xl font-bold mb-3">✉️ Email Inquiries</h3>
                  <p className="text-slate-600 text-sm mb-3">
                    For corporate orders, wedding party bookings, or custom inquiries:
                  </p>
                  <a href="mailto:newsagtailor@gmail.com" className="text-[#B8860B] font-bold text-sm hover:underline">
                    newsagtailor@gmail.com
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* Map Location Section */}
        <section className="py-16 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Visit Our Studio</span>
            <h2 className="font-serif text-3xl font-extrabold text-slate-900">Our Location in HSR Layout, Bengaluru</h2>
            <div className="bg-[#FAF9F6] border border-[#B8860B]/20 p-8 rounded-xl max-w-3xl mx-auto text-slate-700 space-y-3 shadow-sm">
              <p className="text-lg font-bold text-slate-900">📍 New Sag Door Step Tailor</p>
              <p className="text-sm">42, 1st Cross Rd, near Newton public school, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068</p>
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=42,+1st+Cross+Rd,+near+Newton+public+school,+7th+Sector,+HSR+Layout,+Bengaluru,+Karnataka+560068"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#B8860B]/40 text-[#B8860B] hover:bg-[#B8860B]/10 px-5 py-2 rounded text-xs font-bold uppercase tracking-wider transition-all"
                >
                  🗺️ Open in Google Maps
                </a>
              </div>
              <p className="text-xs text-[#B8860B] font-semibold pt-2">Doorstep visits available across all sectors of HSR Layout, Koramangala, Indiranagar, Whitefield, and greater Bengaluru.</p>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-xl border border-[#B8860B]/30 h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2024.3057780149127!2d77.63402969064349!3d12.907109573087958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1494086ca6b3%3A0x4b39f748a2ac2c25!2sNEW%20SAG%20DOOR%20STEP%20TAILOR!5e0!3m2!1sen!2sin!4v1786978922070!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="NEW SAG DOOR STEP TAILOR Google Maps Location"
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
