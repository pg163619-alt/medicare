export interface FaqItem {
  id: string;
  category: 'Prescriptions & Law' | 'Orders & Delivery' | 'Quality & Storage' | 'General Care';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-rx-policy',
    category: 'Prescriptions & Law',
    question: 'Why cannot Schedule H or prescription medicines be added directly to the shopping cart?',
    answer:
      'Under the Indian Drugs and Cosmetics Act, 1940 and Rules, 1945, Schedule H, Schedule H1, and Schedule X medicines cannot be dispensed without a valid prescription issued by a registered medical practitioner. MediCare Pharmacy enforces pharmacist review before confirming or dispensing any prescription medication.',
  },
  {
    id: 'faq-rx-valid',
    category: 'Prescriptions & Law',
    question: 'What makes a prescription valid for pharmacist verification?',
    answer:
      'A valid prescription must clearly state the patient’s full name, date of consultation, doctor’s full name, medical council registration number, clinic details, medicine name/strength/dosage, and the doctor’s signature. Expired or incomplete prescriptions cannot be processed.',
  },
  {
    id: 'faq-demo-catalog',
    category: 'Orders & Delivery',
    question: 'Are the products shown in the online shop live stock?',
    answer:
      'The products listed on this website are demo products for browsing, pricing illustration in Indian Rupees (₹), and order enquiry demonstration. When you submit a cart enquiry or prescription review request, our pharmacy desk verifies actual batch stock and expiry before final billing.',
  },
  {
    id: 'faq-delivery',
    category: 'Orders & Delivery',
    question: 'How does local home delivery enquiry work?',
    answer:
      'Eligible OTC and healthcare orders, as well as pharmacist-approved prescriptions, can be requested for local delivery within our serviceable neighbourhood radius. Delivery availability and time slots are confirmed over phone or WhatsApp by our store team.',
  },
  {
    id: 'faq-authenticity',
    category: 'Quality & Storage',
    question: 'How does MediCare Pharmacy ensure genuine medicines and proper storage?',
    answer:
      'All inventory is sourced exclusively from authorized pharmaceutical distributors and manufacturers with batch-level invoice traceability. Temperature-sensitive items are stored in monitored cold-chain refrigeration units.',
  },
  {
    id: 'faq-medical-advice',
    category: 'General Care',
    question: 'Does website information or pharmacist chat replace a doctor’s consultation?',
    answer:
      'No. Product descriptions, usage notes, and pharmacist clarifications on this website are strictly informational and do not replace professional medical diagnosis, advice, or treatment from a qualified doctor.',
  },
  {
    id: 'faq-returns',
    category: 'Orders & Delivery',
    question: 'What is the policy on returns for medicines and healthcare devices?',
    answer:
      'For patient safety, opened strips, temperature-sensitive cold-chain products, and hygienic personal care items cannot be returned once dispensed unless supplied damaged or mismatched. Sealed, undamaged items with original invoice may be reviewed at the counter within 48 hours.',
  },
];
