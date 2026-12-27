import Link from 'next/link';
import Icon from './Icon';
import { site, whatsappLink } from '@/lib/site';

/** Sticky Call / WhatsApp / Book bar on phones, floating WhatsApp button on desktop. */
export default function QuickActions() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-sand bg-paper/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(15,59,46,0.08)] backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
          <a href={`tel:${site.phone.tel}`} className="flex flex-col items-center gap-1 rounded-xl py-2 text-forest active:bg-sand">
            <Icon name="phone" className="size-5 text-copper-deep" /> Call
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 rounded-xl py-2 text-forest active:bg-sand"
          >
            <Icon name="whatsapp" className="size-5 text-[#1f9d55]" /> WhatsApp
          </a>
          <Link href="/contact" className="flex flex-col items-center gap-1 rounded-xl bg-forest py-2 text-ivory">
            <Icon name="calendar" className="size-5 text-copper-bright" /> Book visit
          </Link>
        </div>
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden items-center gap-2 rounded-full bg-[#1f9d55] py-3 pr-5 pl-4 font-semibold text-white shadow-xl shadow-[#1f9d55]/30 transition hover:-translate-y-0.5 lg:flex"
      >
        <Icon name="whatsapp" className="size-6" /> Chat with us
      </a>
    </>
  );
}
