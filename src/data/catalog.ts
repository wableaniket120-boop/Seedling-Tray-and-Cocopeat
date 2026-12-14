export const MEDIA_ASSETS = {
  heroNursery: '/src/assets/images/hero_nursery_1797229579148.jpg',
  productSeedlingTrays: '/src/assets/images/product_seedling_trays_1797229579161.jpg',
  productCocopeat: '/src/assets/images/product_cocopeat_1797229579740.jpg',
  stepSowGerminate: '/src/assets/images/step_sow_germinate_1797229581028.jpg',
  stepTransplantFarmer: '/src/assets/images/step_transplant_farmer_1797229583050.jpg',
  galleryNurseryPlants: '/src/assets/images/gallery_nursery_plants_1797229581284.jpg',
} as const;

export const BUSINESS_INFO = {
  brand: 'Shree Technologies',
  phoneDisplay: '7972600917',
  phoneIntl: '+91 7972600917',
  telHref: 'tel:+917972600917',
  whatsappNumber: '917972600917',
  locationShort: 'Baramati, Maharashtra',
  locationFull: 'Baramati, Maharashtra, India',
  serviceArea: 'Baramati, Pune & Maharashtra',
  mapsUrl: 'https://maps.google.com/?q=Baramati,Maharashtra,India',
  defaultWhatsappText:
    'Hello Shree Technologies, I am interested in your Seedling Trays / Prakruthi Cocopeat. Please share product details and pricing.',
} as const;

export function buildWhatsappUrl(message: string = BUSINESS_INFO.defaultWhatsappText): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface SeedlingTraySpec {
  cells: number;
  label: string;
  selectValue: string;
  trayDimensionsMm: string;
  cellVolumeCc: number;
  cellDepthMm: number;
  cocopeatPerTrayKg: number;
  idealCrops: string[];
  nurseryCycleDays: string;
  summary: string;
}

export const SEEDLING_TRAYS: SeedlingTraySpec[] = [
  {
    cells: 42,
    label: '42 Cells',
    selectValue: 'Seedling Trays - 42 Cells',
    trayDimensionsMm: '540 × 280 mm',
    cellVolumeCc: 95,
    cellDepthMm: 55,
    cocopeatPerTrayKg: 1.4,
    idealCrops: ['Watermelon', 'Muskmelon', 'Bitter Gourd', 'Ridge Gourd'],
    nurseryCycleDays: '18–22 days',
    summary: 'Extra-large root plug cavities engineered for vigorous vine crops and cucurbits.',
  },
  {
    cells: 60,
    label: '60 Cells',
    selectValue: 'Seedling Trays - 60 Cells',
    trayDimensionsMm: '540 × 280 mm',
    cellVolumeCc: 68,
    cellDepthMm: 50,
    cocopeatPerTrayKg: 1.25,
    idealCrops: ['Papaya', 'Cucumber', 'Drumstick', 'Grafted Saplings'],
    nurseryCycleDays: '22–28 days',
    summary: 'Deep, well-aerated root zone suited for papaya, cucurbits, and hardy saplings.',
  },
  {
    cells: 70,
    label: '70 Cells',
    selectValue: 'Seedling Trays - 70 Cells',
    trayDimensionsMm: '540 × 280 mm',
    cellVolumeCc: 56,
    cellDepthMm: 48,
    cocopeatPerTrayKg: 1.15,
    idealCrops: ['Capsicum', 'Tomato', 'Brinjal', 'Sweet Corn'],
    nurseryCycleDays: '24–30 days',
    summary: 'Balanced root volume and bench density for polyhouse bell peppers and vegetables.',
  },
  {
    cells: 102,
    label: '102 Cells',
    selectValue: 'Seedling Trays - 102 Cells',
    trayDimensionsMm: '540 × 280 mm',
    cellVolumeCc: 36,
    cellDepthMm: 42,
    cocopeatPerTrayKg: 0.95,
    idealCrops: ['Tomato', 'Chilli', 'Cabbage', 'Cauliflower'],
    nurseryCycleDays: '25–30 days',
    summary: 'Commercial nursery standard balancing high seedling count with sturdy stem girth.',
  },
  {
    cells: 104,
    label: '104 Cells',
    selectValue: 'Seedling Trays - 104 Cells',
    trayDimensionsMm: '540 × 280 mm',
    cellVolumeCc: 34,
    cellDepthMm: 40,
    cocopeatPerTrayKg: 0.9,
    idealCrops: ['Chilli', 'Brinjal', 'Tomato', 'Broccoli'],
    nurseryCycleDays: '25–30 days',
    summary: 'Uniform square-tapered cells built for automated or manual commercial plug lifting.',
  },
  {
    cells: 126,
    label: '126 Cells',
    selectValue: 'Seedling Trays - 126 Cells',
    trayDimensionsMm: '540 × 280 mm',
    cellVolumeCc: 24,
    cellDepthMm: 38,
    cocopeatPerTrayKg: 0.8,
    idealCrops: ['Marigold', 'Onion', 'Lettuce', 'High-Density Chilli'],
    nurseryCycleDays: '20–25 days',
    summary: 'High-density tray maximizing greenhouse bench capacity for small-seeded crops.',
  },
];

