# Native Development Build Preparation

## Environment variables

Configure these for the Expo environment/build:

- `EXPO_PUBLIC_API_URL`
- `EXPO_PUBLIC_FIREBASE_API_KEY`
- `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `EXPO_PUBLIC_FIREBASE_PROJECT_ID`
- `EXPO_PUBLIC_FIREBASE_APP_ID`

The `.env.local` values are public Firebase web/mobile configuration, not Admin or service-account credentials. Firebase Admin private keys must remain in the Next.js/backend environment only.

## Firebase

- Create/use Firebase Web App configuration for the mobile project.
- Enable required sign-in providers; this stabilization pass uses email/password.
- Native Google/Apple configuration and development builds remain separate work.
- Configure authorized domains/providers as required for the target platform.

## Native permissions/dependencies

- `expo-image-picker` for photo-library screenshot selection.
- iOS photo-library usage text is configured with `photosPermission` in `app.json`.
- Android image picker permissions are handled by the Expo module/config plugin; `microphonePermission` is disabled.
- `expo-secure-store` is configured.
- React Native Firebase persistence uses AsyncStorage plus Firebase React Native auth persistence.

## Development build

This project is CNG; native `ios/` and `android/` directories should not be manually maintained.

Example workflow:

```powershell
npx @expo/agent-cli install expo-image-picker
npx @expo/agent-cli dev --android
npx @expo/agent-cli dev --ios
```

For a development build managed by EAS, use the project's approved Expo account and configure an EAS profile before building. Native Google/Apple sign-in and store IAP require additional provider/build configuration.

## Known limitations

- Email/password flows and web exports are implemented, but live native auth/API/device tests were not executed in this session.
- No Android/iOS device or emulator was bound to the project.
- No successful native runtime test is claimed.
- Stripe checkout is existing web checkout and is not confirmed for Apple/Google store subscription compliance.
- No Apple or Google native billing/IAP is implemented.
- Screenshot import sends supported base64 image data to an existing thread API; extracted-text preview/edit and OCR import confirmation are not available in that API.
- Native image-picker and external checkout behavior require device/development-build verification.

