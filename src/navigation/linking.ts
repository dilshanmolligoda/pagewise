/**
 * LinkingOptions<RootStackParamList> for the twist.
 * prefixes: [DEEP_LINK_PREFIX, Linking.createURL('/')] (expo-linking).
 * config: Main -> HomeTab -> BookDetails: 'book/:workId'.
 * Signed out? The Main screens are not mounted, so the link would be lost.
 * Store it with pendingLinkSlice and open it after login succeeds.
 *
 * Build on: Day 5
 */
export {};
