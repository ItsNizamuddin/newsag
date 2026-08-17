'use client';

import React, { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'How does the doorstep tailor service work?',
    answer: 'You book an appointment online via our contact page. A master tailor arrives at your residence or office with fabric sample books, measures your body proportions, and records your style preferences. After stitching, we bring the suit back for a final fitting trial.',
  },
  {
    question: 'How long does it take to tailor a custom suit?',
    answer: 'Standard bespoke crafting takes between 10 to 14 business days. We also offer an express tailoring service for weddings and urgent events delivered in 5 to 7 days upon request.',
  },
  {
    question: 'What if my suit needs additional fitting adjustments?',
    answer: 'We provide a 100% Perfect Fit Guarantee. If any adjustments are required during your final doorstep trial, our tailor takes the garment for complimentary adjustments within 30 days of delivery.',
  },
  {
    question: 'Can I choose my own fabric or bring my own material?',
    answer: 'Yes! While we carry over 500+ curated Italian and British wool swatches, you are also welcome to provide your own fabric, and our master tailors will craft it into a bespoke masterpiece.',
  },
];

interface FaqAccordionProps {
  items?: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps = {}) {
  const list = items || faqs;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {list.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm transition-all hover:border-[#B8860B]/40 hover:shadow-md"
          >
            <button
              onClick={() => toggle(idx)}
              className="w-full px-6 py-5 flex items-center justify-between text-left font-serif font-bold text-slate-900 text-base sm:text-lg focus:outline-none"
            >
              <span>{faq.question}</span>
              <span className={`text-[#B8860B] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
