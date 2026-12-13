# Pagewise

Discover books from Open Library and build your own reading list.

- **Domain:** Books & Reading (Open Library API)
- **Twist:** Share & deep link (`pagewise://book/<workId>`)
- **Bonus:** Dark mode toggle, remembered after restart

**Demo video (≤ 3 min):** [Google Drive — app flow + code walkthrough](https://drive.google.com/drive/folders/1Wlcd8GlUOzaAQt0Vb2Z8KVrGiJ9-FaF-?usp=sharing)

## Setup

**Requirements:** Node.js 20+ (LTS recommended), npm, and either Android Studio + JDK 17 (for a local build) or an [Expo EAS](https://expo.dev) account (for a cloud APK). A physical Android device or emulator is needed to run the app.

```bash
git clone https://github.com/dilshanmolligoda/pagewise.git
cd pagewise
npm install
```

**Run on a device (not Expo Go).** This project relies on native modules and a custom app scheme that Expo Go does not provide. Use a **development build** or **preview APK**:

| Approach | When to use |
| -------- | ----------- |
| **Local dev build** | You have Android Studio set up |
| **EAS development APK** | No local Android toolchain; install once, then use Metro |
| **EAS preview APK** | Share a standalone build (e.g. GitHub Release) |

Local:

```bash
npx expo run:android
# then, in another terminal:
npx expo start --dev-client
```

Cloud (install the APK from the EAS build page, then start Metro with `--dev-client`):

```bash
npx eas-cli login
npx eas-cli build --profile development --platform android
npx expo start --dev-client
```

**Install the preview APK (markers):** [GitHub Releases — latest](https://github.com/dilshanmolligoda/pagewise/releases/latest) (download the `.apk` asset). Login: `emilys` / `emilyspass`.

To rebuild that APK:

```bash
npx eas-cli build --profile preview --platform android
```

**Log in for testing.** DummyJSON only accepts known users on the real login endpoint. Use:

- **Username:** `emilys`
- **Password:** `emilyspass`

Register still works in the UI (DummyJSON’s `/users/add` is simulated and does not create a lasting account). After registering, log in with `emilys` / `emilyspass` to exercise the full flow.

**Quality checks:**

```bash
npm run typecheck
npm run lint
npm test
```

## Demo video

Submission demo (≤ 3 minutes): narrated **app flow** (Welcome → login → books → favourites → persistence → share/deep link → dark mode) and **technical walkthrough** (navigation, Redux/RTK Query, SecureStore/MMKV, twist).

- **Watch / download:** [Pagewise demo on Google Drive](https://drive.google.com/drive/folders/1Wlcd8GlUOzaAQt0Vb2Z8KVrGiJ9-FaF-?usp=sharing)

Ensure the folder is shared as “Anyone with the link” so markers can open it without signing in.

## Architecture overview

The app entry point is `index.ts` → `src/app/App.tsx`. Navigation is **React Navigation** (native stack + bottom tabs), not Expo Router. Code is grouped by **feature**, with shared UI and infrastructure alongside.

```
src/
  app/              App shell, session restore
  navigation/       Stacks, tabs, linking config, route names
  store/            Redux store, root reducer, listener middleware
  api/              RTK Query base APIs (DummyJSON, Open Library)
  services/         MMKV + SecureStore helpers
  theme/            Design tokens, ThemeProvider, dark mode wiring
  components/       Reusable UI (Screen, buttons, inputs, states)
  features/
    auth/           Login, register, welcome, tokens, validation
    books/          Home list, details, Open Library mappers/API
    favourites/     Entity adapter slice, list tab, heart toggle
    sharing/        Share sheet, deep link parse/build, pending link
    settings/       Profile, theme preference
```

**Data flow (simplified):** screens and feature components call **RTK Query hooks** or **dispatch thunks** → server responses land in RTK cache or auth/favourites/settings slices → **listener middleware** persists favourites and theme to MMKV on relevant actions → **SecureStore** holds auth tokens outside Redux.

## State management choice

- **Redux Toolkit** is the single client state container: auth session, favourites (entity adapter), settings, and pending deep-link work id.
- **RTK Query** (`openLibraryApi`, `dummyJsonApi` + injected `authApi` / `booksApi`) handles HTTP: loading/error flags, caching, and shared base URLs. Book lists and details do not hand-roll `fetch` in screens.
- **Async thunks** (`login`, `restoreSession`, `logout`) coordinate mutations with **side effects**—writing tokens to SecureStore, caching the user profile in MMKV, and resetting API caches on logout.
- **Listener middleware** keeps reducers pure: toggling a favourite or changing theme triggers a listener that writes MMKV. Favourites and theme are also **preloaded** synchronously when the store is created so the UI does not flash empty/wrong theme on cold start.
- **React Navigation** holds navigation state; deep linking is configured in `src/navigation/linking.ts` and integrated with the twist (see below).

## Twist: Share & deep link

**Share:** On book details, Share uses the platform share sheet with a link built by `buildBookLink(workId)` → `pagewise://book/OL45804W` (Open Library work id).

**Open link:** `app.config.ts` sets `scheme: 'pagewise'`. Linking maps `book/:workId` to the Home stack’s `BookDetails` screen. `parseBookLink` validates ids with `WORK_ID_PATTERN`.

**Signed out:** The main navigator is not mounted when there is no token, so React Navigation cannot route straight to book details. `linking.ts` detects a valid book link while logged out, stores the work id in `pendingLinkSlice`, and returns no URL to the linker. After login, `PendingDeepLinkHandler` in `RootNavigator` navigates to details and clears the queue.

**Manual test (USB debugging):**

```bash
adb shell am start -W -a android.intent.action.VIEW \
  -d "pagewise://book/OL45804W" com.dilshan.pagewise
```

Or on device: paste the link in Notes/Chrome, or share from another app into Pagewise after install.

## Testing

**Unit tests (Jest):** `npm test`

| Area | File | What it checks |
| ---- | ---- | -------------- |
| Auth forms | `src/features/auth/__tests__/validation.test.ts` | Zod rules for login/register |
| Books | `src/features/books/__tests__/mappers.test.ts` | Open Library → UI model mapping |
| Favourites | `src/features/favourites/__tests__/favouritesSlice.test.ts` | Toggle/remove reducer behaviour |
| Sharing | `src/features/sharing/__tests__/deepLinks.test.ts` | Build/parse/validate `pagewise://book/…` |

**Maestro (optional E2E):** flows under `maestro/` expect package `com.dilshan.pagewise` and testIDs on Welcome/login.

```bash
maestro test maestro/login.yaml
maestro test maestro/deep-link.yaml
```

Run against an installed development or preview build, not Expo Go.

## Key decisions

1. **Use an installable APK / development client instead of Expo Go.** Pagewise depends on **react-native-mmkv**, **expo-secure-store**, and a custom **`pagewise://`** scheme. Expo Go ships a fixed native binary—it cannot load our MMKV module or register this app as the handler for our deep links the way a real build can. Building an APK (locally or with EAS) is what we run on a phone day to day and what we can hand to someone else to try.

2. **Keep secrets in SecureStore and bulk data in MMKV.** Access tokens belong in the OS keystore/keychain. Favourites, theme, and the cached user object are not secrets but should persist quickly; MMKV is synchronous and fits that better than stuffing everything into SecureStore or AsyncStorage.

3. **RTK Query for APIs, thunks for auth lifecycle.** Search and book fetches benefit from RTK Query caching and shared error handling. Login and logout are more than one HTTP call—they save or wipe SecureStore, update MMKV, and clear RTK caches—so that flow lives in thunks instead of screen `useEffect` chains.

4. **Persist favourites and theme with listener middleware, not inside reducers.** Reducers only compute the next state. Listeners react to `toggleFavourite` / `setThemePreference` and write MMKV, so screens never duplicate “save to disk” logic.

5. **Stash deep links while signed out instead of fighting conditional navigators.** Auth and main app use separate stack roots based on the token. Rather than mounting fake routes, we save the work id when a link arrives logged-out and navigate once after a successful login—so shared links still work for new sessions.

6. **Feature-based folders aligned with the assignment.** Each vertical (auth, books, favourites, sharing, settings) owns its screens, slices, and tests. Shared navigation, store, and design tokens stay at the top level so imports stay predictable (`@/features/...`, `@/navigation/...`).

## APIs

- Open Library: https://openlibrary.org/developers/api
- DummyJSON (auth): https://dummyjson.com/docs/auth

See [AI_USAGE.md](./AI_USAGE.md) for how AI tools were used.