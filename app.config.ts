import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Extends the app.json that create-expo-app generated (icons, splash, etc. stay as they are).
 * Keep `scheme` in sync with DEEP_LINK_SCHEME in src/config/constants.ts.
 * Change the bundle id / package below to your own before your first native build.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Pagewise',
  slug: config.slug ?? 'pagewise',
  scheme: 'pagewise',
  userInterfaceStyle: 'automatic',
  ios: {
    ...config.ios,
    bundleIdentifier: 'com.nethsara.pagewise',
  },
  android: {
    ...config.android,
    package: 'com.nethsara.pagewise',
  },
  plugins: Array.from(new Set([...(config.plugins ?? []), 'expo-secure-store'])),
});
