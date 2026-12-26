export type MachineCategory =
  | 'cnc'
  | 'vmc'
  | 'conventional'
  | 'expansion';

export interface MachineSpec {
  id: string;
  category: MachineCategory;
  categoryLabel: string;
  makeModel: string;
  specLabel: string;
  specValue: string;
  brochureNote?: string;
  quantityDisplay: string;
  expectedBy?: string;
}

export interface MetrologyInstrument {
  sNo: number;
  description: string;
  idNo: string;
  range: string;
  make: string;
}

export type SectorId =
  | 'automotive'
  | 'ev'
  | 'petrochemical'
  | 'telecom';

export interface CustomerRow {
  id: number;
  customer: string;
  location?: string;
  products: string;
  endUsers: string[];
  sector: SectorId;
}

export interface MachinedSample {
  id: string;
  name: string;
  brochurePage: number;
  imgSlug: string;
}

export interface FacilityUnit {
  id: string;
  unitName: string;
  designation: string;
  surveyOrPlot: string;
  addressLines: string[];
  fullAddress: string;
  mapsQuery: string;
}

export interface ManagingPartner {
  name: string;
  role: string;
  phone: string;
  phoneHref: string;
  email: string;
}

export const NTI_COMPANY = {
  name: 'New Tech Industries',
  shortName: 'NTI',
  established: 2001,
  certifications: ['IATF 16949:2016', 'ISO 9001:2015'],
  coreOfferings:
    'Manufacturers of CNC/VMC Precision Machined Parts, Automotive Components, SPM, Jigs & Fixtures.',
  infrastructure: {
    buildupAreaSqFt: 15000,
    solarKva: 26,
    gensetKva: 82.5,
    unitsCount: 3,
    existingCncVmcCount: 20,
    expansionMachinesCount: 8,
  },
  gstin: '33AAFFN3148K1Z9',
  generalEmail: 'Info@newtechmmnagar.com',
  qualityPolicy:
    'We are committed to satisfy our customers by supplying quality products at right time. This will be achieved through continual improvement in all activities by total employee involvement.',
};

