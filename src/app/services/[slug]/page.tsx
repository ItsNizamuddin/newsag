import type { Metadata } from 'next';
import Art from '@/components/Art';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactForm from '@/components/ContactForm';
import FaqAccordion from '@/components/FaqAccordion';
import Icon from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { CtaBand, PageHero, btn } from '@/components/ui';
import { getService, priceLabel, servicePages, services, serviceHref } from '@/lib/services';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { site, whatsappLink } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.metaTitle, description: service.metaDescription, url: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: service.name, description: service.metaDescription, path, startingPrice: service.startingPrice }),
          breadcrumbSchema([
            { name: 'Services', path: '/services' },
            { name: service.name, path },
          ]),
          faqSchema(service.faqs),
        ]}
      />
      <PageHero
        eyebrow="Service"
        title={service.name}
        lead={service.short}
        crumbs={[{ name: 'Services', href: '/services' }, { name: service.name }]}
      >
        {service.startingPrice && (
          <div>
            <p className="font-display text-xl font-semibold text-copper-deep">{priceLabel(service.startingPrice)}</p>
            <p className="mt-1 text-sm text-muted">{service.startingPrice.note}</p>
          </div>
        )}
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <a href="#book" className={btn.primary}>
            <Icon name="calendar" /> Book this service
          </a>
          <a
            href={whatsappLink(`Hello, I'd like to know more about ${service.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={btn.whatsapp}
          >
            <Icon name="whatsapp" /> Ask on WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-14 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-xl shadow-forest/10">
              <Art name={service.art} tone="sage" label={`${service.name} illustration`} />
            </div>

            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {service.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">What we do</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 rounded-2xl border border-sand bg-paper p-4 text-[0.95rem] text-forest">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-copper-bright/25 text-copper-deep">
                      <Icon name="check" className="size-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">Good for</h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {service.goodFor.map((g) => (
                  <li key={g} className="rounded-full bg-forest px-4 py-2 text-sm font-medium text-ivory">{g}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-weave p-8 text-ivory sm:p-10">
              <h2 className="font-display text-2xl font-semibold">How it works</h2>
              <ol className="mt-6 grid gap-6 sm:grid-cols-2">
                {[
                  ['Book', 'Call, WhatsApp or use the form.'],
                  ['Measure', 'We visit you, or you visit our HSR Layout workshop.'],
                  ['Stitch', 'Cut and stitched by experienced hands.'],
                  ['Deliver', 'Trial, finishing and delivery to your door.'],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4">
                    <span className="font-display text-3xl font-semibold text-copper-bright">{i + 1}</span>
                    <span>
                      <span className="block font-semibold">{t}</span>
                      <span className="text-sm text-ivory/65">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {service.faqs.length > 0 && (
              <div>
                <h2 className="mb-6 font-display text-2xl font-semibold text-forest sm:text-3xl">Frequently asked questions</h2>
                <FaqAccordion items={service.faqs} />
              </div>
            )}
          </div>

          <aside id="book" className="scroll-mt-28 lg:col-span-5">
            <div className="space-y-5 lg:sticky lg:top-28">
              <ContactForm defaultService={service.name} title={`Book: ${service.name}`} />
              <div className="flex items-center gap-4 rounded-2xl border border-sand bg-paper p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest text-copper-bright">
                  <Icon name="phone" />
                </span>
                <div className="text-sm">
                  <p className="text-muted">Prefer to talk?</p>
                  <a href={`tel:${site.phone.tel}`} className="font-display text-xl font-semibold text-forest hover:text-copper-deep">
                    {site.phone.display}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-sand bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">You may also need</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((s) => (
              <Link key={s.slug} href={serviceHref(s)} className="group flex items-start gap-4 rounded-2xl border border-sand bg-ivory p-6 transition hover:border-copper/50">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-paper text-copper-deep ring-1 ring-sand">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold text-forest group-hover:text-copper-deep">{s.name}</span>
                  <span className="mt-1 block text-sm text-muted">{s.short}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
