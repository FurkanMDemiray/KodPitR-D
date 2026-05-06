# DatePicker - React Native CLI Project

## Project Overview

- **Type:** React Native CLI v0.85.2 with TypeScript
- **Entry:** `src/app/` directory (file-based routing)
- **Platforms:** iOS & Android

## Commands

```bash
npm run android   # Build/run Android app
npm run ios     # Build/run iOS app
npm start       # Start Metro bundler
npm run lint   # Run ESLint (build in eslint)
npm test       # Run Jest tests
```

## Project Structure

```
src/
├── app/
│   ├── _layout.tsx          # Root layout with NavigationContainer
│   ├── App.tsx              # App wrapper (SafeAreaProvider)
│   ├── index.tsx            # Default screen (unused, can be removed)
│   └── (tabs)/             # Tab screens group
│       ├── _layout.tsx       # Bottom tab navigator
│       ├── native-date.tsx    # Native Date tab
│       ├── datetime.tsx     # DateTime tab
│       └── modal-date.tsx   # Modal Date tab
```

## Skills Reference

Reference these skills when working on the project:

| Skill | Use When |
|-------|---------|
| [react-native-best-practices] | Performance, FPS, bundle size, re-renders |
| [building-native-ui] | UI patterns, routing, styling |
| [react-native-architecture] | State management, navigation, native modules |
| [react-native-design] | Styling, navigation, Reanimated animations |
| [rn-library-research] | Finding/evaluating libraries |
| [vercel-react-native-skills] | List performance, animations, UI rules |

## Tab Structure

The app uses `@react-navigation/bottom-tabs` with 3 tabs:
1. **Native Date** - Standard date picker
2. **DateTime** - Combined date and time picker
3. **Modal Date** - Modal-based date picker

## Key Dependencies

- `@react-navigation/native` & `@react-navigation/bottom-tabs` - Navigation
- `@react-native-community/datetimepicker` - Date/time picker UI
- `react-native-screens` - Native screen optimization
- `react-native-safe-area-context` - Safe area handling

## Best Practices

- Use `StyleSheet.create()` for styles
- Memoize list items with `React.memo`
- Use `useCallback` for stable callback references
- Test on real devices for accurate performance