export const NTI_MACHINERY: MachineSpec[] = [
  // CNC Turning Centres (10 Nos. — Pages 11–13)
  {
    id: 'cnc-galaxy-135',
    category: 'cnc',
    categoryLabel: 'CNC Turning Centre',
    makeModel: 'Galaxy',
    specLabel: 'Chuck Size',
    specValue: 'Ø135mm',
    quantityDisplay: '2 Nos.',
  },
  {
    id: 'cnc-parisudh-200',
    category: 'cnc',
    categoryLabel: 'CNC Turning Centre',
    makeModel: 'Parisudh',
    specLabel: 'Chuck Size',
    specValue: 'Ø200mm',
    quantityDisplay: '2 Nos.',
  },
  {
    id: 'cnc-parisudh-250',
    category: 'cnc',
    categoryLabel: 'CNC Turning Centre',
    makeModel: 'Parisudh',
    specLabel: 'Chuck Size',
    specValue: 'Ø250mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'cnc-pride',
    category: 'cnc',
    categoryLabel: 'CNC Turning Centre',
    makeModel: 'Pride',
    specLabel: 'Chuck Size',
    specValue: 'Ø165mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'cnc-jyoti-dx60',
    category: 'cnc',
    categoryLabel: 'CNC Turning Centre',
    makeModel: 'Jyoti DX60',
    specLabel: 'Chuck Size',
    specValue: 'Ø135mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'cnc-gedee-weiler',
    category: 'cnc',
    categoryLabel: 'CNC Turning Centre',
    makeModel: 'Gedee Weiler',
    specLabel: 'Chuck Size',
    specValue: 'Ø135mm',
    quantityDisplay: '3 Nos.',
  },

  // Vertical Machining Centres — VMC (10 Nos. — Pages 14–17)
  {
    id: 'vmc-stm-vl850',
    category: 'vmc',
    categoryLabel: 'Vertical Machining Centre (VMC)',
    makeModel: 'STM VL850',
    specLabel: 'Stroke',
    specValue: '850 × 500 × 500mm',
    brochureNote: 'With 200mm 4th Axis',
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-cosmos-cvm1160',
    category: 'vmc',
    categoryLabel: 'Vertical Machining Centre (VMC)',
    makeModel: 'Cosmos CVM1160',
    specLabel: 'Stroke',
    specValue: '1100 × 650 × 850mm',
    brochureNote: 'With 250mm 4th Axis',
    quantityDisplay: '4 Nos.',
  },
  {
    id: 'vmc-bfw-agni',
    category: 'vmc',
    categoryLabel: 'Vertical Machining Centre (VMC)',
    makeModel: 'BFW Agni BMV45+ TC24',
    specLabel: 'Stroke',
    specValue: '850 × 500 × 500mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-ams-mcv400',
    category: 'vmc',
    categoryLabel: 'Vertical Machining Centre (VMC)',
    makeModel: 'AMS MCV 400',
    specLabel: 'Stroke',
    specValue: '600 × 450 × 500mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-kitamura',
    category: 'vmc',
    categoryLabel: 'Vertical Machining Centre (VMC)',
    makeModel: 'Kitamura',
    specLabel: 'Stroke',
    specValue: '300 × 250 × 300mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-hurco',
    category: 'vmc',
    categoryLabel: 'Vertical Machining Centre (VMC)',
    makeModel: 'Hurco',
    specLabel: 'Stroke',
    specValue: '650 × 400 × 500mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-bfw-omega-duo',
    category: 'vmc',
    categoryLabel: 'Vertical Machining Centre (VMC)',
    makeModel: 'BFW Omega Duo',
    specLabel: 'Stroke',
    specValue: '700 × 450 × 330mm',
    brochureNote: 'Twin Spindle VMC',
    quantityDisplay: '1 No.',
  },

  // Conventional Machines (Pages 11, 18, 19)
  {
    id: 'conv-drilling-premier',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Drilling Machine (Premier)',
    specLabel: 'Size',
    specValue: '3/4" & 1/2"',
    quantityDisplay: '1 No. Each',
  },
  {
    id: 'conv-tapping-itco',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Drilling cum Tapping (ITCO)',
    specLabel: 'Capacity',
    specValue: 'Up to 12mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-power-press',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Power Press / Mechanical Press',
    specLabel: 'Capacity',
    specValue: '50 Ton',
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-hydraulic-press',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Hydraulic Press',
    specLabel: 'Category',
    specValue: 'Conventional Machines',
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-lathes',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Conventional Lathe',
    specLabel: 'Size / Centre Height',
    specValue: '7 ft (14" CH) & 4.5 ft (7" CH)',
    quantityDisplay: '1 No. Each',
  },
  {
    id: 'conv-bandsaw-laxon',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Band Saw Cutting Machine (Laxon)',
    specLabel: 'Capacity',
    specValue: '200mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-autobundle-laxon',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Auto Bundle Cutting Machine (Laxon)',
    specLabel: 'Capacity',
    specValue: '200mm',
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-vibro-polish',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'Vibro Polishing Machine',
    specLabel: 'Category',
    specValue: 'Conventional Machines',
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-tig-arc',
    category: 'conventional',
    categoryLabel: 'Conventional Machines',
    makeModel: 'TIG/ARC',
    specLabel: 'Category',
    specValue: 'Conventional Machines',
    quantityDisplay: 'Not specified',
  },

  // Business Expansion Plan Machinery (Page 26 — 8 Machines)
  {
    id: 'exp-jyoti-dx60',
    category: 'expansion',
    categoryLabel: 'CNC Machines',
    makeModel: 'Jyoti DX60',
    specLabel: 'Category',
    specValue: 'CNC Machine',
    quantityDisplay: '2 Nos.',
    expectedBy: "End Aug'26",
  },
  {
    id: 'exp-jyoti-dx200',
    category: 'expansion',
    categoryLabel: 'CNC Machines',
    makeModel: 'Jyoti DX200',
    specLabel: 'Category',
    specValue: 'CNC Machine',
    quantityDisplay: '2 Nos.',
    expectedBy: "End Aug'26",
  },
  {
    id: 'exp-lmw-cnc',
    category: 'expansion',
    categoryLabel: 'CNC Machines',
    makeModel: 'LMW',
    specLabel: 'Category',
    specValue: 'CNC Machine',
    quantityDisplay: '2 Nos.',
    expectedBy: "End Aug'26",
  },
  {
    id: 'exp-bfw-duo-bt40',
    category: 'expansion',
    categoryLabel: 'VMC Machines',
    makeModel: 'BFW Duo BT40',
    specLabel: 'Category',
    specValue: 'VMC Machine',
    quantityDisplay: '1 No.',
    expectedBy: "End Sep'26",
  },
  {
    id: 'exp-cosmos-cvm800',
    category: 'expansion',
    categoryLabel: 'VMC Machines',
    makeModel: 'Cosmos CVM 800',
    specLabel: 'Category',
    specValue: 'VMC Machine',
    quantityDisplay: '1 No.',
    expectedBy: "End Aug'26",
  },
];

