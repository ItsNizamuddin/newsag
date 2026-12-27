import Link from 'next/link';
import Logo from './Logo';
import Icon from './Icon';
import { site, whatsappLink } from '@/lib/site';
import { services, serviceHref } from '@/lib/services';

export default function Footer() {
  return (
    <footer className="bg-weave relative pb-24 text-ivory/70 lg:pb-0">
      <div aria-hidden="true" className="tape opacity-90" />
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="New Sag Door Step Tailor – home">
            <Logo light />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed">
              A family-run gents tailor in HSR Layout with {site.yearsExperience}+ years of experience. Stitching, alterations
              and uniforms — with doorstep measurement and delivery across Bengaluru.
            </p>
            <div className="flex gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="grid size-11 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-[#1f9d55]"
              >
                <Icon name="whatsapp" />
              </a>
              <a
                href={`tel:${site.phone.tel}`}
                aria-label="Call us"
                className="grid size-11 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-copper"
              >
                <Icon name="phone" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email us"
                className="grid size-11 place-items-center rounded-full bg-ivory/10 text-ivory transition hover:bg-copper"
              >
                <Icon name="mail" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-5 font-display text-lg font-semibold text-ivory">Services</h2>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s)} className="transition hover:text-copper-bright">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-5 font-display text-lg font-semibold text-ivory">Company</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-copper-bright">Our Story</Link></li>
              <li><Link href="/services" className="hover:text-copper-bright">All Services</Link></li>
              <li><Link href="/uniforms" className="hover:text-copper-bright">Institutional Uniforms</Link></li>
              <li><Link href="/contact" className="hover:text-copper-bright">Contact &amp; Booking</Link></li>
              <li><Link href="/privacy" className="hover:text-copper-bright">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-copper-bright">Terms &amp; Conditions</Link></li>
              <li><Link href="/refund-policy" className="hover:text-copper-bright">Fitting &amp; Refund Policy</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-5 font-display text-lg font-semibold text-ivory">Visit the workshop</h2>
            <address className="space-y-4 text-sm not-italic">
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-copper-bright">
                <Icon name="pin" className="mt-0.5 size-4 shrink-0 text-copper-bright" />
                <span>{site.fullAddress}</span>
              </a>
              <p className="flex gap-3">
                <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-copper-bright" />
                <span>
                  <a href={`tel:${site.phone.tel}`} className="font-semibold text-ivory hover:text-copper-bright">{site.phone.display}</a>
                  <br />
                  <a href={`tel:${site.phoneAlt.tel}`} className="hover:text-copper-bright">{site.phoneAlt.display}</a>
                </span>
              </p>
              <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-copper-bright">
                <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-copper-bright" />
                {site.email}
              </a>
              <p className="flex gap-3">
                <Icon name="clock" className="mt-0.5 size-4 shrink-0 text-copper-bright" />
                {site.hours.label}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Gents tailor · HSR Layout · Bengaluru</p>
        </div>
      </div>
    </footer>
  );
}
