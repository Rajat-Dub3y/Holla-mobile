import { getApp, getApps, initializeApp } from 'firebase/app';
import * as firebaseAuth from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

import { env } from '@/config/env';

const firebaseConfig = {
  apiKey: env.firebase.apiKey,
  authDomain: env.firebase.authDomain,
  projectId: env.firebase.projectId,
  appId: env.firebase.appId,
};

const missingConfig = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missingConfig.length > 0) {
  throw new Error(`Missing Firebase public configuration: ${missingConfig.join(', ')}`);
}

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const auth =
  Platform.OS === 'web'
    ? firebaseAuth.getAuth(app)
    : (() => {
        const reactNativeAuth = firebaseAuth as typeof firebaseAuth & {
          getReactNativePersistence: (storage: typeof ReactNativeAsyncStorage) =>
            firebaseAuth.Persistence;
        };
        return reactNativeAuth.initializeAuth(app, {
          persistence: reactNativeAuth.getReactNativePersistence(ReactNativeAsyncStorage),
        });
      })();