// Page 24 — Exact list only
export const NTI_MATERIALS: string[] = [
  'Stainless Steel',
  'Alloy Steel',
  'Cast Iron',
  'Aluminium',
  'Brass',
  'Copper',
];

// Page 24 — Exact list only
export const NTI_SURFACE_FINISHES: string[] = [
  'Plating',
  'Anodizing',
  'Blackening',
  'Nitriding',
  'Heat Treatment',
];

// Pages 6–8 — Exact 22 rows from "LIST OF INSTRUMENTS"
export const NTI_INSTRUMENTS: MetrologyInstrument[] = [
  { sNo: 1, description: 'CMM', idNo: 'CMM-01', range: '800 × 1000 × 600mm', make: 'Accurate' },
  { sNo: 2, description: 'VMM - CNC', idNo: 'VMM-01', range: '200 × 150 × 150mm', make: 'Omega' },
  { sNo: 3, description: 'Digital Height Gauge', idNo: 'NT/HT/02', range: '0–600mm', make: 'Insize' },
  { sNo: 4, description: 'Surface Roughness Tester', idNo: 'NT/SUR/01', range: '160µm', make: 'Insize' },
  { sNo: 5, description: 'Tool Microscope', idNo: 'NT/TM/01', range: '25 × 25mm', make: 'ME' },
  { sNo: 6, description: 'Granite Surface Plate', idNo: 'NT/SG/01', range: '1500 × 1000mm', make: 'Alfa' },
  { sNo: 7, description: 'Dial Test Indicator', idNo: 'TUM 530', range: '0.01–0.8mm', make: 'Mitutoyo' },
  { sNo: 8, description: 'Digital Height Gauge', idNo: 'C1405150135', range: '0–300mm', make: 'Baker' },
  { sNo: 9, description: 'Digital Height Gauge', idNo: 'NT/HT/02', range: '0–600mm', make: 'Insize' },
  { sNo: 10, description: 'External Micrometer (Point Type)', idNo: '5891503', range: '0–25mm', make: 'Mitutoyo' },
  { sNo: 11, description: 'External Micrometer', idNo: '703041', range: '25–50mm', make: 'Yamayo' },
  { sNo: 12, description: 'External Micrometer', idNo: 'NTI/QC', range: '50–75mm', make: 'Yamayo' },
  { sNo: 13, description: 'Bore Gauge', idNo: '611582', range: '18–35mm', make: 'Yamayo' },
  { sNo: 14, description: 'Bore Gauge', idNo: '611134', range: '35–60mm', make: 'Yamayo' },
  { sNo: 15, description: 'Dial Gauge', idNo: '6B04591', range: '0.01–10mm', make: 'Yamayo' },
  { sNo: 16, description: 'Digital Caliper', idNo: '309161103', range: '0–200mm', make: 'Insize' },
  { sNo: 17, description: 'External Micrometer', idNo: '808383', range: '0–25mm', make: 'Yamayo' },
  { sNo: 18, description: 'Dial Gauge', idNo: 'K1648', range: '0.01–10mm', make: 'Baker' },
  { sNo: 19, description: 'Digital Caliper', idNo: '1305152174', range: '0–150mm', make: 'Insize' },
  { sNo: 20, description: 'Dial Gauge', idNo: 'FZD444', range: '0.01–50mm', make: 'Mitutoyo' },
  { sNo: 21, description: 'Surface Roughness Tester', idNo: 'NT/SUR/01', range: '160µm', make: 'Insize' },
  { sNo: 22, description: 'Dial Test Indicator', idNo: 'GCR283', range: '0.01–0.8mm', make: 'Mitutoyo' },
];

