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
  axisCapability?: string;
  quantity: number;
  quantityDisplay: string;
  expectedBy?: string;
}

export interface MetrologyInstrument {
  sNo: number;
  description: string;
  idNo: string;
  range: string;
  make: string;
  featured?: boolean;
  category: 'cmm-vmm' | 'surface-optical' | 'micrometer-bore' | 'height-caliper-dial';
}

export type SectorId =
  | 'automotive'
  | 'ev'
  | 'petrochemical'
  | 'telecom';

export interface CustomerOEM {
  id: number;
  customer: string;
  location?: string;
  products: string;
  endUsers: string[];
  sector: SectorId;
}

export interface MachinedPart {
  id: string;
  name: string;
  sector: SectorId;
  sectorLabel: string;
  materials: string[];
  process: string[];
  inspectionMethod: string;
  summary: string;
  imageSrc: string;
}

export interface FacilityUnit {
  id: string;
  unitName: string;
  role: string;
  addressLines: string[];
  fullAddress: string;
  surveyOrPlot: string;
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
  yearsExperience: 25,
  certifications: ['IATF 16949:2016', 'ISO 9001:2015'],
  coreOfferings:
    'Manufacturers of CNC/VMC Precision Machined Parts, Automotive Components, SPM (Special Purpose Machines), Jigs & Fixtures.',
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

export const NTI_TELEMETRY_METRICS = [
  {
    id: 'established',
    numericTarget: 2001,
    prefix: '',
    suffix: '',
    displayText: '2001',
    label: 'Established',
    sublabel: '25+ Years of Precision Engineering',
  },
  {
    id: 'certifications',
    numericTarget: 16949,
    prefix: 'IATF ',
    suffix: ':2016',
    displayText: 'IATF 16949:2016 & ISO 9001:2015',
    label: 'Certified Quality Systems',
    sublabel: 'Automotive-grade zero-defect discipline',
  },
  {
    id: 'area',
    numericTarget: 15000,
    prefix: '',
    suffix: ' Sq. Ft.',
    displayText: '15,000 Sq. Ft.',
    label: 'Total Buildup Area',
    sublabel: 'Across 3 Dedicated Manufacturing Units',
  },
  {
    id: 'fleet',
    numericTarget: 20,
    prefix: '',
    suffix: '+ CNC & VMC',
    displayText: '20+ CNC & VMC',
    label: 'Active Production Fleet',
    sublabel: '+8 Machines in 2026 Expansion Plan',
  },
  {
    id: 'power',
    numericTarget: 26,
    prefix: '',
    suffix: ' KVA Solar',
    displayText: '26 KVA Solar + 82.5 KVA Genset',
    label: 'Sustainable & Uninterrupted Power',
    sublabel: 'Solar-backed continuous production uptime',
  },
];

export const NTI_MACHINERY: MachineSpec[] = [
  // CNC Turning Centers (10 Existing)
  {
    id: 'cnc-galaxy-135',
    category: 'cnc',
    categoryLabel: 'CNC Turning Center',
    makeModel: 'Galaxy',
    specLabel: 'Chuck Size',
    specValue: 'Ø135mm',
    axisCapability: '2-Axis CNC Turning',
    quantity: 2,
    quantityDisplay: '2 Nos.',
  },
  {
    id: 'cnc-parisudh-200',
    category: 'cnc',
    categoryLabel: 'CNC Turning Center',
    makeModel: 'Parisudh',
    specLabel: 'Chuck Size',
    specValue: 'Ø200mm',
    axisCapability: '2-Axis Heavy Turning',
    quantity: 2,
    quantityDisplay: '2 Nos.',
  },
  {
    id: 'cnc-parisudh-250',
    category: 'cnc',
    categoryLabel: 'CNC Turning Center',
    makeModel: 'Parisudh',
    specLabel: 'Chuck Size',
    specValue: 'Ø250mm',
    axisCapability: 'Large-Diameter Chucking',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'cnc-pride-torpedo',
    category: 'cnc',
    categoryLabel: 'CNC Turning Center',
    makeModel: 'Pride (Torpedo)',
    specLabel: 'Chuck Size',
    specValue: 'Ø165mm',
    axisCapability: 'High-Speed Turning',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'cnc-jyoti-dx60',
    category: 'cnc',
    categoryLabel: 'CNC Turning Center',
    makeModel: 'Jyoti DX60',
    specLabel: 'Chuck Size',
    specValue: 'Ø135mm',
    axisCapability: 'Precision Compact Turning',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'cnc-gedee-weiler',
    category: 'cnc',
    categoryLabel: 'CNC Turning Center',
    makeModel: 'Gedee Weiler',
    specLabel: 'Chuck Size',
    specValue: 'Ø135mm',
    axisCapability: 'Precision Batch Turning',
    quantity: 3,
    quantityDisplay: '3 Nos.',
  },

  // Vertical Machining Centers - VMC (10 Existing)
  {
    id: 'vmc-stm-vl850',
    category: 'vmc',
    categoryLabel: 'VMC & 4th-Axis',
    makeModel: 'STM VL850',
    specLabel: 'XYZ Stroke',
    specValue: '850 × 500 × 500mm',
    axisCapability: 'With 200mm 4th Axis',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-cosmos-cvm1160',
    category: 'vmc',
    categoryLabel: 'VMC & 4th-Axis',
    makeModel: 'Cosmos CVM1160',
    specLabel: 'XYZ Stroke',
    specValue: '1100 × 650 × 850mm',
    axisCapability: 'With 250mm 4th Axis',
    quantity: 4,
    quantityDisplay: '4 Nos.',
  },
  {
    id: 'vmc-bfw-agni',
    category: 'vmc',
    categoryLabel: 'VMC & 4th-Axis',
    makeModel: 'BFW Agni BMV45+ TC24',
    specLabel: 'XYZ Stroke',
    specValue: '850 × 500 × 500mm',
    axisCapability: '24-Tool ATC Vertical Mill',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-ams-mcv400',
    category: 'vmc',
    categoryLabel: 'VMC & 4th-Axis',
    makeModel: 'AMS MCV 400',
    specLabel: 'XYZ Stroke',
    specValue: '600 × 450 × 500mm',
    axisCapability: 'High-Rigidity Vertical Mill',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-kitamura-zero',
    category: 'vmc',
    categoryLabel: 'VMC & 4th-Axis',
    makeModel: 'Kitamura Mycenter Zero',
    specLabel: 'XYZ Stroke',
    specValue: '300 × 250 × 300mm',
    axisCapability: 'High-Speed Micro Precision',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-hurco-vm10',
    category: 'vmc',
    categoryLabel: 'VMC & 4th-Axis',
    makeModel: 'Hurco VM10',
    specLabel: 'XYZ Stroke',
    specValue: '650 × 400 × 500mm',
    axisCapability: 'Conversational & 3D Contouring',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'vmc-bfw-omega-duo',
    category: 'vmc',
    categoryLabel: 'Twin Spindle VMC',
    makeModel: 'BFW Omega Duo',
    specLabel: 'XYZ Stroke',
    specValue: '700 × 450 × 330mm',
    axisCapability: 'Twin Spindle VMC (2× Output)',
    quantity: 1,
    quantityDisplay: '1 No.',
  },

  // Conventional & Support Machines
  {
    id: 'conv-drilling-premier',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Drilling Machine (Premier)',
    specLabel: 'Chuck Capacity',
    specValue: '3/4" & 1/2"',
    axisCapability: 'Secondary Hole Operations',
    quantity: 2,
    quantityDisplay: '2 Nos. (1 each)',
  },
  {
    id: 'conv-tapping-itco',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Drilling cum Tapping (ITCO)',
    specLabel: 'Capacity',
    specValue: 'Up to 12mm',
    axisCapability: 'Precision Thread Tapping',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-power-press',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Power Press',
    specLabel: 'Press Capacity',
    specValue: '50 Ton',
    axisCapability: 'Blanking & Forming',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-hydraulic-press',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Hydraulic Press',
    specLabel: 'Operation',
    specValue: 'Press-Fit & Straightening',
    axisCapability: 'Controlled Hydraulic Force',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-lathes',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Conventional Lathes',
    specLabel: 'Bed / Center Height',
    specValue: '7 ft (14" CH) & 4.5 ft (7" CH)',
    axisCapability: 'Toolroom & Fixture Turning',
    quantity: 2,
    quantityDisplay: '2 Nos. (1 each)',
  },
  {
    id: 'conv-bandsaw-laxon',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Band Saw Cutting Machine (Laxon)',
    specLabel: 'Bar Capacity',
    specValue: '200mm',
    axisCapability: 'Raw Billet Sizing',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-autobundle-laxon',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Auto Bundle Cutting Machine (Laxon)',
    specLabel: 'Bundle Capacity',
    specValue: '200mm',
    axisCapability: 'Automated Multi-Bar Sawing',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-vibro-polish',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'Vibro Polishing Machine',
    specLabel: 'Surface Prep',
    specValue: 'Batch Deburring & Polishing',
    axisCapability: 'Edge Radiusing & Finish',
    quantity: 1,
    quantityDisplay: '1 No.',
  },
  {
    id: 'conv-tig-arc-200',
    category: 'conventional',
    categoryLabel: 'Conventional & Support',
    makeModel: 'TIG/ARC 200 Welding Machine',
    specLabel: 'Output Rating',
    specValue: '200A DC Inverter',
    axisCapability: 'Fabrication & Fixture Welding',
    quantity: 1,
    quantityDisplay: '1 No.',
  },

  // 2026 Business Expansion Fleet (8 Machines)
  {
    id: 'exp-jyoti-dx60',
    category: 'expansion',
    categoryLabel: '2026 Expansion — CNC',
    makeModel: 'Jyoti DX60',
    specLabel: 'Machine Type',
    specValue: 'High-Speed CNC Turning Center',
    axisCapability: '2026 Capacity Addition',
    quantity: 2,
    quantityDisplay: '2 Nos.',
    expectedBy: "End Aug '26",
  },
  {
    id: 'exp-jyoti-dx200',
    category: 'expansion',
    categoryLabel: '2026 Expansion — CNC',
    makeModel: 'Jyoti DX200',
    specLabel: 'Machine Type',
    specValue: 'Heavy-Duty CNC Turning Center',
    axisCapability: '2026 Capacity Addition',
    quantity: 2,
    quantityDisplay: '2 Nos.',
    expectedBy: "End Aug '26",
  },
  {
    id: 'exp-lmw-cnc',
    category: 'expansion',
    categoryLabel: '2026 Expansion — CNC',
    makeModel: 'LMW CNC Turning',
    specLabel: 'Machine Type',
    specValue: 'Precision Production CNC Lathe',
    axisCapability: '2026 Capacity Addition',
    quantity: 2,
    quantityDisplay: '2 Nos.',
    expectedBy: "End Aug '26",
  },
  {
    id: 'exp-bfw-duo-bt40',
    category: 'expansion',
    categoryLabel: '2026 Expansion — VMC',
    makeModel: 'BFW Duo BT40',
    specLabel: 'Machine Type',
    specValue: 'Twin-Spindle BT40 VMC',
    axisCapability: '2026 Capacity Addition',
    quantity: 1,
    quantityDisplay: '1 No.',
    expectedBy: "End Sep '26",
  },
  {
    id: 'exp-cosmos-cvm800',
    category: 'expansion',
    categoryLabel: '2026 Expansion — VMC',
    makeModel: 'Cosmos CVM 800',
    specLabel: 'Machine Type',
    specValue: 'Vertical Machining Center',
    axisCapability: '2026 Capacity Addition',
    quantity: 1,
    quantityDisplay: '1 No.',
    expectedBy: "End Aug '26",
  },
];

export const NTI_MATERIALS = [
  {
    name: 'Stainless Steel',
    grades: 'SS 304, SS 316, SS 410, 17-4 PH',
    application: 'Petrochemical valves, shafts, corrosion-critical assemblies',
  },
  {
    name: 'Alloy Steel',
    grades: 'EN19, EN24, 20MnCr5, 4140, SCM440',
    application: 'High-torque spline shafts, gears, tie rods, cam rings',
  },
  {
    name: 'Cast Iron',
    grades: 'FG 260 Grey Iron, SG 400/500 Ductile',
    application: 'Piston housings, pump bodies, E501 castings',
  },
  {
    name: 'Aluminium',
    grades: '6061-T6, 6082, A356, ADC12 Die Castings',
    application: 'EV brackets, telecom enclosures, heat sinks, JHQ brackets',
  },
  {
    name: 'Brass',
    grades: 'IS 319 Free-Cutting Brass, C36000',
    application: 'Bus bars, electrical terminal blocks, precision inserts',
  },
  {
    name: 'Copper',
    grades: 'ETP Electrolytic Copper, OFHC',
    application: 'High-conductivity EV & petrochemical bus bars, contacts',
  },
];

export const NTI_SURFACE_FINISHES = [
  {
    name: 'Plating',
    spec: 'Zinc, Nickel, Tin & Chrome Electroplating',
    note: 'End-to-end outsourced management with incoming QC verification',
  },
  {
    name: 'Anodizing',
    spec: 'Clear, Black & Color Hard Anodizing (Al)',
    note: 'Corrosion & dielectric protection for EV, PB modules, and telecom parts',
  },
  {
    name: 'Blackening',
    spec: 'Hot Alkaline Black Oxide Coating',
    note: 'Dimensional-neutral rust protection for alloy steel & cast iron',
  },
  {
    name: 'Nitriding',
    spec: 'Gas & Plasma Nitriding Case Hardening',
    note: 'High surface hardness with minimal distortion on spline & output shafts',
  },
  {
    name: 'Heat Treatment',
    spec: 'Case Carburizing, Induction & Vacuum Hardening',
    note: 'Rockwell hardness certified prior to finish turning/grinding',
  },
];

export const NTI_INSTRUMENTS: MetrologyInstrument[] = [
  {
    sNo: 1,
    description: 'CMM with 5-Axis Probe',
    idNo: 'CMM-01',
    range: '800 × 1000 × 600mm',
    make: 'Accurate (Spectra)',
    featured: true,
    category: 'cmm-vmm',
  },
  {
    sNo: 2,
    description: 'Vision Measurement Machine 3D-CNC (VMM)',
    idNo: 'VMM-01',
    range: '250 × 200 × 150mm',
    make: 'Omega',
    featured: true,
    category: 'cmm-vmm',
  },
  {
    sNo: 3,
    description: 'Digital Height Gauge (Unit 1)',
    idNo: 'NT/HT/02',
    range: '0–600mm',
    make: 'Insize',
    category: 'height-caliper-dial',
  },
  {
    sNo: 4,
    description: 'Surface Roughness Tester (Unit 1)',
    idNo: 'NT/SUR/01',
    range: '160µm',
    make: 'Insize',
    category: 'surface-optical',
  },
  {
    sNo: 5,
    description: 'Toolmakers Microscope',
    idNo: 'NT/TM/01',
    range: '25 × 25mm',
    make: 'ME',
    category: 'surface-optical',
  },
  {
    sNo: 6,
    description: 'Granite Surface Plate',
    idNo: 'NT/SG/01',
    range: '1500 × 1000mm',
    make: 'Alfa',
    category: 'surface-optical',
  },
  {
    sNo: 7,
    description: 'Dial Test Indicator',
    idNo: 'TUM 530',
    range: '0.01–0.8mm',
    make: 'Mitutoyo',
    category: 'height-caliper-dial',
  },
  {
    sNo: 8,
    description: 'Digital Height Gauge',
    idNo: 'C1405150135',
    range: '0–300mm',
    make: 'Baker',
    category: 'height-caliper-dial',
  },
  {
    sNo: 9,
    description: 'Digital Height Gauge (Unit 2)',
    idNo: 'NT/HT/02-B',
    range: '0–600mm',
    make: 'Insize',
    category: 'height-caliper-dial',
  },
  {
    sNo: 10,
    description: 'External Micrometer (Point Type)',
    idNo: '5891503',
    range: '0–25mm',
    make: 'Mitutoyo',
    category: 'micrometer-bore',
  },
  {
    sNo: 11,
    description: 'External Micrometer',
    idNo: '703041',
    range: '25–50mm',
    make: 'Yamayo',
    category: 'micrometer-bore',
  },
  {
    sNo: 12,
    description: 'External Micrometer',
    idNo: 'NTI/QC',
    range: '50–75mm',
    make: 'Yamayo',
    category: 'micrometer-bore',
  },
  {
    sNo: 13,
    description: 'Bore Gauge',
    idNo: '611582',
    range: '18–35mm',
    make: 'Yamayo',
    category: 'micrometer-bore',
  },
  {
    sNo: 14,
    description: 'Bore Gauge',
    idNo: '611134',
    range: '35–60mm',
    make: 'Yamayo',
    category: 'micrometer-bore',
  },
  {
    sNo: 15,
    description: 'Dial Gauge',
    idNo: '6B04591',
    range: '0.01–10mm',
    make: 'Yamayo',
    category: 'height-caliper-dial',
  },
  {
    sNo: 16,
    description: 'Digital Caliper',
    idNo: '309161103',
    range: '0–200mm',
    make: 'Insize',
    category: 'height-caliper-dial',
  },
  {
    sNo: 17,
    description: 'External Micrometer',
    idNo: '808383',
    range: '0–25mm',
    make: 'Yamayo',
    category: 'micrometer-bore',
  },
  {
    sNo: 18,
    description: 'Dial Gauge',
    idNo: 'K1648',
    range: '0.01–10mm',
    make: 'Baker',
    category: 'height-caliper-dial',
  },
  {
    sNo: 19,
    description: 'Digital Caliper',
    idNo: '1305152174',
    range: '0–150mm',
    make: 'Insize',
    category: 'height-caliper-dial',
  },
  {
    sNo: 20,
    description: 'Dial Gauge',
    idNo: 'FZD444',
    range: '0.01–50mm',
    make: 'Mitutoyo',
    category: 'height-caliper-dial',
  },
  {
    sNo: 21,
    description: 'Surface Roughness Tester (Unit 2)',
    idNo: 'NT/SUR/01-B',
    range: '160µm',
    make: 'Insize',
    category: 'surface-optical',
  },
  {
    sNo: 22,
    description: 'Dial Test Indicator',
    idNo: 'GCR283',
    range: '0.01–0.8mm',
    make: 'Mitutoyo',
    category: 'height-caliper-dial',
  },
  {
    sNo: 23,
    description: 'Digital Air Gauge Unit',
    idNo: 'NT/AIR/01',
    range: '0.001mm Pneumatic Bore Inspection',
    make: 'M.S.P.',
    category: 'surface-optical',
  },
  {
    sNo: 24,
    description: 'Precision Bench Centre',
    idNo: 'NT/BC/01',
    range: 'Concentricity & Runout Check',
    make: 'Standard Metrology',
    category: 'surface-optical',
  },
];

export const NTI_SECTORS: Array<{
  id: SectorId;
  label: string;
  tagline: string;
}> = [
  {
    id: 'automotive',
    label: 'Automotive',
    tagline: 'IATF 16949 powertrain, steering, cam & die-cast precision components',
  },
  {
    id: 'ev',
    label: 'Electric Vehicles',
    tagline: 'High-precision EV drivetrain housings, shafts & thermal modules',
  },
  {
    id: 'petrochemical',
    label: 'Petrochemical & Electrical',
    tagline: 'Explosion-proof electrical accessories, bus bars & rugged housings',
  },
  {
    id: 'telecom',
    label: 'Telecommunications',
    tagline: 'Multi-axis milled RF enclosures, finned heatsinks & chassis parts',
  },
];

export const NTI_CUSTOMERS: CustomerOEM[] = [
  {
    id: 1,
    customer: 'M/s IM Gears',
    location: 'Vengaivasal',
    products: 'Gear Parts for Four-Wheelers & Two-Wheelers',
    endUsers: ['Harley-Davidson', 'Renault Nissan', 'TVS', 'BorgWarner'],
    sector: 'automotive',
  },
  {
    id: 2,
    customer: 'M/s R. Stahl Pvt. Ltd.',
    location: 'Malrosapuram, Singaperumal Koil, Chennai',
    products: 'Machining of Electrical Accessories for Petrochemical Industries',
    endUsers: ['Reliance', 'Indian Oil Corp (IOCL)'],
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
    products: 'Vespel Bush, Washer, etc.',
    endUsers: ['BMW'],
    sector: 'automotive',
  },
  {
    id: 5,
    customer: 'M/s IP Rings',
    location: 'Maraimalai Nagar',
    products: 'Cam Ring',
    endUsers: ['Tata', 'Ashok Leyland', 'Mahindra'],
    sector: 'automotive',
  },
  {
    id: 6,
    customer: 'M/s Excel Die Castings',
    location: 'Thirumudivakkam',
    products: 'Inner Core, Intermediate Bracket',
    endUsers: ['PHI', 'Sujan', 'Takada'],
    sector: 'automotive',
  },
  {
    id: 7,
    customer: 'M/s Auto International Pvt. Ltd.',
    products: 'Steering Tie Rod, Ball Stud, etc.',
    endUsers: ['Rane'],
    sector: 'automotive',
  },
  {
    id: 8,
    customer: 'M/s Sona Comstar',
    location: 'MM Nagar',
    products: 'EV Parts',
    endUsers: ['TVS', 'Royal Enfield'],
    sector: 'ev',
  },
  {
    id: 9,
    customer: 'M/s CX Precision Mechanical (India) Pvt. Ltd.',
    location: 'Nellore',
    products: 'Telecommunication Parts',
    endUsers: ['BSNL', 'Jio'],
    sector: 'telecom',
  },
];

export const NTI_MACHINED_PARTS: MachinedPart[] = [
  {
    id: 'cylinder-head',
    name: 'Cylinder Head',
    sector: 'automotive',
    sectorLabel: 'Automotive & Hydraulics',
    materials: ['Aluminium', 'Alloy Steel'],
    process: ['CNC Turning', 'VMC / 4th-Axis'],
    inspectionMethod: '5-Axis CMM Bore & Port Concentricity Check',
    summary: 'Stepped cylindrical bore head with cross-threaded hydraulic port and concentric mounting flange.',
    imageSrc: '/parts/cylinder-head.jpg',
  },
  {
    id: 'head-cap',
    name: 'Head Cap (Ported)',
    sector: 'automotive',
    sectorLabel: 'Automotive & Hydraulics',
    materials: ['Alloy Steel', 'Aluminium'],
    process: ['CNC Turning', 'VMC / 4th-Axis'],
    inspectionMethod: '3D-CNC VMM Pin-Hole PCD & Thread Check',
    summary: 'CNC-turned hydraulic cylinder closure head featuring twin spanner pin-holes, stepped seat, and radial port.',
    imageSrc: '/parts/head-cap.jpg',
  },
  {
    id: 'piston',
    name: 'Seal Piston',
    sector: 'automotive',
    sectorLabel: 'Automotive & Hydraulics',
    materials: ['Alloy Steel', 'Stainless Steel'],
    process: ['CNC Turning'],
    inspectionMethod: 'Surface Roughness Tester & External Micrometer',
    summary: 'Turned triple-land hydraulic piston head with dual concentric seal grooves and dowel pin locating holes.',
    imageSrc: '/parts/piston.jpg',
  },
  {
    id: 'cylinder-piston',
    name: 'Cylinder Piston',
    sector: 'automotive',
    sectorLabel: 'Automotive & Hydraulics',
    materials: ['Alloy Steel', 'Stainless Steel'],
    process: ['CNC Turning'],
    inspectionMethod: 'External Micrometer & Surface Roughness Tester (160µm)',
    summary: 'Multi-land turned piston spool with dual seal grooves and stepped bearing shoulders.',
    imageSrc: '/parts/cylinder-piston.jpg',
  },
  {
    id: 'pb-modules',
    name: 'PB Modules',
    sector: 'petrochemical',
    sectorLabel: 'Petrochemical & Electrical',
    materials: ['Aluminium', 'Stainless Steel'],
    process: ['CNC Turning', 'VMC / 4th-Axis'],
    inspectionMethod: '3D-CNC Vision Measurement Machine (VMM-01) & Thread Go/No-Go',
    summary: 'Push-button hazardous-area enclosure modules supplied with red/black anodized surface finishing.',
    imageSrc: '/parts/pb-modules.jpg',
  },
  {
    id: 'bus-bars',
    name: 'Bus Bars',
    sector: 'petrochemical',
    sectorLabel: 'Petrochemical & Electrical',
    materials: ['Brass', 'Copper'],
    process: ['VMC / 4th-Axis', 'Drilling & Tapping'],
    inspectionMethod: 'Toolmakers Microscope & Automated Hole Pitch Verification',
    summary: 'Multi-terminal brass and copper distribution bus bars with precision tapped clamping arrays.',
    imageSrc: '/parts/bus-bars.jpg',
  },
  {
    id: 'telecom-enclosures',
    name: 'Telecom Enclosures',
    sector: 'telecom',
    sectorLabel: 'Telecommunications',
    materials: ['Aluminium'],
    process: ['VMC / 4th-Axis', 'Twin Spindle VMC'],
    inspectionMethod: 'CMM 3D Pocket Profile & Flatness Verification (800×1000×600mm)',
    summary: 'Large-format milled aluminum RF chassis with multi-cavity EMI shielding pockets and perimeter cooling fins.',
    imageSrc: '/parts/telecom-enclosures.jpg',
  },
  {
    id: 'telecom-finned',
    name: 'Telecom Finned Housing',
    sector: 'telecom',
    sectorLabel: 'Telecommunications',
    materials: ['Aluminium'],
    process: ['VMC / 4th-Axis'],
    inspectionMethod: '5-Axis CMM Rib Parallelism & Mounting Boss Check',
    summary: 'Deep-finned cast & VMC-machined telecom base-station enclosure backplate engineered for passive heat dissipation.',
    imageSrc: '/parts/telecom-finned.jpg',
  },
  {
    id: 'heat-sink',
    name: 'Heat Sink',
    sector: 'telecom',
    sectorLabel: 'Telecommunications & EV',
    materials: ['Aluminium', 'Copper'],
    process: ['VMC / 4th-Axis'],
    inspectionMethod: 'Digital Height Gauge (0–600mm) & Granite Surface Plate Flatness',
    summary: 'Drilled and fin-milled thermal dissipation plate for high-power telecom and EV inverters.',
    imageSrc: '/parts/heat-sink.jpg',
  },
  {
    id: 'ball-joint',
    name: 'Ball Joint',
    sector: 'automotive',
    sectorLabel: 'Automotive Steering',
    materials: ['Alloy Steel'],
    process: ['CNC Turning', 'Heat Treatment'],
    inspectionMethod: '3D-CNC VMM Spherical Contour & Bench Centre Runout',
    summary: 'Forged and CNC-turned steering ball stud and tie-rod assembly built for Tier-1 Rane systems.',
    imageSrc: '/parts/ball-joint.jpg',
  },
  {
    id: 'jhq-bracket',
    name: 'JHQ Bracket',
    sector: 'ev',
    sectorLabel: 'EV & Die-Cast Machining',
    materials: ['Aluminium'],
    process: ['VMC / 4th-Axis', 'Twin Spindle VMC'],
    inspectionMethod: '5-Axis Probe CMM Datum Alignment & Bore True Position',
    summary: 'Multi-datum die-cast structural mounting bracket machined with stud-press fitment on Twin-Spindle VMC.',
    imageSrc: '/parts/jhq-bracket.jpg',
  },
  {
    id: 'piston-housing',
    name: 'Piston Housing',
    sector: 'automotive',
    sectorLabel: 'Automotive Powertrain',
    materials: ['Cast Iron', 'Aluminium'],
    process: ['VMC / 4th-Axis'],
    inspectionMethod: 'Digital Air Gauge Bore Check & 5-Axis CMM Perpendicularity',
    summary: 'Twin-bore cast iron hydraulic piston housing featuring bored cylinders and machined gasket face.',
    imageSrc: '/parts/piston-housing.jpg',
  },
  {
    id: 'spline-shaft',
    name: 'Spline Shaft',
    sector: 'ev',
    sectorLabel: 'EV & Automotive Gears',
    materials: ['Alloy Steel', 'Stainless Steel'],
    process: ['CNC Turning', 'VMC / 4th-Axis'],
    inspectionMethod: 'Bench Centre Concentricity, External Micrometer & CMM Spline Indexing',
    summary: 'Stepped drive shaft with 4th-axis indexed spline teeth and ground bearing journals.',
    imageSrc: '/parts/spline-shaft.jpg',
  },
  {
    id: 'output-shaft',
    name: 'Output Shaft',
    sector: 'ev',
    sectorLabel: 'EV & Gearbox Systems',
    materials: ['Alloy Steel'],
    process: ['CNC Turning', 'VMC / 4th-Axis'],
    inspectionMethod: 'Bench Centre Runout & Surface Roughness Tester (Ra check)',
    summary: 'Heavy-duty transmission output shaft with keyway slot milling, square drive end, and bearing seats.',
    imageSrc: '/parts/output-shaft.jpg',
  },
  {
    id: 'insert-ring',
    name: 'Insert Ring',
    sector: 'automotive',
    sectorLabel: 'Automotive Engine & Cam',
    materials: ['Cast Iron', 'Alloy Steel'],
    process: ['CNC Turning'],
    inspectionMethod: 'Bore Gauge (18–60mm) & Digital Air Gauge Ovality Check',
    summary: 'Thin-walled cam and cylinder insert ring with chamfered ID/OD concentricity control.',
    imageSrc: '/parts/insert-ring.jpg',
  },
  {
    id: 'e501-castings',
    name: 'E501 Castings',
    sector: 'petrochemical',
    sectorLabel: 'Petrochemical & Industrial',
    materials: ['Cast Iron', 'Stainless Steel'],
    process: ['CNC Turning', 'VMC / 4th-Axis'],
    inspectionMethod: '5-Axis CMM Thread Pitch & Flange Coaxiality Verification',
    summary: 'Heavy-walled threaded industrial casting housings with internal threads and side port tapping.',
    imageSrc: '/parts/e501-castings.jpg',
  },
  {
    id: 'diecast-housings',
    name: 'Steering & Core Die-Castings',
    sector: 'automotive',
    sectorLabel: 'Automotive & Die-Cast',
    materials: ['Aluminium'],
    process: ['VMC / 4th-Axis', 'Twin Spindle VMC'],
    inspectionMethod: '5-Axis CMM Line-Bore Coaxiality & Boss True Position',
    summary: 'Multi-boss die-cast steering rack tube and intermediate core housing machined for Tier-1 OEMs.',
    imageSrc: '/parts/diecast-housings.jpg',
  },
  {
    id: 'cast-yoke',
    name: 'Cast Yoke & Flange',
    sector: 'ev',
    sectorLabel: 'EV & Drivetrain',
    materials: ['Alloy Steel', 'Cast Iron'],
    process: ['VMC / 4th-Axis', 'CNC Turning'],
    inspectionMethod: 'Bench Centre Yoke Ear Alignment & Bore Gauge',
    summary: 'Bored cast steel universal yoke and 4-bolt mounting flange with machined pilot seat.',
    imageSrc: '/parts/cast-yoke.jpg',
  },
  {
    id: 'machined-rings-set',
    name: 'Turned Spacer & Flange Set',
    sector: 'petrochemical',
    sectorLabel: 'Petrochemical & Industrial',
    materials: ['Stainless Steel', 'Aluminium'],
    process: ['CNC Turning', 'VMC / 4th-Axis'],
    inspectionMethod: 'Digital Air Gauge Concentricity & VMM PCD Check',
    summary: 'Matched family of deep-bored cups, threaded collars, and PCD-drilled industrial bearing retaining rings.',
    imageSrc: '/parts/machined-rings-set.jpg',
  },
];

export const NTI_FACILITIES: FacilityUnit[] = [
  {
    id: 'unit-1',
    unitName: 'Unit-I (Office & Works)',
    role: 'Corporate Headquarters, CNC/VMC Production & 5-Axis CMM Metrology Lab',
    surveyOrPlot: 'Survey No. 157/3',
    addressLines: [
      'Survey No. 157/3, Gudalur Village,',
      'Maraimalai Nagar, Chengalpattu Dist - 603 204,',
      'Tamil Nadu, India.',
    ],
    fullAddress:
      'Survey No. 157/3, Gudalur Village, Maraimalai Nagar, Chengalpattu Dist - 603 204, Tamil Nadu, India.',
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Survey+No+157+3+Gudalur+Village+Maraimalai+Nagar+Chengalpattu+603204',
  },
  {
    id: 'unit-2',
    unitName: 'Unit-II (Works)',
    role: 'Dedicated High-Volume CNC Turning, 4th-Axis VMC & 2026 Expansion Bay',
    surveyOrPlot: 'Survey No. 157/9',
    addressLines: [
      'Survey No. 157/9, Gudalur Village,',
      'Maraimalai Nagar, Chengalpattu Dist - 603 204,',
      'Tamil Nadu, India.',
    ],
    fullAddress:
      'Survey No. 157/9, Gudalur Village, Maraimalai Nagar, Chengalpattu Dist - 603 204, Tamil Nadu, India.',
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=Survey+No+157+9+Gudalur+Village+Maraimalai+Nagar+Chengalpattu+603204',
  },
  {
    id: 'unit-3',
    unitName: 'Chennai Fabrication Unit',
    role: 'SPM Structures, Jigs & Fixtures, TIG/ARC Welding & Press Operations',
    surveyOrPlot: "No. 199, SIDCO Women's Estate",
    addressLines: [
      "No. 199, SIDCO Women's Estate,",
      'Kattur, Thirumullaivoyal,',
      'Chennai - 600062, Tamil Nadu, India.',
    ],
    fullAddress:
      "No. 199, SIDCO Women's Estate, Kattur, Thirumullaivoyal, Chennai - 600062, Tamil Nadu, India.",
    mapsQuery:
      'https://www.google.com/maps/search/?api=1&query=No+199+SIDCO+Womens+Estate+Kattur+Thirumullaivoyal+Chennai+600062',
  },
];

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
