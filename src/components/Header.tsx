'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import { navItems, site, whatsappLink } from '@/lib/site';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar (desktop) */}
      <div
        className={`hidden overflow-hidden bg-forest text-ivory/80 transition-all duration-300 md:block ${scrolled ? 'max-h-0' : 'max-h-10'}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2 text-xs">
          <p className="flex items-center gap-2">
            <Icon name="pin" className="size-3.5 text-copper-bright" /> Shop in HSR Layout, Bengaluru · Home visits available
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Icon name="clock" className="size-3.5 text-copper-bright" /> {site.hours.label}
            </span>
            <a href={`tel:${site.phone.tel}`} className="flex items-center gap-2 font-semibold text-ivory hover:text-copper-bright">
              <Icon name="phone" className="size-3.5 text-copper-bright" /> {site.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`transition-all duration-300 ${scrolled || open ? 'border-b border-sand bg-paper/90 shadow-sm backdrop-blur-xl' : 'bg-transparent'}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-8">
          <Link href="/" className="shrink-0" onClick={() => setOpen(false)} aria-label={`${site.name} – home`}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive(item.href) ? 'bg-forest text-ivory' : 'text-forest/80 hover:bg-sand/60 hover:text-forest'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden rounded-full bg-copper-bright px-5 py-2.5 text-sm font-semibold text-forest shadow-md shadow-copper/20 transition hover:-translate-y-0.5 hover:bg-copper sm:inline-flex"
            >
              Book a visit
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full border border-forest/10 bg-paper text-forest lg:hidden"
            >
              <Icon name={open ? 'close' : 'menu'} className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[66px] bottom-0 overflow-y-auto bg-paper transition-all duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col px-5 pt-4 pb-10">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between border-b border-sand py-4 font-display text-2xl font-semibold ${
                isActive(item.href) ? 'text-copper-deep' : 'text-forest'
              }`}
            >
              {item.label}
              <Icon name="arrow" className="size-5 text-copper" />
            </Link>
          ))}
          <div className="mt-8 grid gap-3">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-forest py-4 font-semibold text-ivory"
            >
              <Icon name="calendar" /> Book a home visit
            </Link>
            <a
              href={`tel:${site.phone.tel}`}
              className="flex items-center justify-center gap-2 rounded-full border border-forest/15 py-4 font-semibold text-forest"
            >
              <Icon name="phone" /> Call {site.phone.display}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#1f9d55] py-4 font-semibold text-white"
            >
              <Icon name="whatsapp" /> Chat on WhatsApp
            </a>
          </div>
          <p className="mt-8 text-center text-sm text-muted">{site.hours.label}</p>
        </nav>
      </div>
    </header>
  );
}
