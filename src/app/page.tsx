import type { Metadata } from 'next';
import Link from 'next/link';
import Art from '@/components/Art';
import FaqAccordion from '@/components/FaqAccordion';
import Icon, { type IconName } from '@/components/Icon';
import JsonLd from '@/components/JsonLd';
import { CtaBand, Eyebrow, SectionHeading, btn } from '@/components/ui';
import { generalFaqs, site, whatsappLink } from '@/lib/site';
import { priceLabel, services, serviceHref } from '@/lib/services';
import { faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: 'calendar', title: 'Book a visit', text: 'Call us, send a WhatsApp message or fill the form.' },
  { icon: 'ruler', title: 'We measure at home', text: 'Our tailor comes to your home and takes your measurements.' },
  { icon: 'scissors', title: 'We stitch it', text: 'Your clothes are stitched in our shop in HSR Layout.' },
  { icon: 'home', title: 'We deliver it', text: 'We bring the clothes back, check the fit, and fix anything needed.' },
];

const reasons: { icon: IconName; title: string; text: string }[] = [
  { icon: 'ruler', title: 'Perfect fit', text: 'Clothes are stitched to your measurements, not a standard size.' },
  { icon: 'shirt', title: 'Bring your own cloth', text: 'Give us your fabric. We tell you exactly how much to buy.' },
  { icon: 'clock', title: 'Ready on time', text: 'We give you a clear date and keep it — even for weddings.' },
  { icon: 'shield', title: 'Free fitting changes', text: 'Not happy with the fit? We fix it free within 30 days.' },
  { icon: 'check', title: 'We save your size', text: 'Next time, just call or WhatsApp us to place an order.' },
  { icon: 'home', title: 'Trusted local shop', text: `A family business in HSR Layout for ${site.yearsExperience}+ years.` },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-paper pt-28 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute -top-48 -right-48 size-[40rem] rounded-full bg-sage/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-40 size-[28rem] rounded-full bg-copper-bright/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-7 lg:col-span-6">
            <Eyebrow>Tailor in HSR Layout, Bengaluru</Eyebrow>
            <h1 className="font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance text-forest sm:text-6xl lg:text-[4.2rem]">
              Expert tailoring, <span className="text-copper-gradient">right at your home.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Shirts, pants, suits, alterations and uniforms. We come to your home to take measurements, stitch your clothes,
              and deliver them back to you.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={btn.primary}>
                <Icon name="calendar" /> Book a home visit
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn.whatsapp}>
                <Icon name="whatsapp" /> WhatsApp us
              </a>
            </div>
            <ul className="flex flex-col gap-2.5 pt-2 text-sm font-medium text-forest sm:flex-row sm:flex-wrap sm:gap-x-6">
              {[`${site.yearsExperience}+ years experience`, 'Open Monday to Saturday', 'Free fitting changes for 30 days'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid size-5 place-items-center rounded-full bg-forest text-copper-bright">
                    <Icon name="check" className="size-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative ml-auto aspect-square w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-forest/15 sm:w-[78%]">
              <Art name="machine" tone="sage" label="Illustration of a sewing machine stitching fabric" />
            </div>
            <div className="absolute bottom-[-5%] left-0 hidden aspect-square w-[44%] sm:block overflow-hidden rounded-[1.5rem] border-[6px] border-paper shadow-xl sm:w-[40%]">
              <Art name="doorstep" tone="peach" label="Illustration of a home door with a measuring tape" />
            </div>
            <div className="absolute top-8 left-0 hidden max-w-[15rem] sm:block rounded-2xl border border-sand bg-paper/95 p-4 shadow-xl backdrop-blur">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-copper-deep uppercase">
                <Icon name="home" className="size-4" /> Home visits
              </p>
              <p className="mt-1.5 text-sm leading-snug text-forest">HSR Layout, Koramangala, BTM, Bellandur &amp; nearby</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service ticker */}
      <div className="overflow-hidden bg-forest py-4 text-ivory" aria-hidden="true">
        <div className="animate-marquee flex w-max gap-10 font-display text-lg whitespace-nowrap italic sm:text-xl">
          {[...services, ...services].map((s, i) => (
            <span key={i} className="flex items-center gap-10">
              {s.name}
              <span className="text-copper-bright not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="py-20 sm:py-28" id="services">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our services"
              title="What we stitch for you"
              lead="From a small alteration to a wedding suit or uniforms for a whole school."
            />
            <Link href="/services" className={`${btn.outline} self-start md:self-auto`}>
              All services <Icon name="arrow" className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={serviceHref(s)}
                className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-paper transition hover:-translate-y-1 hover:border-copper/50 hover:shadow-xl hover:shadow-forest/5"
              >
                <div className="relative h-48 overflow-hidden">
                  <Art
                    name={s.art}
                    tone={(['sand', 'sage', 'peach'] as const)[i % 3]}
                    label={`${s.name} illustration`}
                    className="transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-semibold text-forest">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.short}</p>
                  {s.startingPrice && (
                  <p className="mt-3 text-sm font-semibold text-forest">
                    {priceLabel(s.startingPrice)}
                    <span className="mt-0.5 block text-xs font-normal text-muted">{s.startingPrice.note}</span>
                  </p>
                )}
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-copper-deep">
                    Know more <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-weave py-20 text-ivory sm:py-28" id="doorstep">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            light
            center
            eyebrow="How it works"
            title="No need to visit the shop. We come to you."
            lead="Four simple steps — from booking to delivery."
          />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <span aria-hidden="true" className="stitch absolute top-7 right-[12%] left-[12%] hidden text-copper-bright/50 md:block" />
            {steps.map((step, i) => (
              <li key={step.title} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-copper-bright text-forest ring-8 ring-forest">
                  <Icon name={step.icon} className="size-6" />
                </span>
                <p className="mt-5 text-xs font-bold tracking-[0.2em] text-copper-bright uppercase">Step {i + 1}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-ivory">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-60 text-sm leading-relaxed text-ivory/70">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 text-center">
            <Link href="/contact" className={btn.gold}>
              Book a home visit <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-[2rem] shadow-2xl shadow-forest/15">
              <Art name="tools" tone="peach" label="Illustration of thread spools, scissors, pincushion and measuring tape" />
            </div>
            <div className="absolute -right-2 bottom-8 rounded-2xl bg-forest px-6 py-5 text-ivory shadow-xl sm:right-6">
              <p className="font-display text-4xl font-semibold text-copper-bright">{site.yearsExperience}+</p>
              <p className="text-xs tracking-wider text-ivory/75 uppercase">years of tailoring</p>
            </div>
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            <SectionHeading
              eyebrow="Our story"
              title={`${site.yearsExperience}+ years of tailoring, now at your doorstep`}
              lead={`We are a family-run tailoring shop in HSR Layout. For more than ${site.yearsExperience} years, we have stitched clothes for families, schools, hospitals and hotels in Bengaluru.`}
            />
            <p className="border-l-2 border-copper pl-5 font-display text-xl leading-snug text-forest italic sm:text-2xl">
              We take care with every stitch, so your clothes fit well and last long.
            </p>
            <Link href="/about" className={btn.outline}>
              Read our story <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="border-y border-sand bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading center eyebrow="Why choose us" title="Why customers trust us" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-sand bg-sand sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="bg-paper p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-sage/35 text-forest">
                  <Icon name={r.icon} className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-forest">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Uniforms */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid overflow-hidden rounded-[2rem] border border-sand bg-paper lg:grid-cols-2">
            <div className="space-y-6 p-8 sm:p-12 lg:p-16">
              <SectionHeading
                eyebrow="Bulk orders"
                title="Uniforms for schools, hospitals & hotels"
                lead="We stitch uniforms in bulk. We come to your school or office to take everyone's measurements, and deliver on time."
              />
              <ul className="grid gap-3 text-sm text-forest sm:grid-cols-2">
                {['School uniforms & blazers', 'Doctor coats & scrubs', 'Hotel & chef uniforms', 'Office staff uniforms'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Icon name="check" className="size-4 text-copper" /> {t}
                  </li>
                ))}
              </ul>
              <Link href="/uniforms" className={btn.primary}>
                See uniform services <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            <div className="grid min-h-80 grid-cols-2">
              <div className="relative">
                <Art name="blazer" tone="sage" label="Illustration of a school blazer with crest" />
              </div>
              <div className="relative">
                <Art name="coat" tone="peach" label="Illustration of a doctor's coat with stethoscope" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <SectionHeading
            center
            eyebrow="Areas we cover"
            title="We visit homes in these areas"
            lead={<>Our shop is in HSR Layout. Live somewhere else in Bengaluru? <a href={`tel:${site.phone.tel}`} className="font-semibold text-copper-deep underline underline-offset-4">Call us</a> and we will try to come.</>}
          />
          <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
            {site.areas.map((a) => (
              <li key={a} className="flex items-center gap-1.5 rounded-full border border-sand bg-paper px-4 py-2 text-sm font-medium text-forest">
                <Icon name="pin" className="size-3.5 text-copper" /> {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-sand bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Questions"
              title="Common questions"
              lead={<>Have another question? WhatsApp us on {site.whatsapp.display}.</>}
            />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={generalFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
