import type { Metadata } from 'next';
import Art from '@/components/Art';
import Link from 'next/link';
import Icon, { type IconName } from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { CtaBand, PageHero, SectionHeading, btn } from '@/components/ui';
import { breadcrumbSchema } from '@/lib/schema';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Our Story – Family-Run Gents Tailor in HSR Layout',
  description: `Meet New Sag Door Step Tailor: a family-run gents tailor in HSR Layout, Bengaluru with ${site.yearsExperience}+ years of experience in stitching, alterations and uniforms.`,
  alternates: { canonical: '/about' },
};

const values: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'ruler',
    title: 'Measure twice, cut once',
    text: 'The oldest rule in tailoring is still the most important. Careful measurement is where every good fit begins.',
  },
  {
    icon: 'check',
    title: 'Honest advice',
    text: 'If an alteration won’t look right, or you need less fabric than you thought, we will tell you.',
  },
  {
    icon: 'clock',
    title: 'On time, every time',
    text: 'We give realistic dates and keep them — especially when there is a wedding, interview or school term involved.',
  },
  {
    icon: 'home',
    title: 'Service that comes to you',
    text: 'Doorstep measurement and delivery, because good tailoring should fit into your life, not the other way round.',
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Our Story', path: '/about' }])} />
      <PageHero
        eyebrow="Our story"
        title={<>{site.yearsExperience}+ years of craft. <span className="text-copper-gradient">One family.</span></>}
        lead="New Sag Door Step Tailor is a family-run tailoring shop in HSR Layout, Bengaluru."
        crumbs={[{ name: 'Our Story' }]}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl shadow-forest/15">
              <Art name="machine" tone="peach" label="Illustration of a sewing machine" />
            </div>
            <div aria-hidden="true" className="tape absolute -bottom-3 left-8 w-2/3 rounded-sm shadow-lg" />
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-muted">
            <SectionHeading eyebrow="Where it started" title="A skill learned by hand, used for a lifetime." />
            <p>
              For more than {site.yearsExperience} years, our master tailor has measured, cut and stitched clothes for the people
              of Bengaluru — office shirts and trousers, wedding suits, school uniforms, and countless alterations that gave
              favourite garments a second life.
            </p>
            <p>
              That work built a home, educated children and earned the trust of families who return year after year. Today the
              business continues as a family, with the same standards — and one modern addition: we come to your doorstep.
            </p>
            <p>
              From our workshop in 7th Sector, HSR Layout, we serve individual customers as
              well as schools, hospitals and hotels that need uniforms stitched consistently and delivered on time.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-sand bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading center eyebrow="What we believe" title="What we promise every customer" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl border border-sand bg-ivory p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-forest text-copper-bright">
                  <Icon name={v.icon} className="size-6" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-forest">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-3">
          {[
            { k: `${site.yearsExperience}+`, v: 'Years of tailoring experience' },
            { k: 'Mon–Sat', v: 'Open six days, 9 AM to 8 PM' },
            { k: 'Doorstep', v: 'Measurement, pickup & delivery across Bengaluru' },
          ].map((s) => (
            <div key={s.v} className="border-t-2 border-copper pt-6">
              <p className="font-display text-5xl font-semibold text-forest">{s.k}</p>
              <p className="mt-2 text-muted">{s.v}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 px-5 sm:flex-row sm:px-8">
          <Link href="/services" className={btn.primary}>
            See our services <Icon name="arrow" className="size-4" />
          </Link>
          <Link href="/uniforms" className={btn.outline}>
            Uniforms for institutions
          </Link>
        </div>
      </section>

      <CtaBand title="Let us stitch something for you." />
    </>
  );
}
