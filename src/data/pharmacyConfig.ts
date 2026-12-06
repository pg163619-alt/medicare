/**
 * Editable Business Details Configuration for MediCare Pharmacy.
 * Update the placeholder fields below with verified dispensary information before launch.
 */
export const PHARMACY_CONFIG = {
  brandName: 'MediCare Pharmacy',
  tagline: 'Trusted Medicines and Healthcare Products at Your Convenience.',
  // Editable placeholder address & contact details
  addressLine1: 'Shop No. 14, Ground Floor, Health Plaza [Placeholder Address]',
  addressLine2: 'MG Road, Wellness District, Bengaluru, Karnataka 560001',
  landmark: 'Opposite City Diagnostic Centre (Editable Placeholder)',
  phoneDisplay: '+91 80 4123 0987',
  phoneHref: 'tel:+918041230987',
  whatsappNumber: '918041230987',
  whatsappDisplay: '+91 80 4123 0987',
  email: 'care@medicarepharmacy-demo.in',
  licensePlaceholder: 'DL No.: KA-BLR-2026-000000 [Placeholder License]',
  pharmacistInCharge: 'Registered Pharmacist Desk (Placeholder)',
  openingHours: [
    { days: 'Monday – Saturday', hours: '08:00 AM – 10:00 PM' },
    { days: 'Sunday', hours: '09:00 AM – 08:00 PM' },
  ],
  coordinates: {
    lat: 12.9716,
    lng: 77.5946,
    label: '12.9716° N, 77.5946° E (Placeholder)',
  },
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.9716,77.5946',
  freeDeliveryThresholdInr: 499,
  deliveryRadiusNote:
    'Local home delivery enquiries are coordinated within 5 km of the dispensary after order and prescription confirmation.',
  complianceNotice:
    'Information on this website is for general product reference only and does not replace professional medical advice, diagnosis, or treatment from a qualified healthcare practitioner. Schedule H and Schedule H1 prescription medicines are dispensed strictly against a valid original prescription verified by a registered pharmacist in compliance with the Drugs and Cosmetics Act, 1940 and Rules, 1945.',
} as const;

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${PHARMACY_CONFIG.whatsappNumber}?text=${encoded}`;
}
