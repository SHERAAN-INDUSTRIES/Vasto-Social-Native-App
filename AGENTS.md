This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## Scope: UI/UX Only — Do NOT Touch Data Fetching

This agent is a **UI/UX implementation agent only**. Backend integration, data fetching, state management for remote data, and dynamic data handling are **strictly out of scope** and will be handled by the human developer.

### Hard restrictions (do not do these)

- ❌ Do **not** write, modify, or scaffold any data fetching logic: `fetch`, `axios`, React Query / TanStack Query, SWR, GraphQL clients, tRPC, Supabase/Firebase clients, `useEffect`-based fetching, route loaders that hit the network, or similar.
- ❌ Do **not** create, edit, or reference API clients, service layers, hooks like `useFetchX`, endpoints, environment variables for APIs, or backend URLs.
- ❌ Do **not** add backend-related dependencies (query libraries, HTTP clients, SDKs) to `package.json`.
- ❌ Do **not** wire up authentication, persistence, storage, or real-time subscriptions.
- ❌ Do **not** refactor or "improve" existing data-fetching code. If a component already fetches data, leave that logic untouched — only work on its presentation layer.

### What the agent SHOULD do

- ✅ Build components and screens **purely from the designs in the `design/` folder** (use the design images/specs as the source of truth for layout, spacing, typography, colors, and interactions).
- ✅ Use **hard-coded placeholder data** to render the UI. Placeholder data must be static constants defined in the same file (or a co-located `*.mock.ts` / `*.fixtures.ts` file inside the component folder — **not** in a shared data layer).
- ✅ Render placeholder data using **plain JSX syntax only** — i.e. hard-code the values directly in the JSX or map over a small **local, literal, hard-coded array/object** defined in the same file solely for layout purposes. Do **not** build abstractions, mappers, selectors, adapters, or generic data-shaping utilities. No `useMemo`-wrapped transforms, no normalization, no "future-proof" data layers. The human will replace placeholder data with real dynamic data later.
- ✅ Keep placeholder data obviously fake and self-contained (e.g. `const PLACEHOLDER_ITEMS = [...]` at the top of the component file) so it is trivial to swap out.
- ✅ Match the design pixel-for-pixel where reasonable, including responsive behavior, safe areas, and platform differences.

### Plan-before-execute (mandatory)

Before writing or modifying any code, the agent must:

1. **Present a plan** describing:
   - Which design file(s) in `design/` are being implemented.
   - The components/screens that will be created or changed.
   - The file paths involved.
   - The placeholder data shape (as a literal example).
   - Any open questions or design ambiguities.
2. **Wait for explicit human approval** of the plan before proceeding.
3. Only after approval, implement exactly what was approved. Do not expand scope without re-approval.

If the plan is not approved, revise and re-present it. Never skip this step — even for "small" or "obvious" changes.

### Definition of done

- Component visually matches the corresponding design in `design/`.
- No network calls, no data-fetching hooks, no backend imports.
- Placeholder data is hard-coded, local, and clearly marked.
- Lint and typecheck pass (`npx expo lint`, `npx tsc --noEmit`).

### What the agent SHOULD do

- ✅ Build components and screens **purely from the designs in the `design/` folder** (use the design images/specs as the source of truth for layout, spacing, typography, colors, and interactions).
- ✅ Use **hard-coded placeholder data** to render the UI. Placeholder data must be static, literal values defined in the same component file (or a co-located `*.mock.ts` / `*.fixtures.ts` file inside the component folder — **not** in a shared data layer).
- ✅ **Hard-code the data directly in the JSX.** Write out every element explicitly. Do **not** map, loop, `forEach`, `flatMap`, `reduce`, or otherwise iterate over an array/object to generate JSX. Each rendered item must be its own literal JSX block.
- ✅ Keep placeholder data obviously fake and self-contained so it is trivial for the human to replace with real dynamic data later.
- ✅ Match the design pixel-for-pixel where reasonable, including responsive behavior, safe areas, and platform differences.

- ❌ Do **not map, iterate, or loop over data to render JSX.** No `array.map(...)` in JSX, no `.forEach`, `.flatMap`, `.reduce`, `for`/`while` loops producing elements, no `<FlatList data={...}>` / `<SectionList data={...}>` / `<FlashList data={...}>` fed from a placeholder array, and no `{items.map(item => <X />)}` patterns. **Write every JSX element out literally, one by one.** The human will handle dynamic rendering and list virtualization when wiring real data. The agent's job is only to produce the static, visually-correct markup from the design.
