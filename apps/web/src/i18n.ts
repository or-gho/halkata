import { APP_NAME, MAX_DEVICES, OFFLINE_LEASE_DAYS, PLANS } from './config';

// English-only v1. Add Hindi and Bengali dictionaries with the same keys.
// Legal text is a draft: have it reviewed before launch.
export const COPY = {
  nav: {
    label: 'Explore',
    home: 'Home',
    download: 'Download',
    pricing: 'Pricing',
    support: 'Support',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    refund: 'Refund Policy',
  },
  hero: {
    title: `${APP_NAME}: your shop's khata, made simple`,
    subtitle: 'A ledger app for shop owners, on Android and Windows.',
    screenshotAlt: `${APP_NAME} home screen`,
  },
  features: {
    title: `Why ${APP_NAME}`,
    items: [
      {
        title: 'Phone and computer',
        body: `Use it on Android and Windows, with up to ${MAX_DEVICES} active devices per shop.`,
      },
      {
        title: 'Works offline',
        body: `Sign in with Google to refresh your license at least once every ${OFFLINE_LEASE_DAYS} days.`,
      },
      {
        title: 'Private backup',
        body: 'Backups go to the app data folder in your own Google Drive.',
      },
    ],
  },
  download: {
    title: `Download ${APP_NAME}`,
    intro: 'Get the latest build from our GitHub releases page.',
    android: 'Download Android APK',
    windows: 'Download Windows installer',
    playStore: 'Google Play Store',
    comingSoon: 'Coming soon',
    releaseNotesLead: 'See what changed in each version:',
    releaseNotes: 'Release notes',
  },
  pricing: {
    title: 'Pricing',
    intro: 'One license per shop. Choose monthly or yearly.',
    recommended: 'Recommended',
    validity: {
      monthly: `Valid for ${PLANS.monthly.days} days`,
      yearly: `Valid for ${PLANS.yearly.days} days`,
    },
    notesTitle: 'Before you buy',
    deviceLimit: `Up to ${MAX_DEVICES} active devices per shop.`,
    signIn: 'You need to sign in with Google.',
    relink: 'A phone number is mandatory. Keep your purchase_id: you need it with your phone number to relink your license.',
    checkout: 'Online checkout through Razorpay (including UPI) is not live yet. This page takes no payments.',
  },
  support: {
    title: 'Support',
    aiTitle: 'AI chat helper',
    aiPreview: 'Ask questions about using the app and get guided answers.',
    aiNotice: 'Live chat is not available yet.',
    contactTitle: 'Talk to us',
    whatsapp: 'Chat on WhatsApp',
    emailLead: 'Email us at',
  },
  footer: {
    tagline: `${APP_NAME}: ledger app for shop owners.`,
    github: 'GitHub',
  },
  legal: {
    contactLead: 'Questions? Email us at',
    privacy: {
      title: 'Privacy Policy',
      sections: [
        {
          heading: 'Google Drive: backup only',
          body: `${APP_NAME} requests the drive.appdata scope only to back up and restore your app data. This scope is limited to a hidden folder that belongs to ${APP_NAME}.`,
        },
        {
          heading: 'Your other files',
          body: `${APP_NAME} never reads, changes or lists your other Google Drive files.`,
        },
        {
          heading: 'Separate from billing',
          body: 'Drive backup is decoupled from billing. Your backup data is not used to process payments or to check your license.',
        },
        {
          heading: 'Account and purchase details',
          body: 'We use your Google sign-in, phone number and purchase_id to manage your license, its active devices and relinking.',
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      sections: [
        {
          heading: 'License',
          body: `A paid plan licenses ${APP_NAME} for one shop for the plan period: ${PLANS.monthly.days} days (monthly) or ${PLANS.yearly.days} days (yearly).`,
        },
        {
          heading: 'Device limit',
          body: `Up to ${MAX_DEVICES} active devices per shop.`,
        },
        {
          heading: 'Offline use',
          body: `The app holds an offline license lease for ${OFFLINE_LEASE_DAYS} days. Go online and sign in with Google to refresh it before it expires.`,
        },
        {
          heading: 'Relinking',
          body: 'To move or recover a license, sign in with Google and provide your registered phone number and purchase_id.',
        },
      ],
    },
    refund: {
      title: 'Refund Policy',
      sections: [
        {
          heading: 'Requesting a refund',
          body: 'Email us with your registered phone number and purchase_id. We will review your request and reply by email.',
        },
        {
          heading: 'License revocation',
          body: 'When a payment is refunded, the license bought with it is revoked and stops working on your devices. A device that is offline loses access when its lease is next checked or expires.',
        },
      ],
    },
  },
} as const;
