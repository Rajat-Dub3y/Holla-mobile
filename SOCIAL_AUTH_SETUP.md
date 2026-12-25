# Social Authentication Setup

## Google

The native Google module requires a development/standalone build; it is not Expo Go-compatible.

Required:

- Android `google-services.json` and/or Firebase Android OAuth configuration.
- This repository now references `./google-services.json` from `expo.android.googleServicesFile`.
- `react-native-nitro-google-signin` is registered with its supported `androidGoogleServicesFile` option.
- `react-native-nitro-modules` is a direct dependency because it is a required peer of `react-native-nitro-google-signin`.
- iOS `GoogleService-Info.plist`.
- Android OAuth Android client with correct package and SHA-1/SHA-256 certificates.
- iOS OAuth client and reversed client ID URL scheme.
- Web OAuth client ID for Firebase credential exchange.
- Firebase Google provider enabled.
- Configure the native Google Sign-In plugin only after the files/client IDs are available.

The app reads optional `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` and `EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID`. Native `autoDetect` may be used only with the appropriate native configuration files.

## Apple

Apple Sign-In is iOS-only.

Required:

- Apple Developer account with Sign In with Apple capability for the app/bundle identifier.
- Firebase Apple provider enabled with the Apple Services ID and private key/signing configuration required by Firebase.
- `ios.usesAppleSignIn: true` and the Expo Apple Authentication plugin.
- Development/standalone iOS build; simulator/device testing.

The existing website currently presents Apple sign-in as a placeholder; mobile Apple provider configuration must be completed before runtime success can be claimed.

