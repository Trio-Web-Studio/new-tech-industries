import { createContext, useContext } from 'react';

export type RoutePath =
  | '/'
  | '/capabilities'
  | '/machinery'
  | '/quality'
  | '/products'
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
    title: 'New Tech Industries (NTI) | IATF 16949:2016 Certified CNC & VMC Manufacturing',
    description:
      'New Tech Industries (NTI), established in 2001 in Maraimalai Nagar, Chennai, is a manufacturer of CNC/VMC precision machined parts, automotive components, SPM, jigs & fixtures.',
  },
  '/capabilities': {
    path: '/capabilities',
    label: 'Capabilities',
    title: 'Capabilities, Materials & Surface Finishing | New Tech Industries (NTI)',
    description:
      'CNC/VMC precision machined parts, automotive components, SPM, jigs & fixtures, 6 materials handled, and 5 outsourced surface finishing processes.',
  },
  '/machinery': {
    path: '/machinery',
    label: 'Machinery',
    title: 'Machinery List & Business Expansion Plan | New Tech Industries (NTI)',
    description:
      '10 CNC Turning Centers, 10 Vertical Machining Centres, conventional support machines, and 8 planned expansion machines.',
  },
  '/quality': {
    path: '/quality',
    label: 'Quality',
    title: 'Quality Management System & Instruments List | New Tech Industries (NTI)',
    description:
      'IATF 16949:2016 & ISO 9001:2015 Quality Policy, CMM (CMM-01), VMM-CNC (VMM-01), quality control facilities, and 22 calibrated inspection instruments.',
  },
  '/products': {
    path: '/products',
    label: 'Products',
    title: 'Major Customers & Machining Samples | New Tech Industries (NTI)',
    description:
      'Major customers, products supplied, end users, and machining sample photographs from New Tech Industries.',
  },
  '/contact': {
    path: '/contact',
    label: 'Contact',
    title: 'Site Locations & Managing Partners | New Tech Industries (NTI)',
    description:
      'Managing Partners J. Balachandar and D. Jayakrishnan, general email Info@newtechmmnagar.com, GSTIN 33AAFFN3148K1Z9, and plant addresses.',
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
