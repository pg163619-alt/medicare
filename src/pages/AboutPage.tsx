import { CheckCircle2, FileCheck2, ShieldCheck, ThermometerSnowflake } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { PHARMACY_CONFIG } from '../data/pharmacyConfig';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Intro Split Section */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold text-emerald-700">About MediCare Pharmacy</p>
          <h1
            className="mt-2 font-display font-bold tracking-tight text-slate-900"
            style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: 1.15, textWrap: 'balance' }}
          >
            Responsible Dispensing Built on Clinical Trust
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            MediCare Pharmacy is a neighbourhood medical store and healthcare dispensary committed
            to delivering genuine medicines, everyday wellness essentials, and attentive
            pharmacist support. Every interaction—whether at our counter or through an online
            enquiry—prioritizes patient safety, clear communication, and strict adherence to Indian
            pharmacy regulations.
          </p>
          <p className="mt-3 font-mono-tabular text-xs text-slate-500">
            {PHARMACY_CONFIG.licensePlaceholder}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/services.html#prescription-review"
              onClick={(e) => {
                e.preventDefault();
                navigate('/services.html#prescription-review');
              }}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Submit Rx for Review
            </a>
            <a
              href="/contact.html"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact.html');
              }}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Visit or Contact Store
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-80 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-96 lg:h-full">
            <img
              src="/src/assets/images/about_pharmacist_care_1796545336179.jpg"
              alt="Registered pharmacist at MediCare Pharmacy carefully reviewing a printed patient prescription"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
          <p className="font-mono-tabular text-xs font-semibold text-emerald-700">01. Our Mission</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Safe, Accessible Healthcare for Every Household
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            To make authentic medicines, preventive wellness supplements, and home monitoring
            devices straightforward to source—backed by qualified pharmacist guidance that helps
            families follow their doctor’s prescribed care accurately.
          </p>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-7 sm:p-8">
          <p className="font-mono-tabular text-xs font-semibold text-sky-700">02. Our Vision</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
            Setting the Benchmark in Ethical Retail Pharmacy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            To bridge trusted local dispensary care with modern digital convenience—never
            compromising on prescription compliance, storage integrity, or patient privacy.
          </p>
        </div>
      </section>

      {/* Commitment Pillars */}
      <section className="mt-14 border-t border-slate-200 pt-12">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Our Standards of Care
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            How we safeguard medicine quality and support responsible healthcare decisions.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <ShieldCheck className="h-6 w-6 text-emerald-600" aria-hidden="true" />
            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              Genuine Sourcing
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Procured strictly from licensed pharmaceutical wholesalers and authorized stockists
              with verifiable batch numbers.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <ThermometerSnowflake className="h-6 w-6 text-sky-600" aria-hidden="true" />
            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              Controlled Storage
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Temperature-monitored dispensary shelves and cold-chain refrigeration protect insulin,
              vaccines, and sensitive drops.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <FileCheck2 className="h-6 w-6 text-emerald-600" aria-hidden="true" />
            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              Schedule H Compliance
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Prescription-only drugs are never dispensed without an active, valid prescription
              verified by a registered pharmacist.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <CheckCircle2 className="h-6 w-6 text-sky-600" aria-hidden="true" />
            <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
              Confidential Care
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Customer health records, prescription enquiries, and contact details are handled
              discreetly and never shared with third parties.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
