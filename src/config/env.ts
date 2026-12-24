const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? 'https://holla-mu.vercel.app';

export const env = {
  apiUrl: apiUrl.replace(/\/$/, ''),
  firebase: {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  },
} as const;

