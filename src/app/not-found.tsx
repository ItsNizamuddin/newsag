import Link from 'next/link';
import Icon from '@/components/Icon';
import { btn } from '@/components/ui';
import { site } from '@/lib/site';

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pt-32 pb-20 text-center">
      <div className="max-w-lg space-y-6">
        <p className="font-display text-8xl font-semibold text-copper-gradient">404</p>
        <h1 className="font-display text-3xl font-semibold text-forest sm:text-4xl">This page has come unstitched.</h1>
        <p className="text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={btn.primary}>Back to home</Link>
          <a href={`tel:${site.phone.tel}`} className={btn.outline}>
            <Icon name="phone" /> {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
