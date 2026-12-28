import type { Metadata } from 'next';
import Art from '@/components/Art';
import Link from 'next/link';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { CtaBand, PageHero } from '@/components/ui';
import { priceLabel, services, serviceHref } from '@/lib/services';
import { breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Tailoring Services in HSR Layout, Bengaluru',
  description:
    'Shirt & trouser stitching, suits and blazers, alterations, wedding wear, uniforms, kids clothing and doorstep tailoring in HSR Layout, Bengaluru.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Services', path: '/services' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            itemListElement: services.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.name,
              url: `${site.url}${serviceHref(s)}`,
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Our services"
        title="All our tailoring services"
        lead={`Stitching, alterations and uniforms from our family shop in HSR Layout — ${site.yearsExperience}+ years of experience, with home visits across Bengaluru.`}
        crumbs={[{ name: 'Services' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={serviceHref(s)}
              className="group grid overflow-hidden rounded-3xl border border-sand bg-paper transition hover:-translate-y-1 hover:border-copper/50 hover:shadow-xl hover:shadow-forest/5 sm:grid-cols-5"
            >
              <div className="relative min-h-52 overflow-hidden sm:col-span-2">
                <Art
                  name={s.art}
                  tone={(['sage', 'peach', 'sand'] as const)[i % 3]}
                  label={`${s.name} illustration`}
                  className="transition duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-paper/90 px-3 py-1 font-display text-sm font-semibold text-forest">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-col p-7 sm:col-span-3">
                <h2 className="font-display text-2xl font-semibold text-forest">{s.name}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{s.short}</p>
                {s.startingPrice && (
                  <p className="mt-4 font-semibold text-forest">
                    {priceLabel(s.startingPrice)}
                    <span className="mt-0.5 block text-xs font-normal text-muted">{s.startingPrice.note}</span>
                  </p>
                )}
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-copper-deep">
                  Know more <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title="Not sure what you need?" lead="Send a photo on WhatsApp or call us — we'll tell you what's possible, how long it takes and what it costs." />
    </>
  );
}
