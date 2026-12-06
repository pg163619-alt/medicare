import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Headphones,
  MessageCircle,
  PackageCheck,
  Pill,
  Truck,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { buildWhatsAppLink, PHARMACY_CONFIG } from '../data/pharmacyConfig';

const SERVICE_LIST = [
  {
    num: '01.',
    title: 'Medicine Availability Enquiry',
    description:
      'Confirm live batch stock and pack availability for prescribed or seasonal formulations before making a trip to the store.',
    icon: Pill,
  },
  {
    num: '02.',
    title: 'Prescription Submission for Review',
    description:
      'Submit prescription details online for preliminary verification by a registered pharmacist under Schedule H/H1 guidelines.',
    icon: FileCheck2,
  },
  {
    num: '03.',
    title: 'Healthcare Product Information',
    description:
      'Get clear demonstrations and usage instructions for home BP monitors, pulse oximeters, thermometers, and first-aid supplies.',
    icon: ClipboardList,
  },
  {
    num: '04.',
    title: 'Customer Assistance & Care',
    description:
      'Speak with our dispensary staff regarding dosage timing labels, storage instructions, or non-prescription wellness alternatives.',
    icon: Headphones,
  },
  {
    num: '05.',
    title: 'Order Enquiry & Refill Coordination',
    description:
      'Prepare monthly chronic-care refill enquiries in advance so your medications are checked and ready upon arrival.',
    icon: PackageCheck,
  },
  {
    num: '06.',
    title: 'Home Delivery Enquiry',
    description:
      'Local doorstep delivery is coordinated within our 5 km neighbourhood radius after stock and prescription verification.',
    icon: Truck,
  },
];

