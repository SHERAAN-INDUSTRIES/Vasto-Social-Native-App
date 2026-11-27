# Vasto React Native assets

A React Native-first design foundation for the Vasto mobile screens. This package intentionally does **not** use web CSS, HTML attributes, or `data-theme`.

## Requirements

- React Native
- TypeScript (recommended)
- `react-native-svg`

Install the SVG dependency:

```bash
npm install react-native-svg
```

For Expo:

```bash
npx expo install react-native-svg
```

## Structure

- `src/theme/tokens.ts` — palettes, spacing, radius, typography, elevation and motion tokens
- `src/theme/theme.ts` — theme types and theme resolver
- `src/theme/ThemeProvider.tsx` — app-wide light/dark/custom theme context
- `src/theme/useVastoTheme.ts` — convenient theme hook
- `src/icons/VastoIcon.tsx` — typed reusable SVG icon component
- `src/icons/iconTypes.ts` — supported icon names
- `src/styles/createStyles.ts` — example of theme-aware React Native `StyleSheet` styles
- `assets/svg/` — standalone SVG source files for design handoff or conversion
- `examples/` — sample usage

## Quick start

Wrap the app once:

```tsx
import { VastoThemeProvider } from "./src/theme/ThemeProvider";

export default function App() {
  return (
    <VastoThemeProvider initialMode="light" initialPalette="vasto">
      {/* your navigators and screens */}
    </VastoThemeProvider>
  );
}
```

Read the active theme in any component:

```tsx
import { useVastoTheme } from "./src/theme/useVastoTheme";

const { theme, mode, setMode, setPalette } = useVastoTheme();
```

Use values with React Native styles:

```tsx
<View style={{ backgroundColor: theme.colors.background, padding: theme.spacing[4] }}>
  <Text style={{ color: theme.colors.text }}>Hello Vasto</Text>
</View>
```

Switch modes:

```tsx
setMode("dark");
setMode("light");
setPalette("ocean");
setPalette("violet");
```

The provider keeps theme state in memory. If you want persistence across app restarts, connect `mode` and `palette` to AsyncStorage or your existing settings store. This package does not silently add storage.

## SVG icons

Use the typed icon component:

```tsx
<VastoIcon name="heart" size={24} color={theme.colors.text} />
<VastoIcon name="home" size={24} color={theme.colors.primary} />
```

`VastoIcon` uses `react-native-svg`; it is not an HTML `<img>` or CSS background image.

## Platform notes

- Use `SafeAreaView` from `react-native-safe-area-context` for production screen edges if your app already uses it.
- Use `KeyboardAvoidingView`, `ScrollView`, `Pressable`, `TextInput`, and `Modal` for native interactions.
- Use `StyleSheet.create` or inline style objects; React Native does not consume `.css` files.
- For native shadows, use `elevation` on Android and `shadowColor`, `shadowOpacity`, `shadowRadius`, and `shadowOffset` on iOS. Tokens are provided as suggestions; tune per platform.
- The included SVG source files are useful for handoff. For app rendering, prefer `VastoIcon` or configure an SVG transformer if you want to import `.svg` files directly.

## Suggested app structure

```text
src/
  assets/
  components/
  navigation/
  screens/
  theme/
  icons/
```
