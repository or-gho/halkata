export const APP_NAME = 'Hal-Khata';
export const SUPPORT_EMAIL = 'support@halkhata.example';
export const WHATSAPP_NUMBER = '0000000000';
export const WHATSAPP_URL = 'https://wa.me/' + WHATSAPP_NUMBER;
export const GITHUB_REPO_URL = 'https://github.com/or-gho/halkata';
export const GITHUB_RELEASES_URL = 'https://github.com/or-gho/halkata/releases';

export const MAX_DEVICES = 2;
export const OFFLINE_LEASE_DAYS = 14;

export const PLANS = {
  monthly: {
    id: 'monthly',
    label: 'Monthly',
    amountPaise: 19900,
    displayPrice: '₹199',
    period: '/month',
    days: 30,
    recommended: false,
  },
  yearly: {
    id: 'yearly',
    label: 'Yearly',
    amountPaise: 195000,
    displayPrice: '₹1,950',
    period: '/year',
    days: 365,
    recommended: true,
    savingsDisplay: 'Save ₹438 (~18% off)',
  },
} as const;

export const ROUTES = {
  home: '/',
  download: '/download',
  pricing: '/pricing',
  support: '/support',
  privacy: '/legal/privacy',
  terms: '/legal/terms',
  refund: '/legal/refund',
} as const;
