import type { Faq } from '@/lib/site';

// Native <details>: works without JavaScript and keeps every answer in the HTML for search engines.
export default function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-sand overflow-hidden rounded-3xl border border-sand bg-paper">
      {items.map((faq, idx) => (
        <details key={faq.question} className="group" open={idx === 0}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 px-6 py-5 text-left transition hover:bg-ivory sm:px-8 sm:py-6">
            <h3 className="font-display text-lg font-semibold text-forest sm:text-xl">{faq.question}</h3>
            <span
              aria-hidden="true"
              className="faq-icon mt-1 grid size-7 shrink-0 place-items-center rounded-full border border-copper/40 text-copper-deep transition-transform duration-300"
            >
              +
            </span>
          </summary>
          <p className="px-6 pb-6 text-[0.95rem] leading-relaxed text-muted sm:px-8">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