export const NTI_QUALITY_CONTROL_EQUIPMENT: Array<{ title: string; spec?: string }> = [
  { title: 'Granite Surface Table', spec: 'Size: 1500 × 1000mm • Make: Alfa' },
  { title: 'Digital Air Gauge Unit' },
  { title: '0–600mm Digital Height Gauge' },
  { title: 'Toolmakers Microscope' },
  { title: 'Bench Centre' },
  { title: 'Surface Roughness Tester' },
];

// Customer sectors derived directly from Page 4 "MAJOR CUSTOMERS" table
export const NTI_SECTORS: Array<{ id: SectorId; label: string }> = [
  { id: 'automotive', label: 'Automotive' },
  { id: 'ev', label: 'EV Parts' },
  { id: 'petrochemical', label: 'Petrochemical' },
  { id: 'telecom', label: 'Telecommunication' },
];

// Page 4 — Exact 9 rows from "MAJOR CUSTOMERS"
export const NTI_CUSTOMERS: CustomerRow[] = [
  {
    id: 1,
    customer: 'M/s IM Gears',
    location: 'Vengaivasal',
    products: 'Gear Parts for Four Wheeler and two Wheelers',
    endUsers: ['Harley Davidson', 'Renault Nissan', 'TVS', 'BorgWarner'],
    sector: 'automotive',
  },
  {
    id: 2,
    customer: 'M/s. R. Stahl Pvt. Ltd.',
    location: 'Malrosapuram, Singaperumal Koil, Chennai',
    products: 'Machining of all types of Electrical accessories used in petrochemical industries',
    endUsers: ['Reliance', 'Indian Oil Corp.'],
    sector: 'petrochemical',
  },
  {
    id: 3,
    customer: 'M/s Madras Engineering Industries',
    location: 'Mahindra World City',
    products: 'Piston Housing, Gear Fuel Pumps',
    endUsers: ['All OEMs'],
    sector: 'automotive',
  },
  {
    id: 4,
    customer: 'M/s Chime Polymers',
    location: 'Chennai',
    products: 'Vespel Bush, Washer etc…',
    endUsers: ['BMW'],
    sector: 'automotive',
  },
  {
    id: 5,
    customer: 'M/s. IP Rings',
    location: 'Maraimalai Nagar',
    products: 'Cam Ring',
    endUsers: ['TATA', 'Ashok Leyland', 'Mahindra'],
    sector: 'automotive',
  },
  {
    id: 6,
    customer: 'M/s. Excel Die Castings',
    location: 'Thirumudivakkam',
    products: 'Inner Core, Intermediate Bracket',
    endUsers: ['PHI', 'Sujan', 'Takada'],
    sector: 'automotive',
  },
  {
    id: 7,
    customer: 'M/s. Auto International Pvt Ltd',
    products: 'Steering Tie Rod, Ball Stud, Etc',
    endUsers: ['Rane'],
    sector: 'automotive',
  },
  {
    id: 8,
    customer: 'M/s. Sona Comstar',
    location: 'MM Nagar',
    products: 'EV parts',
    endUsers: ['TVS', 'Royal Enfield'],
    sector: 'ev',
  },
  {
    id: 9,
    customer: 'M/s. CX Precision Mechanical (India) Pvt Ltd',
    location: 'Nellore',
    products: 'Telecommunication Parts',
    endUsers: ['BSNL', 'Jio'],
    sector: 'telecom',
  },
];

