import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | New Sag Door Step Tailor Bengaluru - Gents Tailoring & Alterations',
  description: 'Learn about New Sag Door Step Tailor in HSR Layout, Bengaluru. Master Gents Tailor serving 1,000+ clients, 10+ schools, 20+ hospitals, and 5+ hotels.',
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About New Sag Door Step Tailor',
    description: 'Master Gents Tailor in HSR Layout, Bengaluru specializing in bespoke suits, doorstep tailoring, and bulk institutional uniforms.',
    publisher: {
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
        name: 'About Us',
        item: 'https://newsagdoortailors.com/about',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="pt-28 pb-20 bg-[#FAF9F6] text-[#0F172A]">
      {/* Subpage Header */}
      <section className="bg-white border-b border-slate-200 py-16 text-center shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Gents Tailor &amp; Alterations Specialist</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-slate-900">30+ Years of Craftsmanship in Bengaluru</h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto">
            Providing custom tailoring, precision alterations, bulk uniform stitching, and doorstep services across Bengaluru.
          </p>
        </div>
      </section>

      {/* Heritage & Track Record */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Our Heritage</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">
                Bengaluru&apos;s Premier Gents Tailor &amp; Doorstep Specialist
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Located in HSR Layout, <strong className="text-slate-900">New Sag Door Step Tailor</strong> is a full-service Gents Tailor specializing in custom-made suits, shirt tailoring, trouser alterations, coat &amp; jacket restyling, uniform tailoring, drapery alterations, and custom embroidery.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                With a commitment to perfection and doorstep convenience, we have earned the trust of <strong className="text-slate-900">1,000+ individual clients</strong>, alongside bulk tailoring contracts for <strong className="text-slate-900">10+ schools</strong>, <strong className="text-slate-900">20+ hospitals</strong>, and <strong className="text-slate-900">5+ hotels</strong>.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200">
                <div>
                  <h4 className="font-serif text-2xl font-extrabold text-[#B8860B]">1,000+</h4>
                  <p className="text-xs text-slate-600 font-medium mt-1">Happy Clients</p>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-extrabold text-[#B8860B]">10+</h4>
                  <p className="text-xs text-slate-600 font-medium mt-1">Schools</p>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-extrabold text-[#B8860B]">20+</h4>
                  <p className="text-xs text-slate-600 font-medium mt-1">Hospitals</p>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-extrabold text-[#B8860B]">5+</h4>
                  <p className="text-xs text-slate-600 font-medium mt-1">Hotels</p>
                </div>
              </div>
            </div>

            <div>
              <div className="relative rounded-2xl overflow-hidden border border-[#B8860B]/30 shadow-xl">
                <Image
                  src="/images/craftsmanship.png"
                  alt="Master tailor crafting custom clothes"
                  width={600}
                  height={540}
                  className="w-full h-[480px] object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services List Grid */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#B8860B] text-xs font-bold uppercase tracking-widest">Our Expertise</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">Full Service Offerings</h2>
            <p className="text-slate-600 text-base">We handle everything from custom suits to curtain alterations and embroidery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-slate-700">
            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">✂️ Suit &amp; Tuxedo Tailoring</h3>
              <p className="text-sm text-slate-600">Bespoke suits, tuxedos, waistcoats, and formal wear constructed to your measurements.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">👔 Shirt &amp; Trouser Tailoring</h3>
              <p className="text-sm text-slate-600">Custom executive dress shirts, formal trousers, and casual cotton shirts.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">🧥 Coat &amp; Jacket Alterations</h3>
              <p className="text-sm text-slate-600">Precision sleeve adjustments, shoulder narrowing, lining replacement, and chest tapering.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">🏫 School &amp; Hospital Uniforms</h3>
              <p className="text-sm text-slate-600">Bulk uniform tailoring for 10+ schools, 20+ hospital medical staff, and scrubs.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">👕 T-Shirt (All Purpose / Custom)</h3>
              <p className="text-sm text-slate-600">Custom T-shirt stitching, polo fitting, and custom group tshirt orders.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">✂️ Custom Tailoring &amp; Stitching</h3>
              <p className="text-sm text-slate-600">Tailored solutions and fitting alterations for everyday menswear.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">👗 Wedding &amp; Dress Alterations</h3>
              <p className="text-sm text-slate-600">Fitting adjustments for wedding gowns, ethnic ceremonial wear, and evening dresses.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">👶 Children&apos;s Clothing Alterations</h3>
              <p className="text-sm text-slate-600">Resizing and resizing alterations for kids school wear and celebratory outfits.</p>
            </div>

            <div className="bg-[#FAF9F6] border border-slate-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-[#B8860B] font-bold text-lg mb-2">🚗 Doorstep Pickup &amp; Delivery</h3>
              <p className="text-sm text-slate-600">Home fitting visits and doorstep collection/delivery available across Bengaluru.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-[#FAF9F6]">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-3xl font-extrabold text-slate-900">Need Professional Tailoring in Bengaluru?</h2>
          <p className="text-slate-600 text-base">Visit our HSR Layout studio or schedule a doorstep visit today. Call <strong className="text-slate-900">078999 66494</strong>.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded shadow-md hover:shadow-lg transition-all"
            >
              Book Doorstep Fitting
            </Link>
            <a
              href="tel:+917899966494"
              className="border border-[#B8860B]/40 text-[#B8860B] hover:bg-[#B8860B]/10 font-bold text-xs uppercase tracking-wider px-8 py-4 rounded transition-all"
            >
              Call 078999 66494
            </a>
          </div>
        </div>
      </section>
    </main>
  </>
  );
}