export function ServicesPage() {
  const { searchParams } = useRouter();
  const rxPrefill = searchParams.get('rx') || '';

  // Tabbed interactive forms: Rx Verification vs General Medicine/Delivery Enquiry
  const [activeForm, setActiveForm] = useState<'rx' | 'enquiry'>('rx');

  // Rx Form State
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [medicineNotes, setMedicineNotes] = useState(rxPrefill);
  const [rxFileName, setRxFileName] = useState('');
  const [deliveryNeeded, setDeliveryNeeded] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [rxSubmittedRef, setRxSubmittedRef] = useState<string | null>(null);
  const [rxError, setRxError] = useState('');

  // Stock / Delivery Enquiry State
  const [enqName, setEnqName] = useState('');
  const [enqPhone, setEnqPhone] = useState('');
  const [enqTopic, setEnqTopic] = useState('Medicine Availability');
  const [enqMessage, setEnqMessage] = useState('');
  const [enqSubmitted, setEnqSubmitted] = useState(false);

  useEffect(() => {
    if (rxPrefill) {
      setActiveForm('rx');
      setMedicineNotes(rxPrefill);
    }
  }, [rxPrefill]);

  const handleRxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRxError('');
    const digits = patientPhone.replace(/\D/g, '');
    if (patientName.trim().length < 2) {
      setRxError('Please enter the patient’s full name.');
      return;
    }
    if (digits.length < 10) {
      setRxError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!doctorName.trim()) {
      setRxError('Please enter the prescribing doctor or clinic name.');
      return;
    }
    if (!consentChecked) {
      setRxError(
        'Please acknowledge that dispensing requires verification of the original valid prescription by a registered pharmacist.'
      );
      return;
    }

    const ref = `RX-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setRxSubmittedRef(ref);
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enqName.trim() || !enqPhone.trim() || !enqMessage.trim()) return;
    setEnqSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl border-b border-slate-200 pb-8">
        <p className="text-xs font-semibold text-emerald-700">Pharmacy Services</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Pharmacist-Guided Support & Prescription Verification
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          From verifying Schedule H prescriptions to answering questions about healthcare devices
          and local delivery coverage, our registered pharmacy desk assists you safely.
        </p>
      </div>

      {/* 6 Services Editorial Grid */}
      <section className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_LIST.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.num}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tabular text-xs font-semibold text-emerald-700">
                  {service.num}
                </span>
                <Icon className="h-5 w-5 text-sky-600" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold text-slate-900">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
            </div>
          );
        })}
      </section>

      {/* Interactive Submission Area */}
      <section
        id="prescription-review"
        className="mt-14 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Online Pharmacy Desk
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Submit a prescription for pharmacist review or send a medicine & delivery enquiry.
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveForm('rx')}
              className={`min-h-[38px] whitespace-nowrap rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeForm === 'rx'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Prescription Review (Rx)
            </button>
            <button
              type="button"
              onClick={() => setActiveForm('enquiry')}
              className={`min-h-[38px] whitespace-nowrap rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeForm === 'enquiry'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Availability & Delivery Enquiry
            </button>
          </div>
        </div>

        {activeForm === 'rx' ? (
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {rxSubmittedRef ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <p className="font-mono-tabular text-xs font-semibold text-emerald-800">
                        Verification Reference: {rxSubmittedRef}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                        Prescription Request Received for Pharmacist Review
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        Our registered pharmacist will verify the prescription details for{' '}
                        <strong>{patientName}</strong> and contact you on{' '}
                        <span className="font-mono-tabular">{patientPhone}</span> during store hours.
                        Please keep the original signed prescription ready at pickup or delivery.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={buildWhatsAppLink(
                            `Hello MediCare Pharmacy, I submitted Rx verification request ${rxSubmittedRef} for ${patientName}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Share Copy on WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setRxSubmittedRef(null);
                            setMedicineNotes('');
                            setRxFileName('');
                            setConsentChecked(false);
                          }}
                          className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                        >
                          Submit Another Request
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRxSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="rx-patient" className="block text-xs font-semibold text-slate-700">
                        Patient Full Name <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="rx-patient"
                        type="text"
                        required
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="As printed on prescription"
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="rx-phone" className="block text-xs font-semibold text-slate-700">
                        Mobile Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="rx-phone"
                        type="tel"
                        required
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rx-doctor" className="block text-xs font-semibold text-slate-700">
                      Prescribing Doctor & Clinic / Hospital Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="rx-doctor"
                      type="text"
                      required
                      value={doctorName}
                      onChange={(e) => setDoctorName(e.target.value)}
                      placeholder="e.g., Dr. Kavita Menon, City Health Clinic"
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="rx-meds" className="block text-xs font-semibold text-slate-700">
                      Prescribed Medicine(s) / Enquiry Notes
                    </label>
                    <textarea
                      id="rx-meds"
                      rows={3}
                      value={medicineNotes}
                      onChange={(e) => setMedicineNotes(e.target.value)}
                      placeholder="Mention medicine names, strength, or quantity if checking availability..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="rx-file" className="block text-xs font-semibold text-slate-700">
                      Attach Prescription Image / PDF (Optional Local Reference)
                    </label>
                    <input
                      id="rx-file"
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setRxFileName(file ? file.name : '');
                      }}
                      className="mt-1.5 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border file:border-slate-300 file:bg-slate-50 file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-slate-800 hover:file:bg-slate-100"
                    />
                    {rxFileName && (
                      <p className="mt-1 font-mono-tabular text-xs text-emerald-700">
                        Selected file: {rxFileName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <label className="flex items-start gap-2.5 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={deliveryNeeded}
                        onChange={(e) => setDeliveryNeeded(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                      />
                      <span>Request local home delivery enquiry (within 5 km radius, subject to approval)</span>
                    </label>

                    <label className="flex items-start gap-2.5 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={consentChecked}
                        onChange={(e) => setConsentChecked(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                      />
                      <span>
                        I confirm this prescription is issued by a registered medical practitioner and
                        understand Schedule H / H1 medicines are dispensed only after registered
                        pharmacist verification of the original prescription.{' '}
                        <span className="text-rose-600">*</span>
                      </span>
                    </label>
                  </div>

                  {rxError && (
                    <p role="alert" className="text-xs font-medium text-rose-600">
                      {rxError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="min-h-[44px] rounded-lg bg-sky-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
                  >
                    Submit for Pharmacist Verification
                  </button>
                </form>
              )}
            </div>

            {/* Pharmacist Verification Checklist */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
              <h3 className="font-display text-base font-bold text-slate-900">
                Indian Pharmacy Rx Guidelines
              </h3>
              <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                <li>1. Prescription must display the doctor’s name, registration number, and signature.</li>
                <li>2. Patient name and consultation date must be clearly legible.</li>
                <li>3. Schedule H / H1 / X drugs cannot be substituted or dispensed without authorization.</li>
                <li>4. Original paper prescription may be verified at the time of store pickup or delivery.</li>
              </ul>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold text-slate-800">Home Delivery Policy</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {PHARMACY_CONFIG.deliveryRadiusNote}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 max-w-2xl">
            {enqSubmitted ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                <p className="font-display text-base font-bold text-slate-900">
                  Enquiry Logged Successfully
                </p>
                <p className="mt-1.5 text-sm text-slate-700">
                  Thank you, {enqName}. Our pharmacy desk will reply regarding{' '}
                  <strong>{enqTopic}</strong> on <span className="font-mono-tabular">{enqPhone}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEnqSubmitted(false);
                    setEnqMessage('');
                  }}
                  className="mt-4 text-xs font-semibold text-emerald-800 underline underline-offset-2"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-name" className="block text-xs font-semibold text-slate-700">
                      Your Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={enqName}
                      onChange={(e) => setEnqName(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-phone" className="block text-xs font-semibold text-slate-700">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={enqPhone}
                      onChange={(e) => setEnqPhone(e.target.value)}
                      className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-topic" className="block text-xs font-semibold text-slate-700">
                    Enquiry Type
                  </label>
                  <select
                    id="enq-topic"
                    value={enqTopic}
                    onChange={(e) => setEnqTopic(e.target.value)}
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="Medicine Availability">Medicine Availability Check</option>
                    <option value="Home Delivery Enquiry">Local Home Delivery Enquiry</option>
                    <option value="Healthcare Device Info">Healthcare Device Information</option>
                    <option value="Order Enquiry">Existing Order Enquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-msg" className="block text-xs font-semibold text-slate-700">
                    Details <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    id="enq-msg"
                    rows={3}
                    required
                    value={enqMessage}
                    onChange={(e) => setEnqMessage(e.target.value)}
                    placeholder="Product name, pack size, or locality PIN code..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[44px] rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
