import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { PageHero, btn } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { site, whatsappLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact & Book a Doorstep Tailor in HSR Layout, Bengaluru',
  description: `Book a doorstep tailoring appointment or visit our HSR Layout workshop. Call ${site.phone.display}, WhatsApp ${site.whatsapp.display}. Open ${site.hours.label}.`,
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Contact', path: '/contact' }])} />
      <PageHero
        eyebrow="Contact & booking"
        title="Book a visit, or come and see us."
        lead="Fill the form and we will call to confirm, or reach us directly — whichever is easier for you."
        crumbs={[{ name: 'Contact' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a href={`tel:${site.phone.tel}`} className="group flex items-center gap-4 rounded-2xl border border-sand bg-paper p-5 transition hover:border-copper/50">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest text-copper-bright"><Icon name="phone" /></span>
                <span>
                  <span className="block text-xs font-bold tracking-wider text-muted uppercase">Call</span>
                  <span className="block font-display text-lg font-semibold text-forest">{site.phone.display}</span>
                  <span className="block text-sm text-muted">or {site.phoneAlt.display}</span>
                </span>
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-sand bg-paper p-5 transition hover:border-[#1f9d55]/50">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#1f9d55] text-white"><Icon name="whatsapp" /></span>
                <span>
                  <span className="block text-xs font-bold tracking-wider text-muted uppercase">WhatsApp</span>
                  <span className="block font-display text-lg font-semibold text-forest">{site.whatsapp.display}</span>
                  <span className="block text-sm text-muted">Send photos of your garment</span>
                </span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl border border-sand bg-paper p-5 transition hover:border-copper/50">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest text-copper-bright"><Icon name="mail" /></span>
                <span>
                  <span className="block text-xs font-bold tracking-wider text-muted uppercase">Email</span>
                  <span className="block font-semibold break-all text-forest">{site.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-sand bg-paper p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest text-copper-bright"><Icon name="clock" /></span>
                <span>
                  <span className="block text-xs font-bold tracking-wider text-muted uppercase">Opening hours</span>
                  <span className="block font-semibold text-forest">{site.hours.label}</span>
                  <span className="block text-sm text-muted">Closed Sundays</span>
                </span>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-sand bg-paper">
              <iframe
                title={`Map showing ${site.name} in HSR Layout`}
                src={site.mapsEmbedUrl}
                className="h-72 w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex gap-3 text-sm text-forest">
                  <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-copper" />
                  {site.fullAddress}
                </p>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btn.outline} shrink-0 px-5 py-2.5`}>
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
