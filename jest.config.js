/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFiles: ['<rootDir>/jest.setup.ts'],
  // Jest does not read tsconfig paths, so the @/ alias is mapped here too.
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  // Allow Babel to transform ESM packages that RTK pulls in (immer).
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|immer|@reduxjs/toolkit|redux)',
  ],
  testPathIgnorePatterns: ['/node_modules/', '/maestro/', '/android/', '/ios/'],
};
