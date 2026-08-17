import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import FaqAccordion from '@/components/FaqAccordion';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Institutional & Commercial Uniform Tailoring | School, College, Hotel, Hospital Uniforms Bengaluru',
  description: 'Bespoke bulk uniform stitching for schools, colleges, luxury hotels, hospitals, and corporate organizations in Bengaluru. Durable fabrics, custom embroidery, and doorstep measurement service by New Sag Door Step Tailor.',
};

export default function UniformsPage() {
  const sectors = [
    {
      id: 'schools',
      title: 'School Uniforms',
      subtitle: 'Primary, High School & International Academies',
      image: '/images/school-uniforms.png',
      badge: '10+ Schools Partnered',
      description: 'Durable, comfortable, and neatly tailored uniforms designed to withstand daily school activities and multiple washes while maintaining crispness.',
      items: [
        'Tailored School Blazers & Crested Jackets',
        'Formal Oxford Shirts & Pleated Skirts / Trousers',
        'House Color Ties, Belts & Crested Badges',
        'Physical Education (PE) & Sports Tracksuits',
        'Winter Woolen Sweaters & Cardigans',
      ],
      fabricNote: 'Stain-resistant, breathable, anti-pilling poly-cotton & twill fabrics.',
    },
    {
      id: 'colleges',
      title: 'Colleges & Universities',
      subtitle: 'Degree Colleges, Medical Institutes & Universities',
      image: '/images/college-corporate-uniforms.png',
      badge: 'Degree & Technical Institutes',
      description: 'Professional, elevated academic uniforms for college students, faculty staff, lab technicians, and convocation dress codes.',
      items: [
        'Departmental Blazers with Custom Crest Embroidery',
        'Laboratory Coats & Workshop Safety Aprons',
        'Varsity Polo Shirts & Campus Event T-Shirts',
        'Convocation & Graduation Gowns & Stoles',
        'Faculty & Staff Formal Executive Shirts & Trousers',
      ],
      fabricNote: 'Wrinkle-resistant fine cotton blends & crisp suiting fabrics.',
    },
    {
      id: 'hotels',
      title: 'Hotels & Hospitality',
      subtitle: 'Luxury Hotels, Resorts, Fine Dining & Banquet Venues',
      image: '/images/hotel-uniforms.png',
      badge: '5+ Luxury Hotels Served',
      description: 'Elegant, distinguished attire for front-of-house and back-of-house hotel personnel that enhances your hospitality brand image.',
      items: [
        'Front Desk & Concierge Bespoke Suits & Blazers',
        'Executive Chef Double-Breasted Jackets & Aprons',
        'Bellhop & Valet Vests with Brass Button Accents',
        'Banquet Waitstaff Waistcoats, Shirts & Bowties',
        'Housekeeping Tunics, Trousers & Utility Aprons',
      ],
      fabricNote: 'Heat-breathable, spill-resistant, and premium aesthetic textiles.',
    },
    {
      id: 'hospitals',
      title: 'Hospitals & Healthcare',
      subtitle: 'Hospitals, Clinics, Diagnostics & Dental Centers',
      image: '/images/hospital-uniforms.png',
      badge: '20+ Healthcare Centers',
      description: 'Sanitizable, comfortable, and high-performance medical uniforms designed for long shifts and medical hygiene compliance.',
      items: [
        'Pristine White Doctor Lab Coats with Monogram Embroidery',
        'V-Neck Ergonomic Surgical & Clinical Scrubs',
        'Nurse Tunics, Trousers & Ward Attire',
        'Patient Gowns & ICU Washable Garments',
        'Diagnostic Technician & Pharmacist Coats',
      ],
      fabricNote: 'Anti-bacterial, bleach-fast, high-temperature sanitizable fabrics.',
    },
    {
      id: 'corporate',
      title: 'Corporate & Security',
      subtitle: 'Corporate Offices, IT Parks & Facility Security',
      image: '/images/college-corporate-uniforms.png',
      badge: 'Corporate Workwear',
      description: 'Uniform corporate attire and security staff uniforms that reflect authority, professionalism, and corporate identity.',
      items: [
        'Executive Slim-Fit Suits & Corporate Blazers',
        'Company Logo Embroidered Polo T-Shirts & Formal Shirts',
        'Security Guard Safari Suits, Shirts & Accessories',
        'Chauffeur & Private Driver Tailored Suit Sets',
        'Facility Maintenance & Housekeeping Overalls',
      ],
      fabricNote: 'Durable heavy-duty poly-viscose and breathable cotton twill.',
    },
  ];

  const valueProps = [
    {
      icon: '📏',
      title: 'Doorstep Group Measurement',
      desc: 'Our master tailors visit your campus, hospital, or hotel in Bengaluru to take individual precision measurements for every staff member or student.',
    },
    {
      icon: '🪡',
      title: 'In-House Crest Embroidery',
      desc: 'High-density machine and hand embroidery for institution crests, school logos, doctor monograms, and staff names with exact brand colors.',
    },
    {
      icon: '🛡️',
      title: 'Industrial Heavy-Wear Fabrics',
      desc: 'Sourced from top textile mills. Built to withstand daily wear, friction, high-heat washing, and frequent laundering without color fading.',
    },
    {
      icon: '⏱️',
      title: 'On-Time Bulk Batch Delivery',
      desc: 'Strict schedule adherence timed perfectly for school academic session openings, hotel launches, or medical staff onboarding cycles.',
    },
    {
      icon: '🔄',
      title: 'Free Alteration Guarantee',
      desc: '100% fit satisfaction guaranteed. Any fitting adjustments requested within 15 days of bulk delivery are completed free of charge.',
    },
    {
      icon: '💰',
      title: 'Transparent Wholesale Pricing',
      desc: 'Direct manufacturer pricing with tiered volume discounts for orders ranging from 20 units to 5,000+ uniform sets.',
    },
  ];

  const uniformFaqs = [
    {
      question: 'What is the Minimum Order Quantity (MOQ) for uniform orders?',
      answer: 'Our standard Minimum Order Quantity (MOQ) is 20 sets per design for bulk institutional pricing. However, for existing partner schools, hospitals, or hotels needing top-up orders for new staff or students, we fulfill orders as low as 5 sets.',
    },
    {
      question: 'Do you visit our location for group sizing and measurements in Bengaluru?',
      answer: 'Yes! We offer full doorstep measurement services across Bengaluru. Our team of experienced master tailors will set up a measurement fitting station at your school, college, hospital, or hotel to record accurate measurements for each person.',
    },
    {
      question: 'Can we inspect sample uniforms before committing to a full bulk order?',
      answer: 'Absolutely. Before initiating full production, we stitch a prototype sample uniform featuring your specified fabric, cut, and embroidered logo crest. We commence full production only after your management team approves the physical sample.',
    },
    {
      question: 'What fabrics do you recommend for daily school and hospital wear?',
      answer: 'For schools, we recommend high-grade poly-cotton twill that is breathable, shrink-proof, and easy to iron. For hospitals, we use anti-bacterial, fluid-repellent, bleach-safe medical fabric blends engineered for high-temperature laundering.',
    },
    {
      question: 'How long does a bulk order of 100 to 500 uniforms take to deliver?',
      answer: 'Once sample approval and measurements are completed, standard bulk delivery takes between 10 to 18 working days depending on total quantity and embroidery complexity. Expedited rush deliveries are available upon request.',
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: uniformFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Institutional & Commercial Uniform Tailoring',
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
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Bulk Uniform Tailoring Catalog',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'School Uniform Tailoring',
            description: 'Custom school blazers, trousers, skirts, oxford shirts, house ties, and embroidered crest patches.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'College & University Uniforms',
            description: 'Departmental blazers, lab coats, graduation gowns, and college polo t-shirts.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Hotel & Hospitality Staff Uniforms',
            description: 'Front desk suits, executive chef coats, bellhop jackets, and housekeeping tunics.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Hospital & Healthcare Uniforms',
            description: 'Sanitizable doctor white coats, surgical scrubs, nurse tunics, and patient gowns.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Corporate & Security Uniforms',
            description: 'Executive blazers, corporate polo t-shirts, safari suits, and driver uniforms.',
          },
        },
      ],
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
        name: 'Institutional Uniforms',
        item: 'https://newsagdoortailors.com/uniforms',
      },
    ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="pt-28 pb-20 bg-[#FAF9F6] text-[#0F172A]">
        {/* Subpage Hero Banner */}
        <section className="bg-gradient-to-b from-white via-[#FAF9F6] to-[#FAF9F6] border-b border-slate-200 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto space-y-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B8860B]/10 border border-[#B8860B]/30 text-[#B8860B] text-xs font-extrabold uppercase tracking-widest">
                <span>👔</span> B2B &amp; Institutional Uniform Specialists
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Professional Uniform Tailoring for <span className="gradient-gold-text">Schools, Colleges, Hotels &amp; Hospitals</span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed pt-2">
                New Sag Door Step Tailor delivers premium bulk uniform stitching across Bengaluru. Custom logo embroidery, high-durability fabrics, individual doorstep group fitting, and guaranteed on-time delivery.
              </p>

              {/* Quick Stats Banner */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 max-w-3xl mx-auto">
                <div className="bg-white border border-[#B8860B]/20 p-4 rounded-xl shadow-sm text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">10+</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">Schools Partnered</div>
                </div>
                <div className="bg-white border border-[#B8860B]/20 p-4 rounded-xl shadow-sm text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">20+</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">Hospitals &amp; Clinics</div>
                </div>
                <div className="bg-white border border-[#B8860B]/20 p-4 rounded-xl shadow-sm text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">5+</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">Luxury Hotels</div>
                </div>
                <div className="bg-white border border-[#B8860B]/20 p-4 rounded-xl shadow-sm text-center">
                  <div className="font-serif text-2xl sm:text-3xl font-extrabold text-[#B8860B]">100%</div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">Fit Guarantee</div>
                </div>
              </div>

              {/* Hero Actions */}
              <div className="flex flex-wrap justify-center items-center gap-4 pt-6">
                <a
                  href="#rfq-form"
                  className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                >
                  Get Wholesale Quote
                </a>
                <a
                  href="https://wa.me/919480301670?text=Hello%20New%20Sag%20Door%20Step%20Tailor,%20I%20want%20a%20bulk%20uniform%20quotation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-8 py-4 rounded-lg shadow-md transition-all flex items-center gap-2"
                >
                  <span>💬 WhatsApp Quick Quote</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Sectors Showcase Grid */}
        <section className="py-20 bg-white border-y border-slate-200" id="sectors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-[#B8860B] text-xs font-extrabold uppercase tracking-widest">Tailored Solutions</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">
                Sectors &amp; Industries We Serve
              </h2>
              <p className="text-slate-600 text-base">
                Custom designed, measured, and stitched uniforms tailored to the functional demands and aesthetics of each institution.
              </p>
            </div>

            <div className="space-y-16">
              {sectors.map((sec, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={sec.id}
                    id={sec.id}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF9F6] border border-[#B8860B]/20 p-6 sm:p-8 lg:p-10 rounded-2xl shadow-sm hover:shadow-md transition-shadow`}
                  >
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'} space-y-4`}>
                      <div className="flex items-center gap-3">
                        <span className="bg-[#B8860B]/15 text-[#B8860B] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                          {sec.badge}
                        </span>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{sec.subtitle}</span>
                      </div>

                      <h3 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900">
                        {sec.title}
                      </h3>

                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {sec.description}
                      </p>

                      <div className="pt-2">
                        <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800 mb-3">Key Uniform Offerings:</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
                          {sec.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-2">
                              <span className="text-[#B8860B] font-bold">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3.5 bg-amber-500/10 border border-[#B8860B]/30 rounded-lg text-xs text-slate-700">
                        <span className="font-bold text-[#B8860B]">Fabric Specifications:</span> {sec.fabricNote}
                      </div>

                      <div className="pt-4 flex flex-wrap gap-4">
                        <a
                          href="#rfq-form"
                          className="bg-slate-900 hover:bg-[#B8860B] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded transition-colors"
                        >
                          Request Quote for {sec.title}
                        </a>
                      </div>
                    </div>

                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="relative rounded-xl overflow-hidden border border-[#B8860B]/30 shadow-lg group">
                        <Image
                          src={sec.image}
                          alt={`${sec.title} tailored by New Sag Door Step Tailor`}
                          width={600}
                          height={450}
                          className="w-full h-[320px] sm:h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent flex items-end p-6">
                          <span className="text-white text-xs font-bold uppercase tracking-widest bg-slate-900/80 px-3 py-1.5 rounded border border-white/20">
                            {sec.title} Tailored Showcase
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us (Value Proposition) */}
        <section className="py-20 bg-[#FAF9F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-[#B8860B] text-xs font-extrabold uppercase tracking-widest">Why Partner With Us</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">
                The New Sag Uniform Advantage
              </h2>
              <p className="text-slate-600 text-base">
                Over 30 years of master tailoring expertise combined with modern doorstep fitting logistics across Bengaluru.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {valueProps.map((vp, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 hover:border-[#B8860B]/40 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group"
                >
                  <div className="text-4xl mb-4 p-3 bg-[#FAF9F6] w-fit rounded-xl border border-slate-100 group-hover:scale-110 transition-transform">
                    {vp.icon}
                  </div>
                  <h3 className="font-serif text-slate-900 font-bold text-xl mb-2">{vp.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{vp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Embedded RFQ / Contact Form Section */}
        <section className="py-20 bg-white border-y border-slate-200" id="rfq-form">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <span className="text-[#B8860B] text-xs font-extrabold uppercase tracking-widest">Instant RFQ Request</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">
                  Request a Custom Bulk Uniform Proposal
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  Whether you need 20 school blazers or 500 hospital scrubs, submit your inquiry below. Our institutional uniform director will call you to provide sample fabrics, volume discounts, and arrange doorstep group sizing.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-4 p-4 bg-[#FAF9F6] border border-slate-200 rounded-xl">
                    <span className="text-2xl">📞</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Direct Phone Consultation</h4>
                      <a href="tel:+917899966494" className="text-[#B8860B] font-extrabold text-sm hover:underline">
                        078999 66494 / +91 78999 66494
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-[#FAF9F6] border border-slate-200 rounded-xl">
                    <span className="text-2xl">✉️</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Institutional Email</h4>
                      <a href="mailto:newsagtailor@gmail.com" className="text-[#B8860B] font-extrabold text-sm hover:underline">
                        newsagtailor@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-[#FAF9F6] border border-slate-200 rounded-xl">
                    <span className="text-2xl">📍</span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">Studio Location</h4>
                      <p className="text-xs text-slate-600">
                        42, 1st Cross Rd, near Newton public school, 7th Sector, HSR Layout, Bengaluru, Karnataka 560068
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Uniform FAQs */}
        <section className="py-20 bg-[#FAF9F6]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-3">
              <span className="text-[#B8860B] text-xs font-extrabold uppercase tracking-widest">Common Questions</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900">
                Bulk Uniform FAQs
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Got questions about custom crest embroidery, minimum orders, or fabric samples? Find answers below.
              </p>
            </div>

            <FaqAccordion items={uniformFaqs} />
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="bg-slate-900 text-white py-16">
          <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold">
              Ready to Upgrade Your Institution&apos;s Uniforms?
            </h2>
            <p className="text-slate-300 text-base max-w-2xl mx-auto">
              Book a complimentary on-site fabric inspection and group measurement session with our master tailor anywhere in Bengaluru.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <a
                href="tel:+917899966494"
                className="bg-gradient-to-r from-[#B8860B] to-[#D4AF37] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded shadow-lg hover:shadow-xl transition-all"
              >
                Call 078999 66494
              </a>
              <Link
                href="/contact"
                className="border border-white/30 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded transition-all"
              >
                Schedule Campus Visit
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
