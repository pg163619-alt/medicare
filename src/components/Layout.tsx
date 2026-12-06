import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  TriangleAlert,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PageSlug, useRouter } from '../context/RouterContext';
import { buildWhatsAppLink, PHARMACY_CONFIG } from '../data/pharmacyConfig';

const NAV_LINKS: Array<{ label: string; slug: PageSlug }> = [
  { label: 'Shop', slug: 'shop.html' },
  { label: 'Services', slug: 'services.html' },
  { label: 'About', slug: 'about.html' },
  { label: 'FAQ', slug: 'faq.html' },
  { label: 'Contact', slug: 'contact.html' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { page, navigate } = useRouter();
  const { totalCount, toast, dismissToast } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(target);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Sticky Top Bar — Strict 3-Zone Single-Row Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark (single-line, no adjacent tags/subtitles) */}
          <a
            href="/index.html"
            onClick={(e) => handleNavClick(e, '/index.html')}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span>MediCare Pharmacy</span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = page === item.slug;
              return (
                <a
                  key={item.slug}
                  href={`/${item.slug}`}
                  onClick={(e) => handleNavClick(e, `/${item.slug}`)}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 ${
                    isActive
                      ? 'text-emerald-700'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-emerald-600 transition-transform duration-150 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (Cart) + Mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href="/cart.html"
              onClick={(e) => handleNavClick(e, '/cart.html')}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Cart</span>
              <span className="font-mono-tabular text-xs opacity-95">({totalCount})</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-600 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              <a
                href="/index.html"
                onClick={(e) => handleNavClick(e, '/index.html')}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                  page === 'index.html'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                Home
              </a>
              {NAV_LINKS.map((item) => (
                <a
                  key={item.slug}
                  href={`/${item.slug}`}
                  onClick={(e) => handleNavClick(e, `/${item.slug}`)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                    page === item.slug
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/cart.html"
                onClick={(e) => handleNavClick(e, '/cart.html')}
                className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium ${
                  page === 'cart.html'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>Shopping Cart</span>
                <span className="font-mono-tabular text-xs">{totalCount} items</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Subtle Toast Notification for Cart / Rx Guard Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-lg"
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          ) : (
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
          )}
          <div className="flex-1 text-sm text-slate-700">
            <p className="font-medium text-slate-900">{toast.message}</p>
            {toast.tone === 'success' ? (
              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  navigate('/cart.html');
                }}
                className="mt-1 text-xs font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                View Shopping Cart
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  navigate('/services.html#prescription-review');
                }}
                className="mt-1 text-xs font-semibold text-sky-700 underline underline-offset-2 hover:text-sky-800"
              >
                Go to Pharmacist Rx Review
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Clinical Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand & Compliance Summary */}
            <div className="md:col-span-5">
              <a
                href="/index.html"
                onClick={(e) => handleNavClick(e, '/index.html')}
                className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-900"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600 text-white">
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
                <span>{PHARMACY_CONFIG.brandName}</span>
              </a>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                {PHARMACY_CONFIG.tagline} Dedicated to genuine formulations, transparent pricing in
                Indian Rupees (₹), and registered pharmacist oversight.
              </p>
              <p className="mt-3 font-mono-tabular text-xs text-slate-500">
                {PHARMACY_CONFIG.licensePlaceholder}
              </p>
            </div>

            {/* Navigation Columns */}
            <div className="md:col-span-3">
              <h2 className="font-display text-sm font-semibold text-slate-900">Explore</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a
                    href="/index.html"
                    onClick={(e) => handleNavClick(e, '/index.html')}
                    className="hover:text-emerald-700"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/shop.html"
                    onClick={(e) => handleNavClick(e, '/shop.html')}
                    className="hover:text-emerald-700"
                  >
                    Shop Products
                  </a>
                </li>
                <li>
                  <a
                    href="/services.html"
                    onClick={(e) => handleNavClick(e, '/services.html')}
                    className="hover:text-emerald-700"
                  >
                    Pharmacy Services
                  </a>
                </li>
                <li>
                  <a
                    href="/about.html"
                    onClick={(e) => handleNavClick(e, '/about.html')}
                    className="hover:text-emerald-700"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/faq.html"
                    onClick={(e) => handleNavClick(e, '/faq.html')}
                    className="hover:text-emerald-700"
                  >
                    FAQs & Compliance
                  </a>
                </li>
                <li>
                  <a
                    href="/cart.html"
                    onClick={(e) => handleNavClick(e, '/cart.html')}
                    className="hover:text-emerald-700"
                  >
                    Shopping Cart
                  </a>
                </li>
              </ul>
            </div>

            {/* Store Contact Column */}
            <div className="md:col-span-4">
              <h2 className="font-display text-sm font-semibold text-slate-900">
                Dispensary Desk
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span>
                    {PHARMACY_CONFIG.addressLine1}, {PHARMACY_CONFIG.addressLine2}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <a href={PHARMACY_CONFIG.phoneHref} className="font-mono-tabular hover:text-emerald-700">
                    {PHARMACY_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <a href={`mailto:${PHARMACY_CONFIG.email}`} className="hover:text-emerald-700">
                    {PHARMACY_CONFIG.email}
                  </a>
                </li>
              </ul>

              <div className="mt-4">
                <a
                  href={buildWhatsAppLink(
                    'Hello MediCare Pharmacy, I would like to enquire about medicine availability.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800 transition-colors hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>

          {/* Regulatory & Medical Advice Disclaimer */}
          <div className="mt-10 border-t border-slate-200 pt-6">
            <p className="text-xs leading-relaxed text-slate-500">
              <strong className="font-semibold text-slate-700">Medical & Regulatory Notice: </strong>
              {PHARMACY_CONFIG.complianceNotice}
            </p>
            <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
              <span>© {new Date().getFullYear()} {PHARMACY_CONFIG.brandName}. Portfolio Demonstration Storefront.</span>
              <span>All catalog items are demo products · Prices in Indian Rupees (₹)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
