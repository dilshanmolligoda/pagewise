// Runs before every test file.

// expo-secure-store has no native side in Jest: replace it with an in-memory map.
jest.mock('expo-secure-store', () => {
  const store = new Map<string, string>();
  return {
    setItemAsync: jest.fn(async (key: string, value: string) => {
      store.set(key, value);
    }),
    getItemAsync: jest.fn(async (key: string) => store.get(key) ?? null),
    deleteItemAsync: jest.fn(async (key: string) => {
      store.delete(key);
    }),
  };
});

// react-native-mmkv: if a test touches src/services/storage.ts and MMKV complains,
// add a jest.mock('@/services/storage', ...) here with an in-memory version.
