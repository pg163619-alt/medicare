import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppLink, PHARMACY_CONFIG } from '../data/pharmacyConfig';

export function ContactPage() {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [subject, setSubject] = useState('General Medicine Enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold text-emerald-700">Contact & Store Location</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Get in Touch with MediCare Pharmacy
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Reach our store desk by phone, WhatsApp, or email, or submit an enquiry below. Business
          contact details shown are editable placeholders ready for your store launch.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Store Details & Map Card */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
            <h2 className="font-display text-lg font-bold text-slate-900">Store Information</h2>

            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Medical Store Address</p>
                  <p className="mt-0.5">{PHARMACY_CONFIG.addressLine1}</p>
                  <p>{PHARMACY_CONFIG.addressLine2}</p>
                  <p className="mt-1 text-xs text-slate-500">{PHARMACY_CONFIG.landmark}</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Phone Number</p>
                  <a
                    href={PHARMACY_CONFIG.phoneHref}
                    className="font-mono-tabular mt-0.5 inline-block text-emerald-700 hover:underline"
                  >
                    {PHARMACY_CONFIG.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">Email Address</p>
                  <a
                    href={`mailto:${PHARMACY_CONFIG.email}`}
                    className="mt-0.5 inline-block text-emerald-700 hover:underline"
                  >
                    {PHARMACY_CONFIG.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <div className="w-full">
                  <p className="font-semibold text-slate-900">Business Opening Hours</p>
                  <div className="mt-1.5 space-y-1">
                    {PHARMACY_CONFIG.openingHours.map((slot) => (
                      <div key={slot.days} className="flex justify-between gap-2 text-xs sm:text-sm">
                        <span>{slot.days}</span>
                        <span className="font-mono-tabular font-medium text-slate-800">
                          {slot.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            </ul>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <a
                href={buildWhatsAppLink(
                  'Hello MediCare Pharmacy, I would like to connect with the store desk.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Contact ({PHARMACY_CONFIG.whatsappDisplay})</span>
              </a>
            </div>
          </div>

          {/* Interactive Store Map Preview Card */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="relative h-52 bg-sky-50/70 p-5">
              {/* Architectural vector street map illustration */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 400 220"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <rect width="400" height="220" fill="#F0F9FF" />
                <path d="M0 60 H400 M0 135 H400 M80 0 V220 M210 0 V220 M330 0 V220" stroke="#E2E8F0" strokeWidth="8" />
                <path d="M0 60 H400 M210 0 V220" stroke="#FFFFFF" strokeWidth="14" />
                <rect x="95" y="75" width="95" height="45" rx="6" fill="#E0F2FE" />
                <rect x="230" y="75" width="85" height="45" rx="6" fill="#DCFCE7" />
              </svg>

              {/* Store Pin */}
              <div className="relative z-10 flex h-full flex-col items-center justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-md">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-2 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-center shadow-sm">
                  <p className="font-display text-xs font-bold text-slate-900">
                    {PHARMACY_CONFIG.brandName}
                  </p>
                  <p className="font-mono-tabular text-[11px] text-slate-500">
                    {PHARMACY_CONFIG.coordinates.label}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-5 py-4">
              <div className="text-xs text-slate-600">
                <p className="font-semibold text-slate-900">Google Maps Location</p>
                <p>Placeholder store pin · MG Road, Bengaluru</p>
              </div>
              <a
                href={PHARMACY_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <span>Open Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900">Send a Message</h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Ask about product stock, healthcare devices, or store services. Do not submit
              emergency medical requests online—please seek urgent hospital care in emergencies.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Message Received
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-700">
                      Thank you, <strong>{name}</strong>. Your message regarding{' '}
                      <strong>{subject}</strong> has been received. Our pharmacy desk will respond
                      via <span className="font-mono-tabular">{contactInfo}</span> during opening
                      hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="mt-4 text-xs font-semibold text-emerald-800 underline underline-offset-2"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Meera Nair"
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-info" className="block text-xs font-semibold text-slate-700">
                      Phone Number or Email <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="+91 98XXX XXXXX or email"
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="General Medicine Enquiry">General Medicine Enquiry</option>
                    <option value="Prescription Verification Query">
                      Prescription Verification Query
                    </option>
                    <option value="Healthcare Device Support">Healthcare Device Support</option>
                    <option value="Home Delivery Coverage">Home Delivery Coverage</option>
                    <option value="Other Feedback">Other Feedback</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-slate-700">
                    Message <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our pharmacy team assist you?"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 p-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                  <p className="text-xs text-slate-500">
                    Your contact details are used solely to reply to your enquiry.
                  </p>
                  <button
                    type="submit"
                    className="min-h-[44px] shrink-0 rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
