# Vasto Social — Component, Feature & Tech Stack Reference

This document is the quick-reference inventory for confirming the application's **tech stack**, **routes/features**, **reusable components**, **design tokens**, and **UI-only placeholder boundaries** before making changes.

---

## 1. Tech Stack (`package.json`)

- **Core Framework**: Expo SDK `~58.1.0` (`expo`), React `19.3.0`, React Native `0.88.1`
- **Navigation**: `expo-router` `~58.0.33` (file-based routing under `src/app/`, typed routes + React Compiler enabled in `app.json`)
- **Styling & Design System**:
  - **NativeWind** `4.2.7` + `tailwindcss` `^3.4.17` (`tailwind.config.js`, `src/global.css`, `nativewind-env.d.ts`)
  - **Vasto Design Foundation**: `assets/VastoAssets/src/` (`VastoThemeProvider`, `useVastoTheme`, `VastoIcon`, `tokens.ts`)
  - **Device Default Theme**: Automatically follows OS light/dark appearance via `useColorScheme` synced in `src/app/_layout.tsx` (with in-memory `toggleMode()` preview on the Profile settings gear)
- **Animations & Native Primitives**:
  - `react-native-reanimated` `4.7.1` + `react-native-worklets` `0.13.0`
  - `react-native-gesture-handler` `~3.3.0`
  - `react-native-safe-area-context` `~5.11.1`
  - `react-native-screens` `~4.30.1`
  - `react-native-svg` `15.16.0`
  - `expo-status-bar` `~58.0.5`, `expo-image` `~58.0.19`, `expo-font` `~58.0.12`, `expo-haptics` / `expo-glass-effect` `~58.0.6`, `expo-symbols` `~58.0.5`
- **Tooling**: TypeScript `~6.0.3` (`strict: true`, path aliases `@/*` -> `./src/*`, `@/assets/*` -> `./assets/*`), ESLint `^9.0.0` with `eslint-config-expo` `~58.0.4`.

---

## 2. Application Routes & Implemented Features (`src/app/`)

### Root & Onboarding
- **`src/app/_layout.tsx`**
  - Wraps the app in `SafeAreaProvider`, `VastoThemeProvider`, `StatusBar`, and Expo Router `<Stack screenOptions={{ headerShown: false }} />`.
  - Synchronizes `VastoThemeProvider` mode and NativeWind `setColorScheme` with the device's OS color scheme.
- **`src/app/index.tsx`** *(Design: `01 Welcome • Animated Home`)*
  - Top-left `VastoLogoMark`, concentric breathing/drifting animated orb (`react-native-reanimated`), staggered 450ms ease-out entrance, `"Get started"` CTA (`/(auth)/signup`), and `"Sign in"` link (`/(auth)/signin`).

### Auth Stack (`src/app/(auth)/`)
- **`src/app/(auth)/_layout.tsx`** — Headerless `<Stack />` for auth routes.
- **`src/app/(auth)/signin.tsx`** *(Designs: `02 Sign In`, `06_Sign_In_Focus_and_Pressed`)*
  - Back button, `"Welcome back"` heading, `AuthTextField` for email/username and password (with focus border + visibility toggle), `"Remember me"` checkbox, `"Forgot password?"` link, `"Sign in"` button (`/(tabs)/home`), `"Google"` / `"Apple"` buttons, and `"Create an account"` link.
- **`src/app/(auth)/signup.tsx`** *(Design: `03 Sign Up`)*
  - Back button, `"Create your account"` heading, 4 `AuthTextField`s (`Full name`, `Username`, `Email address`, `Password`), Terms/Privacy checkbox, `"Create account"` button (`/(tabs)/home`), `"Sign in"` link, and privacy note.

### Main Tabs (`src/app/(tabs)/`)
- **`src/app/(tabs)/_layout.tsx`** — Expo Router `<Tabs>` using custom `<FloatingTabBar />`.
- **`src/app/(tabs)/home.tsx`** *(Designs: `04 Home Feed`, `01_Home_Feed_Double_Tap_Like`, `02`/`03`/`04` Comments Sheets)*
  - `"vasto"` top bar with Search / Activity / Messages icons, `For you` / `Following` / `Nearby` filter tabs, literal 5-item story row, featured post card with double-tap Reanimated heart burst, engagement bar (`2.4k` like toggle, `186` comments sheet trigger, `Share`, bookmark toggle), caption, and `"View all 186 comments"`.
- **`src/app/(tabs)/shots.tsx`** *(Designs: `05 Vasto Shots`, `05_Comments_Sheet_Shots`)*
  - `"Shots"` header with `Following` / `For you` filter toggles, vertical shot stage card (`SHOT — A moment in motion`), `@jaycreates` creator row with `+ Follow` toggle, and engagement bar (`18.2k` like toggle, `824` comments sheet trigger, `Share`).
