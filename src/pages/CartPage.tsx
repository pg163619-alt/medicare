import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileCheck2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { ProductVisual } from '../components/ProductVisual';
import { useCart } from '../context/CartContext';
import { useRouter } from '../context/RouterContext';
import { formatInr } from '../data/catalog';
import { buildWhatsAppLink, PHARMACY_CONFIG } from '../data/pharmacyConfig';

interface ConfirmedEnquiry {
  refId: string;
  customerName: string;
  phone: string;
  fulfillment: 'pickup' | 'delivery';
  totalInr: number;
  itemCount: number;
  summaryText: string;
}

export function CartPage() {
  const { detailedItems, totalCount, subtotalInr, updateQuantity, removeItem, clearCart } =
    useCart();
  const { navigate } = useRouter();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [confirmed, setConfirmed] = useState<ConfirmedEnquiry | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const deliveryFeeInr =
    fulfillment === 'delivery' && subtotalInr > 0 && subtotalInr < PHARMACY_CONFIG.freeDeliveryThresholdInr
      ? 40
      : 0;
  const grandTotalInr = subtotalInr + deliveryFeeInr;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (fulfillment === 'delivery' && (address.trim().length < 8 || pinCode.trim().length < 6)) {
      setErrorMsg('Please enter your complete street address and 6-digit PIN code for local delivery.');
      return;
    }

    const refId = `MC-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const itemsSummary = detailedItems
      .map((i) => `• ${i.product.name} × ${i.quantity} (${formatInr(i.lineTotal)})`)
      .join('\n');

    const summaryText = `Order Enquiry ${refId}\nName: ${customerName.trim()}\nPhone: ${phone.trim()}\nMode: ${
      fulfillment === 'delivery' ? `Local Delivery (${address.trim()}, PIN ${pinCode.trim()})` : 'Counter Pickup'
    }\nItems:\n${itemsSummary}\nEstimated Total: ${formatInr(grandTotalInr)}`;

    setConfirmed({
      refId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      fulfillment,
      totalInr: grandTotalInr,
      itemCount: totalCount,
      summaryText,
    });
    clearCart();
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-emerald-200 bg-white p-7 sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono-tabular text-xs font-semibold text-emerald-700">
                Reference #{confirmed.refId}
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
                Order Enquiry Submitted
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Thank you, <strong className="text-slate-900">{confirmed.customerName}</strong>. Your
                demo order enquiry ({confirmed.itemCount}{' '}
                {confirmed.itemCount === 1 ? 'item' : 'items'} ·{' '}
                <span className="font-mono-tabular font-semibold text-slate-900">
                  {formatInr(confirmed.totalInr)}
                </span>
                ) has been logged for{' '}
                {confirmed.fulfillment === 'delivery'
                  ? 'local delivery coordination'
                  : 'counter pickup confirmation'}
                .
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            Our store staff confirms live stock availability, batch expiry, and final GST invoice
            before billing at the counter or via Cash/UPI on delivery.
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink(confirmed.summaryText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Enquiry via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => navigate('/shop.html')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            Shopping Cart
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Eligible OTC medicines, wellness supplements, and healthcare products (Demo Catalog).
          </p>
        </div>
        <a
          href="/shop.html"
          onClick={(e) => {
            e.preventDefault();
            navigate('/shop.html');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Continue Shopping</span>
        </a>
      </div>

      {detailedItems.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold text-slate-900">
            Your shopping cart is empty
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Explore our OTC medicines, supplements, baby care, and healthcare devices, or submit a
            prescription for pharmacist review.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/shop.html')}
              className="min-h-[42px] rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Browse Shop
            </button>
            <button
              type="button"
              onClick={() => navigate('/services.html#prescription-review')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-5 py-2 text-sm font-semibold text-sky-800 hover:bg-sky-100"
            >
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>Submit Prescription</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cart Items List */}
          <div className="space-y-4 lg:col-span-7">
            {detailedItems.map(({ product, quantity, lineTotal }) => (
              <div
                key={product.id}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <a
                  href={`/shop.html?product=${encodeURIComponent(product.slug)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/shop.html?product=${encodeURIComponent(product.slug)}`);
                  }}
                  className="h-24 w-full shrink-0 overflow-hidden rounded-lg border border-slate-100 sm:w-32"
                >
                  <ProductVisual
                    visual={product.visual}
                    title={product.name}
                    className="h-full w-full"
                  />
                </a>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span>{product.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span>Demo Product</span>
                  </div>
                  <h2 className="mt-1 font-display text-base font-semibold text-slate-900">
                    <a
                      href={`/shop.html?product=${encodeURIComponent(product.slug)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/shop.html?product=${encodeURIComponent(product.slug)}`);
                      }}
                      className="hover:text-emerald-700"
                    >
                      {product.name}
                    </a>
                  </h2>
                  <p className="mt-0.5 font-mono-tabular text-xs text-slate-500">
                    {formatInr(product.priceInr)} each · {product.packSize}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="flex h-9 w-9 items-center justify-center text-slate-700 hover:bg-slate-100"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="font-mono-tabular w-8 text-center text-xs font-semibold text-slate-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="flex h-9 w-9 items-center justify-center text-slate-700 hover:bg-slate-100"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono-tabular text-base font-semibold text-slate-900">
                        {formatInr(lineTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-xs leading-relaxed text-sky-950">
              Need prescription-only medicines alongside your order?{' '}
              <button
                type="button"
                onClick={() => navigate('/services.html#prescription-review')}
                className="font-semibold underline underline-offset-2"
              >
                Submit your Rx for pharmacist review
              </button>{' '}
              separately so our registered pharmacist can verify it.
            </div>
          </div>

          {/* Summary & Order Enquiry Checkout Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Order Enquiry Summary
              </h2>

              <dl className="mt-4 space-y-2.5 border-b border-slate-100 pb-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Items ({totalCount})</dt>
                  <dd className="font-mono-tabular font-medium text-slate-900">
                    {formatInr(subtotalInr)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Fulfillment</dt>
                  <dd className="font-mono-tabular font-medium text-slate-900">
                    {fulfillment === 'pickup'
                      ? 'Store Pickup (Free)'
                      : deliveryFeeInr === 0
                        ? 'Free Local Delivery'
                        : formatInr(deliveryFeeInr)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2.5 text-base font-bold text-slate-900">
                  <dt>Estimated Total</dt>
                  <dd className="font-mono-tabular">{formatInr(grandTotalInr)}</dd>
                </div>
              </dl>

              {fulfillment === 'delivery' &&
                subtotalInr < PHARMACY_CONFIG.freeDeliveryThresholdInr && (
                  <p className="mt-3 text-xs text-slate-500">
                    Add{' '}
                    <span className="font-mono-tabular font-semibold text-slate-700">
                      {formatInr(PHARMACY_CONFIG.freeDeliveryThresholdInr - subtotalInr)}
                    </span>{' '}
                    more for complimentary local delivery enquiry.
                  </p>
                )}

              <form onSubmit={handleCheckoutSubmit} className="mt-5 space-y-4">
                <div>
                  <span className="block text-xs font-semibold text-slate-700">
                    Fulfillment Preference
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        fulfillment === 'pickup'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Store Pickup
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        fulfillment === 'delivery'
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Local Delivery Enquiry
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="cart-name" className="block text-xs font-semibold text-slate-700">
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Rohan Kulkarni"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cart-phone" className="block text-xs font-semibold text-slate-700">
                    Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                {fulfillment === 'delivery' && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label htmlFor="cart-addr" className="block text-xs font-semibold text-slate-700">
                        Delivery Address <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="cart-addr"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House/Flat, Street, Locality"
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="cart-pin" className="block text-xs font-semibold text-slate-700">
                        PIN Code <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="cart-pin"
                        type="text"
                        required
                        maxLength={6}
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        placeholder="560001"
                        className="font-mono-tabular mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-rose-600">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-[44px] w-full rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  Confirm Order Enquiry · {formatInr(grandTotalInr)}
                </button>

                <p className="text-[11px] leading-relaxed text-slate-500">
                  Payment is settled directly at pickup or verified Cash/UPI delivery after store
                  confirmation. No card details are collected on this demo storefront.
                </p>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
