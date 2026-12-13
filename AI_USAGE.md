# AI usage

## Tools used

- **Cursor (Composer / chat):** day-by-day build steps, TypeScript fixes, Jest examples, Maestro flow hints, commit message ideas
- **Typical asks:** wire navigation stacks, RTK Query endpoints, deep-link `linking` config, listener middleware for MMKV, Welcome screen + dark mode wiring

AI was used as a pair programmer—not to submit untouched generated code. I ran `typecheck`, `lint`, and `test` after each feature and fixed breakages on device.

## Where I corrected or changed AI output

### Case 1 — `AppTextInput` ref typing

- **What the AI gave me:** `forwardRef<TextInput, ...>` on the shared text input
- **What I changed:** `ComponentRef<typeof TextInput>` for the ref type
- **Why:** React Native 0.88 typings treat the component type and the instance ref type differently; the old pattern failed `tsc`

### Case 2 — App id and test credentials

- **What the AI gave me:** Starter-pack values (`com.nethsara.pagewise`, generic Maestro users)
- **What I changed:** `com.dilshan.pagewise` everywhere (EAS, Maestro, `adb`), and DummyJSON login **`emilys` / `emilyspass`**
- **Why:** The Android package must match my installable build; DummyJSON only accepts its built-in users (custom register does not persist)

### Case 3 — Store listeners and circular imports

- **What the AI gave me:** `listeners.ts` importing `RootState` from `@/store` while `store/index.ts` imports listeners
- **What I changed:** A small local type for the favourites slice in the listener effect; kept preload helpers in the same file without importing the store module
- **Why:** The app crashed on launch (`undefined is not a function` around theme preload) until the import cycle was removed

## What I implemented myself

- **Feature work:** auth screens and thunks, books list/details, favourites + persistence, share/deep link + pending link queue, profile dark-mode toggle—written step by step with AI snippets adapted to this repo
- **Product choices:** development/preview **APK instead of Expo Go**, SecureStore vs MMKV split, and the README **key decisions** (in my own words)
- **Verification:** EAS dev build on a physical phone, deep-link behaviour when signed out, all Jest suites and demo video narration/script

If something in the repo looked wrong on device or in `npm test`, I treated AI output as a draft and fixed it before committing.