// Pages 20, 22, 23, 24 — Only captioned machining samples from the brochure
export const NTI_MACHINED_SAMPLES: MachinedSample[] = [
  { id: 'cylinder-head', name: 'Cylinder Head', brochurePage: 20, imgSlug: 'part-cylinder-head' },
  { id: 'head', name: 'Head', brochurePage: 20, imgSlug: 'part-head-cap' },
  { id: 'piston', name: 'Piston', brochurePage: 20, imgSlug: 'part-piston' },
  { id: 'cylinder-piston', name: 'Cylinder Piston', brochurePage: 20, imgSlug: 'part-cylinder-piston' },
  { id: 'pb-modules', name: 'PB Modules', brochurePage: 20, imgSlug: 'part-pb-modules' },
  { id: 'bus-bars', name: 'Bus bars', brochurePage: 20, imgSlug: 'part-bus-bars' },
  { id: 'heat-sink', name: 'Heat Sink', brochurePage: 22, imgSlug: 'part-heat-sink' },
  { id: 'ball-joint', name: 'Ball Joint', brochurePage: 22, imgSlug: 'part-ball-joint' },
  { id: 'jhq-bracket', name: 'JHQ Bracket', brochurePage: 22, imgSlug: 'part-jhq-bracket' },
  { id: 'piston-housing', name: 'Piston Housing', brochurePage: 22, imgSlug: 'part-piston-housing' },
  { id: 'spline-shaft-yoke', name: 'Spline Shaft', brochurePage: 23, imgSlug: 'part-cast-yoke' },
  { id: 'spline-shaft', name: 'Spline Shaft', brochurePage: 23, imgSlug: 'part-spline-shaft' },
  { id: 'insert-ring', name: 'Insert Ring', brochurePage: 23, imgSlug: 'part-insert-ring' },
  { id: 'output-shaft', name: 'Output Shaft', brochurePage: 23, imgSlug: 'part-output-shaft' },
  { id: 'e501-castings', name: 'E501 Castings', brochurePage: 24, imgSlug: 'part-e501-castings' },
];

// Page 3 — Exact locations only
export const NTI_FACILITIES: FacilityUnit[] = [
  {
    id: 'unit-1',
    unitName: 'Site Location Unit-I',
    designation: 'Office & Works',
    surveyOrPlot: 'Survey No. 157/3',
    addressLines: [
      'Survey No. 157/3, Gudalur Village,',
      'Maraimalai Nagar,',
      'Chengapattu Dist - 603 204.',
      'Tamil Nadu, India.',
    ],
    fullAddress:
      'Survey No. 157/3, Gudalur Village, Maraimalai Nagar, Chengapattu Dist - 603 204. Tamil Nadu, India.',
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Survey+No+157+3+Gudalur+Village+Maraimalai+Nagar+Chengalpattu+603204',
  },
  {
    id: 'unit-2',
    unitName: 'Works Location Unit-II',
    designation: 'Works',
    surveyOrPlot: 'Survey No. 157/9',
    addressLines: [
      'Survey No. 157/9, Gudalur Village,',
      'Maraimalai Nagar,',
      'Chengapattu Dist - 603 204.',
      'Tamil Nadu, India.',
    ],
    fullAddress:
      'Survey No. 157/9, Gudalur Village, Maraimalai Nagar, Chengapattu Dist - 603 204. Tamil Nadu, India.',
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Survey+No+157+9+Gudalur+Village+Maraimalai+Nagar+Chengalpattu+603204',
  },
  {
    id: 'unit-3',
    unitName: 'Fabrication Unit',
    designation: 'Fabrication Unit',
    surveyOrPlot: "No 199, SIDCO Women's Estate",
    addressLines: [
      "No 199, SIDCO Women's Estate,",
      'Kattur, Thirumullaivoyal,',
      'Chennai 600062.',
    ],
    fullAddress: "No 199, SIDCO Women's Estate, Kattur, Thirumullaivoyal, Chennai 600062.",
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=No+199+SIDCO+Womens+Estate+Kattur+Thirumullaivoyal+Chennai+600062',
  },
];

// Page 3 — Managing Partners
export const NTI_PARTNERS: ManagingPartner[] = [
  {
    name: 'J. Balachandar',
    role: 'Managing Partner',
    phone: '+91 9840725270',
    phoneHref: 'tel:+919840725270',
    email: 'balanewtech@yahoo.co.in',
  },
  {
    name: 'D. Jayakrishnan',
    role: 'Managing Partner',
    phone: '+91 9884714277',
    phoneHref: 'tel:+919884714277',
    email: 'jknewtech@gmail.com',
  },
];