export const COCOPEAT_PRODUCT = {
  name: 'Prakruthi Cocopeat',
  type: 'Loose Cocopeat & Growing Media',
  selectValue: 'Prakruthi Cocopeat (Loose Cocopeat)',
  description:
    'Clean, moisture-retentive Loose Cocopeat that improves aeration and supports rapid root establishment across nurseries and horticulture beds.',
  applications: [
    'Seed Germination Media',
    'Nursery & Horticulture',
    'Soil Conditioning',
    'Polyhouse & Greenhouse Use',
  ],
  technicalSpecs: [
    { label: 'Form Factor', value: 'Ready-to-Use Loose Cocopeat' },
    { label: 'pH Range', value: '5.5 – 6.8 (Balanced for Root Uptake)' },
    { label: 'Electrical Conductivity', value: 'Low EC Washed Grade (< 0.5 mS/cm)' },
    { label: 'Water Retention', value: 'Up to 8× Dry Weight Moisture Holding' },
    { label: 'Packaging Options', value: '25 kg / 50 kg Commercial Nursery Sacks' },
    { label: 'Supply Format', value: 'Retail Pickups & Full-Truck Bulk Orders' },
  ],
} as const;

export interface ValuePillar {
  id: string;
  index: string;
  title: string;
  description: string;
  highlight: string;
  accentTone: 'primary' | 'secondary';
}

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'quality',
    index: '01',
    title: 'Quality Agricultural Products',
    description:
      'Dependable thermoformed plug trays and clean, washed cocopeat engineered for uniform germination across every seasonal batch.',
    highlight: 'UV-stabilized trays & low-EC washed media',
    accentTone: 'primary',
  },
  {
    id: 'sizes',
    index: '02',
    title: 'Multiple Seedling Tray Sizes',
    description:
      'Six cell counts from 42 to 126 cells to match root depth and nursery bench spacing for cucurbits, vegetables, and ornamentals.',
    highlight: '42 · 60 · 70 · 102 · 104 · 126 Cells',
    accentTone: 'primary',
  },
  {
    id: 'support',
    index: '03',
    title: 'Reliable Customer Support',
    description:
      'Direct assistance on phone and WhatsApp for selecting cell volumes, estimating cocopeat sack requirements, and scheduling dispatch.',
    highlight: 'Direct Baramati nursery desk',
    accentTone: 'primary',
  },
  {
    id: 'farmers',
    index: '04',
    title: 'Built for Farmers & Nurseries',
    description:
      'Tailored for polyhouses, shade-net nurseries, vegetable growers, and commercial horticulture estates across western Maharashtra.',
    highlight: 'Baramati, Pune & Maharashtra supply',
    accentTone: 'primary',
  },
  {
    id: 'bulk',
    index: '05',
    title: 'Convenient Bulk Enquiries',
    description:
      'Fast quote turnaround and flexible sack or full-truck dispatches for commercial nurseries, FPOs, and agricultural dealers.',
    highlight: 'Retail pickups to full-truck loads',
    accentTone: 'secondary',
  },
];

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  tone: 'primary' | 'secondary';
}

