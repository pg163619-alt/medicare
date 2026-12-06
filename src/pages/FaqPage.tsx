import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { FaqItem, FAQS } from '../data/faqs';
import { buildWhatsAppLink } from '../data/pharmacyConfig';

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Prescriptions & Law',
  'Orders & Delivery',
  'Quality & Storage',
  'General Care',
];

export function FaqPage() {
  const { navigate } = useRouter();
  const [selectedCat, setSelectedCat] = useState<'All' | FaqItem['category']>('All');
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const visibleFaqs =
    selectedCat === 'All' ? FAQS : FAQS.filter((item) => item.category === selectedCat);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold text-emerald-700">Help & Compliance</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Clear answers on Indian prescription regulations, demo catalog orders, storage standards,
          and store support.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="mt-6 flex flex-wrap gap-2">
        {FAQ_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedCat === cat
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="mt-7 space-y-3">
        {visibleFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50/70"
              >
                <div>
                  <span className="block text-[11px] font-medium text-emerald-700">
                    {faq.category}
                  </span>
                  <span className="mt-0.5 block font-display text-base font-semibold text-slate-900">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still Have Questions CTA */}
      <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Need help with a prescription or product question?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Speak directly with our pharmacy desk during business hours.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink('Hello MediCare Pharmacy, I have a question regarding an order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => navigate('/contact.html')}
            className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Contact Page
          </button>
        </div>
      </div>
    </div>
  );
}
