import { createContext, useContext } from 'react';

export type RoutePath =
  | '/'
  | '/capabilities'
  | '/machinery'
  | '/quality'
  | '/products'
  | '/process'
  | '/contact';

export interface RouteMeta {
  path: RoutePath;
  label: string;
  title: string;
  description: string;
}

export const ROUTES_META: Record<RoutePath, RouteMeta> = {
  '/': {
    path: '/',
    label: 'Home',
    title: 'New Tech Industries (NTI) | IATF 16949:2016 Precision CNC & VMC Machining',
    description:
      'New Tech Industries (NTI), established in 2001 in Maraimalai Nagar, Chennai, manufactures precision CNC & VMC machined components, automotive/EV parts, SPM, and jigs & fixtures.',
  },
  '/capabilities': {
    path: '/capabilities',
    label: 'Capabilities',
    title: 'Engineering Capabilities & Materials | New Tech Industries (NTI)',
    description:
      'CNC turning, 4th-axis VMC machining, EV & automotive components, Special Purpose Machines (SPM), jigs & fixtures, 6 metals handled, and 5 outsourced surface finishes.',
  },
  '/machinery': {
    path: '/machinery',
    label: 'Machinery',
    title: 'Production Machinery & 2026 Expansion Fleet | New Tech Industries (NTI)',
    description:
      'Complete production fleet: 10 CNC Turning Centers, 10 VMCs including 4th-axis & twin-spindle, conventional support machines, and 8 planned 2026 expansion units.',
  },
  '/quality': {
    path: '/quality',
    label: 'Quality',
    title: 'Quality Control & Metrology Lab | New Tech Industries (NTI)',
    description:
      'IATF 16949:2016 & ISO 9001:2015 metrology lab featuring 5-axis Probe CMM (CMM-01), 3D-CNC Vision Machine (VMM-01), and 24 calibrated inspection instruments.',
  },
  '/products': {
    path: '/products',
    label: 'Products',
    title: 'Industries, OEM Customers & Product Gallery | New Tech Industries (NTI)',
    description:
      'Precision CNC & VMC machined component showcase, materials filter, OEM sector mapping across Automotive, EV, Petrochemical & Telecom customers.',
  },
  '/process': {
    path: '/process',
    label: 'Order Process',
    title: 'Order Process & Manufacturing Workflow | New Tech Industries (NTI)',
    description:
      'Five-stage RFQ-to-dispatch manufacturing workflow from drawing enquiry and technical feasibility to IATF-controlled machining and inspection.',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Contact, Managing Partners & Plant Locations | New Tech Industries (NTI)',
    description:
      'Direct phone numbers and emails for Managing Partners, Quote Desk, GSTIN 33AAFFN3148K1Z9, Unit-I, Unit-II Maraimalai Nagar & Chennai Fabrication addresses.',
  },
};

export function normalizeRoutePath(raw: string): RoutePath {
  const clean = raw.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
  if (clean in ROUTES_META) {
    return clean as RoutePath;
  }
  return '/';
}

export interface RouterContextValue {
  path: RoutePath;
  navigate: (to: RoutePath) => void;
}

export const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

export function useRouter() {
  return useContext(RouterContext);
}