export const NURSERY_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Select the Appropriate Seedling Tray',
    description:
      'Choose from 42, 60, 70, 102, 104, or 126 cell trays based on your crop root volume and nursery bench space.',
    tone: 'primary',
  },
  {
    stepNumber: 2,
    title: 'Fill the Cells with Prepared Cocopeat',
    description:
      'Fill each tray cell evenly with moist Prakruthi Loose Cocopeat without over-compacting the growing media.',
    tone: 'secondary',
  },
  {
    stepNumber: 3,
    title: 'Sow the Seeds',
    description:
      'Place one seed per cell at the recommended depth and cover lightly with screened cocopeat.',
    tone: 'primary',
  },
  {
    stepNumber: 4,
    title: 'Maintain Suitable Moisture',
    description:
      'Water gently with a fine rose can or overhead misting system so the cocopeat stays uniformly damp.',
    tone: 'primary',
  },
  {
    stepNumber: 5,
    title: 'Watch Healthy Seedlings Grow',
    description:
      'Uniform cell aeration encourages strong white root plugs and sturdy, disease-free stems.',
    tone: 'primary',
  },
  {
    stepNumber: 6,
    title: 'Transplant Seedlings When Ready',
    description:
      'Lift intact root plugs cleanly from the tray cells for low-shock field or polyhouse transplanting.',
    tone: 'secondary',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  detail: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'trays',
    src: MEDIA_ASSETS.productSeedlingTrays,
    alt: 'Multi-cell seedling trays for vegetable nurseries',
    caption: 'Multi-Cell Seedling Trays',
    category: '42–126 Cell Options',
    detail: 'Durable nursery plug trays designed for crisp drainage and repeatable seasonal reuse.',
  },
  {
    id: 'cocopeat',
    src: MEDIA_ASSETS.productCocopeat,
    alt: 'Prakruthi Loose Cocopeat growing medium',
    caption: 'Prakruthi Loose Cocopeat',
    category: 'Growing Media',
    detail: 'Pre-screened, low-EC loose cocopeat ready for direct tray filling and bed conditioning.',
  },
  {
    id: 'germination',
    src: MEDIA_ASSETS.stepSowGerminate,
    alt: 'Seed germination inside moist cocopeat cells',
    caption: 'Seed Germination in Cocopeat',
    category: 'Germination Stage',
    detail: 'Even moisture retention across tray cells supports uniform cotyledon emergence.',
  },
  {
    id: 'nursery-plants',
    src: MEDIA_ASSETS.galleryNurseryPlants,
    alt: 'Healthy nursery plants growing in polyhouse trays',
    caption: 'Thriving Nursery Plants',
    category: 'Commercial Horticulture',
    detail: 'High-density vegetable and fruit saplings flourishing on raised greenhouse benches.',
  },
  {
    id: 'polyhouse',
    src: MEDIA_ASSETS.heroNursery,
    alt: 'Commercial greenhouse nursery rows with seedling trays',
    caption: 'Polyhouse & Greenhouse Setup',
    category: 'Protected Cultivation',
    detail: 'Structured shade-net nursery rows optimized for Maharashtra commercial growers.',
  },
  {
    id: 'transplanting',
    src: MEDIA_ASSETS.stepTransplantFarmer,
    alt: 'Farmer using seedling trays for field transplanting',
    caption: 'Field Transplanting',
    category: 'Root Plug Establishment',
    detail: 'Intact cocopeat root plugs minimize transplant shock and accelerate field establishment.',
  },
];

export const ENQUIRY_PRODUCT_OPTIONS = [
  'Seedling Trays - 42 Cells',
  'Seedling Trays - 60 Cells',
  'Seedling Trays - 70 Cells',
  'Seedling Trays - 102 Cells',
  'Seedling Trays - 104 Cells',
  'Seedling Trays - 126 Cells',
  'Prakruthi Cocopeat (Loose Cocopeat)',
  'Both Seedling Trays & Prakruthi Cocopeat',
] as const;

export type PageRoute = 'home' | 'products';