- **`src/app/(tabs)/create.tsx`** *(Design: `06 Text Studio`)*
  - `"Create"` header with `"Drafts"` link, live editable quote card (`TextInput`), 4 background color swatches (`Blue`, `Cyan`, `Violet`, `Neutral`), 3 typography style pills (`Aa Modern`, `Aa Serif`, `Aa Bold`), and `"Share to feed"` button.
- **`src/app/(tabs)/groups.tsx`** *(Design: `07 Groups`)*
  - `"Communities"` header with `+` icon, `"Search communities"` pill input, 3 literal community rows (`Design Circle`, `Nairobi Creators`, `Tech & Builders`), and interactive `"Discover — CREATIVE MINDS"` card (`Join` toggle).
- **`src/app/(tabs)/profile.tsx`** *(Design: `08 Profile`)*
  - `"Profile"` header with theme-toggling settings icon, avatar + stats (`128 Posts`, `12.8k Followers`, `486 Following`), display name (`Promise X`), handle (`@promisex`), bio, `"Edit profile"` & `"Share profile"` buttons, `Posts` / `Shots` / `Likes` sub-tabs, and explicit 2×3 tile grid.

---

## 3. Reusable Components (`src/components/`)

| Component | Path | Purpose |
|---|---|---|
| `VastoLogoMark` | `src/components/VastoLogoMark.tsx` | Rounded-square primary `"V"` badge + optional `"vasto"` wordmark. |
| `PrimaryButton` | `src/components/PrimaryButton.tsx` | Pill/rounded CTA supporting `primary` / `secondary` variants, pressed/disabled states, `className`, and `style` forwarding. |
| `AuthTextField` | `src/components/AuthTextField.tsx` | Labeled rounded input with primary focus border and optional password reveal toggle (`eye` / `eye-off`). |
| `FloatingTabBar` | `src/components/FloatingTabBar.tsx` | Floating pill bottom tab bar for Expo Router v58 `Tabs` (`emitter`, `navigateToTab`, `insets`) with 5 explicit tab buttons. |
| `CommentsSheetModal` | `src/components/CommentsSheetModal.tsx` | Bottom sheet modal supporting populated comments (`186` / `824`), empty state (`isEmpty`), local `Reply` banner, comment heart toggles, and keyboard-aware composer. |

---

## 4. Theme Tokens & Styling Conventions

- **Tailwind Tokens (`tailwind.config.js`)**: `darkMode: "class"`, custom `colors.vasto.*` tokens (`primary`, `primaryStrong`, `primarySoft`, `secondary`, `accent`, `bg`/`bgDark`, `surface`/`surfaceDark`, `surfaceSoft`/`surfaceSoftDark`, `surfaceMuted`/`surfaceMutedDark`, `text`/`textDark`, `textSecondary`/`textSecondaryDark`, `textMuted`/`textMutedDark`, `border`/`borderDark`, `borderStrong`/`borderStrongDark`, `like`/`likeDark`, `overlay`/`overlayDark`, `tabActive`/`tabActiveDark`, `sheetHandle`/`sheetHandleDark`).
- **Icons & Color Props**: `<VastoIcon />` from `@/assets/VastoAssets/src` reads `theme.colors.*` via `useVastoTheme()` for SVG `color` props and `placeholderTextColor`.
- **NativeWind Rules in `src/`**:
  - No `StyleSheet.create` or `Platform.select` in `src/` — use `className` utilities and `ios:` / `android:` / `dark:` prefixes.
  - Inline `style` is reserved solely for runtime/animated values (`Reanimated`, `insets.bottom`, dynamic `badgeSize`, forwarded `style` prop), marked with `// TODO(nativewind): dynamic`.
  - Small-phone responsiveness uses `ScrollView` containers, `flex-wrap`, and fluid percentages / bounded `aspect-square` & `aspect-[3/4]` sizing.

---

## 5. Design Assets & Scope Guardrails

- **Design Source of Truth**: `Designs/` (31 PNG screens covering `01`–`08` in Light & Dark modes, focus/pressed states, double-tap like, comments sheets, and `Vasto Components • Local Library.png`).
- **UI/UX Only**: All screens currently use co-located literal placeholder constants and explicit JSX (no `.map()`, `.forEach()`, `<FlatList>`, network calls, auth clients, or storage). Replace placeholder constants and stub handlers in each screen when wiring backend services.
- **Checks**: Always verify with `npx expo lint` and `npx tsc --noEmit`.
