import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from './Icon';
import { site, whatsappLink } from '@/lib/site';

export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-ivory shadow-lg shadow-forest/15 transition hover:-translate-y-0.5 hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper',
  gold:
    'inline-flex items-center justify-center gap-2 rounded-full bg-copper-bright px-6 py-3.5 text-sm font-semibold text-forest shadow-lg shadow-copper/25 transition hover:-translate-y-0.5 hover:bg-copper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper',
  outline:
    'inline-flex items-center justify-center gap-2 rounded-full border border-forest/15 bg-paper/70 px-6 py-3.5 text-sm font-semibold text-forest transition hover:-translate-y-0.5 hover:border-copper hover:text-copper-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper',
  whatsapp:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1f9d55]/20 transition hover:-translate-y-0.5 hover:bg-[#178246] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper',
};

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.22em] ${light ? 'text-copper-bright' : 'text-copper-deep'}`}
    >
      <span className="stitch w-8 text-current" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl space-y-4 ${center ? 'mx-auto text-center' : ''}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.8rem] ${light ? 'text-ivory' : 'text-forest'}`}
      >
        {title}
      </h2>
      {lead && <p className={`text-base leading-relaxed sm:text-lg ${light ? 'text-ivory/70' : 'text-muted'}`}>{lead}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { name: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-sand bg-paper pt-32 pb-14 sm:pt-40 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[32rem] rounded-full bg-copper-bright/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-copper-deep">
                Home
              </Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.name} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-copper-deep">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-forest">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl space-y-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-forest sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {lead && <p className="max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title = 'Need something stitched or altered?',
  lead = `Book a home visit or call us. We are open ${site.hours.label}.`,
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="bg-weave relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20">
        <div aria-hidden="true" className="tape absolute inset-x-0 top-0 opacity-90" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-copper/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl space-y-6">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-ivory sm:text-5xl">{title}</h2>
          <p className="text-base text-ivory/70 sm:text-lg">{lead}</p>
          <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
            <Link href="/contact" className={btn.gold}>
              <Icon name="calendar" /> Book a home visit
            </Link>
            <a href={`tel:${site.phone.tel}`} className={`${btn.outline} border-ivory/20 bg-transparent text-ivory hover:text-copper-bright`}>
              <Icon name="phone" /> {site.phone.display}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btn.whatsapp}>
              <Icon name="whatsapp" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
