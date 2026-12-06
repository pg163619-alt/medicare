export type CategorySlug =
  | 'prescription-medicines'
  | 'general-medicines'
  | 'vitamins-supplements'
  | 'personal-care'
  | 'baby-care'
  | 'first-aid'
  | 'healthcare-devices'
  | 'skin-care';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortDescription: string;
  requiresPrescriptionNote?: boolean;
  svgMotif: 'rx' | 'otc' | 'vitamins' | 'personal' | 'baby' | 'firstaid' | 'device' | 'skincare';
}

export type VisualKind =
  | { type: 'image'; src: string; alt: string }
  | {
      type: 'illustration';
      motif: CategoryInfo['svgMotif'];
      accentHex: string;
      tintHex: string;
      packLabel: string;
    };

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryName: string;
  priceInr: number;
  packSize: string;
  shortDescription: string;
  detailedDescription: string;
  usageGuidance: string;
  safetyNote: string;
  requiresPrescription: boolean;
  scheduleLabel?: string;
  isDemo: true;
  inStock: boolean;
  popular?: boolean;
  visual: VisualKind;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'prescription-medicines',
    name: 'Prescription Medicines',
    shortDescription: 'Pharmacist-verified Schedule H & H1 formulations.',
    requiresPrescriptionNote: true,
    svgMotif: 'rx',
  },
  {
    slug: 'general-medicines',
    name: 'General Medicines',
    shortDescription: 'Everyday OTC relief for fever, acidity, and hydration.',
    svgMotif: 'otc',
  },
  {
    slug: 'vitamins-supplements',
    name: 'Vitamins & Supplements',
    shortDescription: 'Daily micronutrients, Vitamin D3, and Omega-3 support.',
    svgMotif: 'vitamins',
  },
  {
    slug: 'personal-care',
    name: 'Personal Care',
    shortDescription: 'Hygienic handwash, oral care, and daily sanitizers.',
    svgMotif: 'personal',
  },
  {
    slug: 'baby-care',
    name: 'Baby Care Products',
    shortDescription: 'Pediatric-friendly gentle moisturizers and hygiene essentials.',
    svgMotif: 'baby',
  },
  {
    slug: 'first-aid',
    name: 'First Aid Products',
    shortDescription: 'Sterile dressings, antiseptics, and compact home kits.',
    svgMotif: 'firstaid',
  },
  {
    slug: 'healthcare-devices',
    name: 'Healthcare Devices',
    shortDescription: 'Home BP monitors, oximeters, and digital thermometers.',
    svgMotif: 'device',
  },
  {
    slug: 'skin-care',
    name: 'Skin Care Products',
    shortDescription: 'Dermatologist-aligned cleansers, barrier creams, and SPF.',
    svgMotif: 'skincare',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'demo-vit-01',
    slug: 'daily-multivitamin-d3-pack',
    name: 'Daily Multivitamin & Vitamin D3 Duo',
    category: 'vitamins-supplements',
    categoryName: 'Vitamins & Supplements',
    priceInr: 649,
    packSize: '120 Capsules + 90 Softgels',
    shortDescription: 'Balanced daily micronutrient complex paired with Vitamin D3 1000 IU softgels.',
    detailedDescription:
      'Formulated to complement daily nutritional intake with essential B-complex vitamins, zinc, and cholecalciferol (Vitamin D3). Supplied in UV-shielded amber glass bottles.',
    usageGuidance:
      'Adults: One capsule and one softgel daily after a main meal, or as directed by your physician.',
    safetyNote:
      'Health supplement (Demo Product). Not intended to diagnose, treat, cure, or prevent any disease.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    popular: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/prod_vitamins_supplement_1796545336190.jpg',
      alt: 'Amber glass bottles of Daily Multivitamin and Vitamin D3 1000 IU supplements on limestone',
    },
  },
  {
    id: 'demo-dev-01',
    slug: 'digital-upper-arm-bp-monitor',
    name: 'Digital Upper-Arm Blood Pressure Monitor',
    category: 'healthcare-devices',
    categoryName: 'Healthcare Devices',
    priceInr: 2190,
    packSize: '1 Monitor + Wide Cuff (22–42 cm)',
    shortDescription: 'Automatic oscillometric monitor with dual-user memory and clear LCD display.',
    detailedDescription:
      'Designed for reliable home blood pressure tracking with an easy-wrap upper-arm cuff, irregular heartbeat detection indicator, and 60-reading dual-profile memory.',
    usageGuidance:
      'Rest quietly for 5 minutes before taking a reading. Keep the cuff at heart level while seated upright.',
    safetyNote:
      'Home monitoring device (Demo Product). Share recorded readings with your doctor for clinical interpretation.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    popular: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/prod_bp_monitor_device_1796545336907.jpg',
      alt: 'White digital upper-arm blood pressure monitor with grey fabric cuff on slate',
    },
  },
  {
    id: 'demo-skin-01',
    slug: 'derma-balance-barrier-duo',
    name: 'Derma-Balance Barrier Cream & Cleanser',
    category: 'skin-care',
    categoryName: 'Skin Care Products',
    priceInr: 795,
    packSize: '100 ml Cream + 200 ml Cleanser',
    shortDescription: 'Fragrance-free ceramide barrier cream paired with a pH-balanced soap-free cleanser.',
    detailedDescription:
      'Developed for dry, reactive, and sensitive skin types. Combines skin-identical ceramides, niacinamide, and gentle non-stripping surfactants to support daily skin comfort.',
    usageGuidance:
      'Cleanse gently with lukewarm water, pat dry, and apply barrier cream twice daily to clean skin.',
    safetyNote:
      'External dermatological care (Demo Product). Patch test recommended for highly sensitive skin.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    popular: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/prod_skincare_derma_1796545337516.jpg',
      alt: 'Derma-Balance Barrier Repair Cream tube and Gentle Cleanser bottle on pale stone',
    },
  },
  {
    id: 'demo-aid-01',
    slug: 'complete-home-first-aid-kit',
    name: 'Complete Home First Aid & Thermometer Kit',
    category: 'first-aid',
    categoryName: 'First Aid Products',
    priceInr: 890,
    packSize: '28-Piece Hard Case Kit',
    shortDescription: 'Compact household emergency kit with sterile gauze, antiseptic solution, and thermometer.',
    detailedDescription:
      'Equipped for minor cuts, abrasions, and temperature checks at home or during travel. Includes sterile cotton gauze rolls, povidone-iodine antiseptic bottle, adhesive dressings, and a flexible-tip digital thermometer.',
    usageGuidance:
      'Clean minor wounds gently with clean water before applying antiseptic and sterile gauze.',
    safetyNote:
      'First aid utility kit (Demo Product). Seek prompt medical care for deep wounds, burns, or persistent fever.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    popular: true,
    visual: {
      type: 'image',
      src: '/src/assets/images/prod_first_aid_kit_1796545339444.jpg',
      alt: 'White and green medical first aid kit with sterile gauze rolls, antiseptic bottle, and digital thermometer',
    },
  },
  {
    id: 'demo-otc-01',
    slug: 'paracetamol-500-gentle-relief',
    name: 'Paracetamol 500 mg Tablets (OTC)',
    category: 'general-medicines',
    categoryName: 'General Medicines',
    priceInr: 34,
    packSize: 'Strip of 15 Tablets',
    shortDescription: 'Standard over-the-counter antipyretic and mild analgesic for fever and headache.',
    detailedDescription:
      'Standard 500 mg paracetamol formulation intended for short-term relief of mild fever, tension headache, and body ache in adults.',
    usageGuidance:
      'Do not exceed 4,000 mg in 24 hours. Maintain at least 4–6 hours between doses and avoid combining with other paracetamol products.',
    safetyNote:
      'OTC Demo Product. Consult a doctor if fever persists beyond 3 days or if you have liver conditions.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    popular: true,
    visual: {
      type: 'illustration',
      motif: 'otc',
      accentHex: '#059669',
      tintHex: '#ECFDF5',
      packLabel: '500 mg · 15 Tabs',
    },
  },
  {
    id: 'demo-otc-02',
    slug: 'who-formula-ors-electrolyte-sachets',
    name: 'WHO-Formula ORS Hydration Sachets',
    category: 'general-medicines',
    categoryName: 'General Medicines',
    priceInr: 105,
    packSize: 'Box of 5 × 21.8 g Sachets',
    shortDescription: 'Oral rehydration salts balanced to WHO osmolarity standards for fluid replacement.',
    detailedDescription:
      'Glucose-electrolyte oral rehydration powder formulated to replenish sodium, potassium, and fluids during dehydration, heat exhaustion, or acute diarrhoea.',
    usageGuidance:
      'Dissolve the entire contents of 1 sachet in 1 litre of clean drinking water. Consume within 24 hours.',
    safetyNote:
      'OTC Demo Product. Use freshly boiled and cooled water; discard unused solution after 24 hours.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    visual: {
      type: 'illustration',
      motif: 'otc',
      accentHex: '#0284C7',
      tintHex: '#F0F9FF',
      packLabel: 'WHO ORS · 5 Sachets',
    },
  },
  {
    id: 'demo-rx-01',
    slug: 'amoxicillin-clavulanate-625-rx',
    name: 'Amoxicillin + Clavulanic Acid 625 mg',
    category: 'prescription-medicines',
    categoryName: 'Prescription Medicines',
    priceInr: 224,
    packSize: 'Strip of 10 Tablets',
    shortDescription: 'Schedule H prescription antibiotic requiring valid registered practitioner prescription.',
    detailedDescription:
      'Broad-spectrum prescription antibacterial combination tablet. Listed solely for reference and pharmacist-reviewed prescription enquiry—never sold without verified original Rx.',
    usageGuidance:
      'Take strictly as prescribed by your physician. Complete the full prescribed course unless instructed otherwise by your doctor.',
    safetyNote:
      'Schedule H Prescription Medicine (Demo Product). Cannot be purchased online without original prescription verification by a registered pharmacist.',
    requiresPrescription: true,
    scheduleLabel: 'Schedule H · Rx Required',
    isDemo: true,
    inStock: true,
    visual: {
      type: 'illustration',
      motif: 'rx',
      accentHex: '#0369A1',
      tintHex: '#E0F2FE',
      packLabel: 'Rx Only · Schedule H',
    },
  },
  {
    id: 'demo-rx-02',
    slug: 'metformin-sustained-release-500-rx',
    name: 'Metformin Hydrochloride SR 500 mg',
    category: 'prescription-medicines',
    categoryName: 'Prescription Medicines',
    priceInr: 68,
    packSize: 'Strip of 15 Tablets',
    shortDescription: 'Schedule H prescription glycaemic management medication subject to pharmacist verification.',
    detailedDescription:
      'Sustained-release oral prescription formulation used in physician-supervised diabetes care. Displayed for refill enquiry and pharmacist review only.',
    usageGuidance:
      'Swallow whole with meals strictly according to your physician’s prescribed schedule.',
    safetyNote:
      'Schedule H Prescription Medicine (Demo Product). Requires valid, dated prescription signed by a registered medical practitioner.',
    requiresPrescription: true,
    scheduleLabel: 'Schedule H · Rx Required',
    isDemo: true,
    inStock: true,
    visual: {
      type: 'illustration',
      motif: 'rx',
      accentHex: '#0369A1',
      tintHex: '#E0F2FE',
      packLabel: 'Rx Only · Schedule H',
    },
  },
  {
    id: 'demo-vit-02',
    slug: 'omega-3-epa-dha-capsules',
    name: 'Triple-Strength Omega-3 Fish Oil',
    category: 'vitamins-supplements',
    categoryName: 'Vitamins & Supplements',
    priceInr: 540,
    packSize: '60 Enteric-Coated Softgels',
    shortDescription: 'Purified EPA and DHA softgels designed to minimize fishy aftertaste.',
    detailedDescription:
      'Molecularly distilled marine Omega-3 supplement providing balanced EPA and DHA fatty acids in enteric-coated softgels.',
    usageGuidance:
      'Take 1 softgel daily with a meal, or as advised by a healthcare professional.',
    safetyNote:
      'Nutritional Supplement (Demo Product). Consult your physician if taking blood-thinning medication.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    visual: {
      type: 'illustration',
      motif: 'vitamins',
      accentHex: '#059669',
      tintHex: '#ECFDF5',
      packLabel: '60 Softgels',
    },
  },
  {
    id: 'demo-pers-01',
    slug: 'clinical-gentle-hand-hygiene-wash',
    name: 'Clinical Moisturizing Hand Wash',
    category: 'personal-care',
    categoryName: 'Personal Care',
    priceInr: 225,
    packSize: '500 ml Pump Bottle',
    shortDescription: 'pH-balanced hygienic hand cleanser enriched with aloe and glycerin for frequent washing.',
    detailedDescription:
      'Formulated for households and caregivers who wash hands frequently. Effectively removes surface impurities while preserving skin moisture.',
    usageGuidance:
      'Lather on wet hands for at least 20 seconds and rinse thoroughly with clean water.',
    safetyNote: 'External hygiene product (Demo Product). Avoid direct eye contact.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    visual: {
      type: 'illustration',
      motif: 'personal',
      accentHex: '#0284C7',
      tintHex: '#F0F9FF',
      packLabel: '500 ml Pump',
    },
  },
  {
    id: 'demo-baby-01',
    slug: 'pediatric-oat-baby-barrier-lotion',
    name: 'Gentle Oat & Chamomile Baby Lotion',
    category: 'baby-care',
    categoryName: 'Baby Care Products',
    priceInr: 360,
    packSize: '200 ml Bottle',
    shortDescription: 'Hypoallergenic, paraben-free daily moisturizer formulated for delicate infant skin.',
    detailedDescription:
      'Light, fast-absorbing colloidal oat lotion free from synthetic dyes, parabens, and phthalates to keep delicate infant skin soft.',
    usageGuidance:
      'Apply gently after bath time on clean, dry skin. Suitable for daily use.',
    safetyNote:
      'Baby Care (Demo Product). Keep out of reach of children; for external application only.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    popular: true,
    visual: {
      type: 'illustration',
      motif: 'baby',
      accentHex: '#059669',
      tintHex: '#ECFDF5',
      packLabel: '200 ml · Gentle',
    },
  },
  {
    id: 'demo-dev-02',
    slug: 'fingertip-pulse-oximeter-oled',
    name: 'Fingertip Pulse Oximeter (OLED)',
    category: 'healthcare-devices',
    categoryName: 'Healthcare Devices',
    priceInr: 1150,
    packSize: '1 Unit + Lanyard + Pouch',
    shortDescription: 'Portable SpO2 oxygen saturation and pulse rate reader with dual-direction OLED screen.',
    detailedDescription:
      'Compact fingertip oximeter displaying SpO2 percentage, pulse rate, and perfusion waveform in seconds for routine home wellness checks.',
    usageGuidance:
      'Clip gently onto a warm, still index finger without nail polish and wait 8–10 seconds for a steady reading.',
    safetyNote:
      'Diagnostic wellness device (Demo Product). Not a substitute for clinical emergency assessment.',
    requiresPrescription: false,
    isDemo: true,
    inStock: true,
    visual: {
      type: 'illustration',
      motif: 'device',
      accentHex: '#0284C7',
      tintHex: '#F0F9FF',
      packLabel: 'OLED · SpO2 & PR',
    },
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
