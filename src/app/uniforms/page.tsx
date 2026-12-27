import type { Metadata } from 'next';
import Art, { type ArtName } from '@/components/Art';
import ContactForm from '@/components/ContactForm';
import FaqAccordion from '@/components/FaqAccordion';
import Icon, { type IconName } from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { CtaBand, PageHero, SectionHeading, btn } from '@/components/ui';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { site, type Faq } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Uniform Tailoring in Bengaluru – Schools, Hospitals, Hotels & Corporate',
  description:
    'Bulk uniform stitching in Bengaluru for schools, colleges, hospitals, hotels and offices. Group sizing at your premises, consistent quality and on-time delivery. Call +91 78999 66494.',
  alternates: { canonical: '/uniforms' },
};

const UNIFORM_SERVICE = 'Uniforms for Schools, Hospitals & Hotels';

const sectors: { title: string; art: ArtName; text: string; items: string[] }[] = [
  {
    title: 'Schools',
    art: 'blazer',
    text: 'Durable, comfortable uniforms that survive daily wear and repeated washing while staying neat.',
    items: ['Blazers & crested jackets', 'Shirts, trousers, skirts & pinafores', 'PE and sports wear', 'Sweaters & winter wear'],
  },
  {
    title: 'Hospitals & clinics',
    art: 'coat',
    text: 'Practical, hygienic medical wear in breathable fabrics that hold up to frequent laundering.',
    items: ['Doctor and lab coats', 'Scrubs & OT wear', 'Nurse uniforms', 'Support staff uniforms'],
  },
  {
    title: 'Hotels & hospitality',
    art: 'chef',
    text: 'Smart, comfortable uniforms for front office, kitchen and service teams that represent your brand.',
    items: ['Front office suits & blazers', 'Chef coats & aprons', 'Waistcoats for service staff', 'Housekeeping uniforms'],
  },
  {
    title: 'Colleges & corporate',
    art: 'corporate',
    text: 'Professional uniforms for colleges, offices, security and support teams — with logo embroidery if required.',
    items: ['Departmental blazers', 'Office shirts & trousers', 'Security & facility staff wear', 'Logo embroidery'],
  },
];

const process: { icon: IconName; title: string; text: string }[] = [
  { icon: 'calendar', title: 'Tell us your requirement', text: 'Garments, quantities, fabric preference and your deadline.' },
  { icon: 'ruler', title: 'Group sizing on site', text: 'We visit your school, hospital or office to measure staff or students.' },
  { icon: 'scissors', title: 'Sample & production', text: 'A sample for approval, then stitching to a consistent standard.' },
  { icon: 'home', title: 'Delivery on schedule', text: 'Delivered to your premises before term start or launch date.' },
];

const uniformFaqs: Faq[] = [
  {
    question: 'Is there a minimum order quantity?',
    answer: 'Tell us your quantities and we will advise. We handle everything from small staff teams to full-school orders.',
  },
  {
    question: 'Can you measure everyone at our premises?',
    answer: 'Yes. We arrange group sizing sessions at your school, hospital, hotel or office at a time that suits you.',
  },
  {
    question: 'Do you supply the fabric?',
    answer: 'We can help source suitable fabric, or stitch with fabric supplied by your institution or vendor.',
  },
  {
    question: 'Can we order more later?',
    answer: 'Yes. Sizes and specifications are recorded, so top-up orders for new joiners or students match the original batch.',
  },
];

export default function UniformsPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: 'Uniform Tailoring', description: metadata.description as string, path: '/uniforms' }),
          breadcrumbSchema([{ name: 'Uniforms', path: '/uniforms' }]),
          faqSchema(uniformFaqs),
        ]}
      />
      <PageHero
        eyebrow="For institutions"
        title={<>Uniforms that stay neat, <span className="text-copper-gradient">day after day.</span></>}
        lead="Bulk uniform tailoring for schools, colleges, hospitals, hotels and offices across Bengaluru, with on-site sizing and dependable delivery."
        crumbs={[{ name: 'Uniforms' }]}
      >
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <a href="#quote" className={btn.primary}>
            <Icon name="calendar" /> Request a quote
          </a>
          <a href={`tel:${site.phone.tel}`} className={btn.outline}>
            <Icon name="phone" /> {site.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Sectors" title="Who we stitch for" />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {sectors.map((s, i) => (
              <article key={s.title} className="overflow-hidden rounded-3xl border border-sand bg-paper">
                <div className="relative h-56 overflow-hidden sm:h-64">
                  <Art name={s.art} tone={i % 3 === 0 ? 'sage' : 'peach'} label={`${s.title} uniform illustration`} />
                </div>
                <div className="p-7 sm:p-8">
                  <h3 className="font-display text-2xl font-semibold text-forest">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-forest">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-copper" /> {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-weave py-16 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading light eyebrow="How bulk orders work" title="A simple process, managed end to end." />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="rounded-3xl border border-ivory/10 bg-ivory/5 p-7">
                <div className="flex items-center justify-between">
                  <Icon name={p.icon} className="size-7 text-copper-bright" />
                  <span className="font-display text-4xl font-semibold text-ivory/15">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/65">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="quote" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="Get a quote"
              title="Tell us what your institution needs."
              lead="Share the garments, approximate quantities and your deadline. We will call you to discuss fabric, samples and pricing."
            />
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 rounded-2xl border border-sand bg-paper p-4">
                <Icon name="phone" className="size-5 text-copper" />
                <a href={`tel:${site.phone.tel}`} className="font-semibold text-forest">{site.phone.display}</a>
                <span className="text-muted">/</span>
                <a href={`tel:${site.phoneAlt.tel}`} className="font-semibold text-forest">{site.phoneAlt.display}</a>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-sand bg-paper p-4">
                <Icon name="mail" className="size-5 text-copper" />
                <a href={`mailto:${site.email}`} className="font-semibold text-forest">{site.email}</a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <ContactForm defaultService={UNIFORM_SERVICE} title="Request a uniform quote" />
          </div>
        </div>
      </section>

      <section className="border-t border-sand bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="Uniform FAQs" />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={uniformFaqs} />
          </div>
        </div>
      </section>

      <CtaBand title="Planning uniforms for next term?" lead="Talk to us early — on-site sizing and samples take a little time, and we want you ready before day one." />
    </>
  );
}
