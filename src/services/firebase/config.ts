// Firebase configuration
// Note: Replace with actual Firebase project credentials

const rawConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
};

function looksLikePlaceholder(value: string) {
  if (!value) return true;
  const lower = value.toLowerCase();
  return lower.includes('your_') || lower.includes('replace') || lower.includes('xxxxxxxx');
}

function validateConfig(cfg: Record<string, string>) {
  if (looksLikePlaceholder(cfg.apiKey)) {
    throw new Error(
      'Missing or invalid Firebase API key. Copy `.env.example` to `.env` and set `VITE_FIREBASE_API_KEY` with your real Firebase API key.'
    );
  }

  if (!cfg.projectId || looksLikePlaceholder(cfg.projectId)) {
    console.warn('Firebase `VITE_FIREBASE_PROJECT_ID` is missing or looks like a placeholder. Some Firebase features may fail.');
  }

  // Return config for initialization
  return {
    apiKey: cfg.apiKey,
    authDomain: cfg.authDomain || undefined,
    projectId: cfg.projectId || undefined,
    storageBucket: cfg.storageBucket || undefined,
    messagingSenderId: cfg.messagingSenderId || undefined,
    appId: cfg.appId || undefined,
    measurementId: cfg.measurementId || undefined,
  };
}

export const firebaseConfig = validateConfig(rawConfig);
