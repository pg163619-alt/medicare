import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Baby,
  CheckCircle2,
  Cross,
  FileCheck2,
  HeartPulse,
  MessageCircle,
  Phone,
  Pill,
  Search,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useRouter } from '../context/RouterContext';
import { CATEGORIES, CategoryInfo, PRODUCTS } from '../data/catalog';
import { buildWhatsAppLink, PHARMACY_CONFIG } from '../data/pharmacyConfig';

function CategoryIcon({ motif }: { motif: CategoryInfo['svgMotif'] }) {
  const cls = 'h-5 w-5 text-emerald-700';
  switch (motif) {
    case 'rx':
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case 'otc':
      return <Pill className={cls} aria-hidden="true" />;
    case 'vitamins':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'personal':
      return <ShieldPlus className={cls} aria-hidden="true" />;
    case 'baby':
      return <Baby className={cls} aria-hidden="true" />;
    case 'firstaid':
      return <Cross className={cls} aria-hidden="true" />;
    case 'device':
      return <Activity className={cls} aria-hidden="true" />;
    case 'skincare':
      return <HeartPulse className={cls} aria-hidden="true" />;
  }
}

export function HomePage() {
  const { navigate } = useRouter();
  const [heroQuery, setHeroQuery] = useState('');
  const [feedbackAspect, setFeedbackAspect] = useState('Pharmacist Guidance');
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const popularProducts = PRODUCTS.filter((p) => p.popular).slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    if (trimmed) {
      navigate(`/shop.html?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop.html');
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackNote.trim()) return;
    setFeedbackSent(true);
    setFeedbackName('');
    setFeedbackNote('');
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-sky-50/70 via-white to-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16 lg:px-8">
          {/* Left Content Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-emerald-700">
              Registered Retail Pharmacy · Bengaluru
            </p>

            <h1
              className="mt-3 max-w-xl font-display font-bold tracking-tight text-slate-900"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.12, textWrap: 'balance' }}
            >
              Your Health, Our Priority.
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              Trusted Medicines and Healthcare Products at Your Convenience.
            </p>

            {/* Functional Search Bar */}
            <form onSubmit={handleHeroSearch} className="mt-7 max-w-xl" role="search">
              <label htmlFor="hero-medicine-search" className="sr-only">
                Search medicines, vitamins, skincare, or healthcare devices
              </label>
              <div className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-600/15 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center gap-2.5 px-3">
                  <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  <input
                    id="hero-medicine-search"
                    type="search"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search medicines, vitamins, BP monitors, skin care..."
                    className="min-h-[40px] w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[42px] shrink-0 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-slate-900"
                >
                  Search Catalog
                </button>
              </div>
            </form>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="/shop.html"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/shop.html');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/contact.html"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact.html');
                }}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Contact Us
              </a>

              <a
                href="/services.html#prescription-review"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/services.html#prescription-review');
                }}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap px-3 py-2 text-sm font-medium text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900"
              >
                Submit Prescription for Rx Review
              </a>
            </div>
          </div>

          {/* Right Hero Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-96 lg:h-full lg:min-h-[400px]">
              <img
                src="/src/assets/images/hero_pharmacy_store_1796545336010.jpg"
                alt="Bright modern clinical interior of MediCare Pharmacy with organized medicine shelves and prescription desk"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories (8 Required Categories) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Healthcare Categories
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Browse over-the-counter essentials, wellness care, and pharmacist-reviewed prescription categories.
            </p>
          </div>
          <a
            href="/shop.html"
            onClick={(e) => {
              e.preventDefault();
              navigate('/shop.html');
            }}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <a
              key={category.slug}
              href={`/shop.html?category=${category.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/shop.html?category=${category.slug}`);
              }}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 transition-colors group-hover:bg-emerald-100">
                  <CategoryIcon motif={category.svgMotif} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900 group-hover:text-emerald-700">
                  {category.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {category.shortDescription}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium">
                <span className={category.requiresPrescriptionNote ? 'text-sky-700' : 'text-slate-500'}>
                  {category.requiresPrescriptionNote ? 'Valid Rx Required' : 'Explore products'}
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Popular Healthcare Products */}
      <section className="border-y border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Popular Healthcare Products
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Demo OTC wellness items, diagnostic devices, and daily care products priced in Indian Rupees (₹).
              </p>
            </div>
            <a
              href="/shop.html"
              onClick={(e) => {
                e.preventDefault();
                navigate('/shop.html');
              }}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              <span>View All Demo Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us + Customer Support */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Why Choose Us */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Why Choose MediCare Pharmacy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Built around patient safety, regulatory compliance, and attentive local care.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="border-t border-slate-100 pt-4">
                <p className="font-mono-tabular text-xs font-medium text-emerald-700">01.</p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
                  Pharmacist-Led Verification
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Every Schedule H and H1 prescription enquiry is reviewed by a registered pharmacist before dispensing.
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="font-mono-tabular text-xs font-medium text-emerald-700">02.</p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
                  Verified Sourcing & Cold Chain
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Medicines are procured strictly from authorized distributors with batch traceability and monitored storage.
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="font-mono-tabular text-xs font-medium text-emerald-700">03.</p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
                  Transparent INR Pricing
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Clear Indian Rupee (₹) pack rates, GST-compliant billing at the counter, and zero hidden charges.
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="font-mono-tabular text-xs font-medium text-emerald-700">04.</p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
                  Local Neighbourhood Support
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Check medicine availability by phone or WhatsApp before visiting, or enquire about local delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Customer Support Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-sky-200 bg-sky-50/60 p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900">
                Customer & Prescription Support
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                Need to check stock for an urgent prescription, ask about a healthcare device, or
                coordinate local pickup? Speak directly with our pharmacy desk.
              </p>

              <div className="mt-6 space-y-2 border-t border-sky-200/80 pt-5 text-sm text-slate-700">
                {PHARMACY_CONFIG.openingHours.map((slot) => (
                  <div key={slot.days} className="flex items-center justify-between gap-4">
                    <span className="font-medium text-slate-900">{slot.days}</span>
                    <span className="font-mono-tabular text-slate-700">{slot.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={buildWhatsAppLink(
                  'Hello MediCare Pharmacy, I have a medicine availability enquiry.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PHARMACY_CONFIG.phoneHref}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Call Store</span>
                </a>
                <a
                  href="/services.html"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services.html');
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50"
                >
                  Rx Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Honest Customer Feedback Section (No Fabricated Testimonials) */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 sm:p-9">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Customer Feedback & Care Suggestions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We believe in transparent healthcare communication and do not publish fabricated
                reviews. Share your visit experience or product suggestions directly with our
                pharmacist team.
              </p>
            </div>

            {feedbackSent ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Thank you for your feedback.</p>
                    <p className="mt-1 text-emerald-800">
                      Your note regarding {feedbackAspect} has been recorded for our pharmacy desk review.
                    </p>
                    <button
                      type="button"
                      onClick={() => setFeedbackSent(false)}
                      className="mt-3 text-xs font-semibold underline underline-offset-2"
                    >
                      Submit another note
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="mt-6 space-y-4">
                <div>
                  <span className="block text-xs font-semibold text-slate-700">
                    Area of Experience
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      'Pharmacist Guidance',
                      'Product Availability',
                      'Billing & Transparency',
                      'Website Experience',
                    ].map((aspect) => (
                      <button
                        key={aspect}
                        type="button"
                        onClick={() => setFeedbackAspect(aspect)}
                        className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          feedbackAspect === aspect
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {aspect}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fb-name" className="block text-xs font-semibold text-slate-700">
                      Your Name (Optional)
                    </label>
                    <input
                      id="fb-name"
                      type="text"
                      value={feedbackName}
                      onChange={(e) => setFeedbackName(e.target.value)}
                      placeholder="e.g., Ananya Rao"
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="fb-note" className="block text-xs font-semibold text-slate-700">
                      Your Feedback or Suggestion <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="fb-note"
                      type="text"
                      required
                      value={feedbackNote}
                      onChange={(e) => setFeedbackNote(e.target.value)}
                      placeholder="Share how we can serve you better..."
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="min-h-[42px] rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    Send Feedback
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
