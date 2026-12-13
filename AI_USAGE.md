# AI usage

## Tools used

- Cursor / Composer: scaffolding feature steps, fixing TypeScript errors, suggesting commit splits
- Used for: navigation wiring, RTK Query endpoints, deep-link linking config, Jest test stubs

## Where I corrected or changed AI output

### Case 1
- **What the AI gave me:** e.g. `forwardRef<TextInput, ...>` for AppTextInput
- **What was wrong / what I changed:** RN 0.88 needed `ComponentRef<typeof TextInput>`
- **Why:** the component type is not the instance ref type in current RN typings

### Case 2
- **What the AI gave me:** Maestro/login credentials or package names from the starter pack
- **What I changed:** `com.dilshan.pagewise`, DummyJSON `emilys` / `emilyspass`
- **Why:** app identity and working auth credentials must match my build

