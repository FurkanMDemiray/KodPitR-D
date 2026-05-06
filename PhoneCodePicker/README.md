# React Native Country/Phone Pickers — R&D README

> Comparison of three approaches for country code and phone number picker components in React Native apps.

**Type:** Library / Custom Component
**Status:** Mixed (see each)
**Last updated:** 2025-04-27

---

## @avaiyakapil/react-native-country-picker

> Full-featured country picker with 250+ countries, flags, and calling codes.

**Status:** Production-ready
**License:** ISC

### Features

- 250+ countries with flags (emoji) and calling codes
- Built-in search/filter
- Modal picker UI
- TypeScript support
- Customizable styling

### Install

```bash
npm install @avaiyakapil/react-native-country-picker react-native-vector-icons react-native-safe-area-context
```

### Demo

```tsx
import CountryPicker from "@avaiyakapil/react-native-country-picker";

<CountryPicker
  countryCode="US"
  onSelect={(code) => setCode(code)}
  withFilter
  withFlag
  withCallingCode
  withEmoji
/>;
```

### Pros

| Pro               | Why it matters                 |
| ----------------- | ------------------------------ |
| 250+ countries    | Covers virtually all use cases |
| Drop-in component | Quick to integrate             |
| TypeScript        | Type safety out of the box     |

### Cons

| Con                                  | Impact                          | Mitigation              |
| ------------------------------------ | ------------------------------- | ----------------------- |
| Uses vector icons                    | Extra dependency, larger bundle | Use emoji flags instead |
| Not compatible with new architecture | Fails on RN 0.83+               | Use alternative         |
| Limited customization                | Modal styling locked            | Fork and modify         |

---

## react-native-phone-input

> Phone input component with built-in country picker and validation.

**Status:** Production-ready (older)
**License:** MIT

### Features

- Phone number input with formatting
- Country picker modal
- Phone validation
- Custom flag support

### Install

```bash
npm install react-native-phone-input
```

### Demo

```tsx
import PhoneInput from "react-native-phone-input";

<PhoneInput ref={phoneRef} initialCountry="us" />;
```

### Pros

| Pro              | Why it matters                    |
| ---------------- | --------------------------------- |
| Phone validation | Built-in number validation        |
| Formatting       | Auto-formats as user types        |
| Customizable     | Flag, countries list configurable |

### Cons

| Con                     | Impact                  | Mitigation          |
| ----------------------- | ----------------------- | ------------------- |
| Older library           | Not actively maintained | Use alternatives    |
| New architecture issues | May fail on RN 0.83+    | Test thoroughly     |
| Limited docs            | Harder to debug         | Check GitHub issues |

---

## Custom Country Picker (Your Implementation)

> Lightweight custom picker with 65 countries, search, and modal UI.

**Status:** In development
**License:** MIT

### Features

- 65 most-used countries with emoji flags
- Searchable modal with filter
- Uses react-native-safe-area-context
- Full customization control

### Install

```tsx
// Already in your codebase at src/components/
import CountryPicker from "./components/CountryPicker";

<CountryPicker selectedCountryCode="US" onSelect={handleSelect} />;
```

### Pros

| Pro                         | Why it matters                  |
| --------------------------- | ------------------------------- |
| No extra dependencies       | Smaller bundle                  |
| Full control                | Custom behavior/styling         |
| New architecture compatible | Works on RN 0.83+               |
| Lightweight                 | ~65 countries covers most cases |

### Cons

| Con             | Impact           | Mitigation                  |
| --------------- | ---------------- | --------------------------- |
| 65 countries    | Limited coverage | Add more to countries.ts    |
| DIY maintenance | You own updates  | Add new countries as needed |

---

## Comparison

| Aspect       | @avaiyakapil  | react-native-phone-input | Custom           |
| ------------ | ------------- | ------------------------ | ---------------- |
| Countries    | 250+          | 200+                     | 65               |
| New Architecture | No            | No                       | Yes              |
| Dependencies | 3             | 0                        | 1                |
| Maintenance  | Active        | Low                      | You decide       |
| Bundle size  | ~550KB        | ~100KB                   | ~5KB             |
| Best for     | Full coverage | Phone input+validation   | Lightweight apps |

---

## Adoption Checklist

- [ ] If you need 250+ countries: use @avaiyakapil (with caveats for new arch)
- [ ] If you need validation + input: use react-native-phone-input (test on new arch)
- [ ] If you want full control + small bundle: use custom picker
- [ ] Test on RN 0.83+ before production

---

## Further Reading

- [NPM: @avaiyakapil/react-native-country-picker](https://www.npmjs.com/package/@avaiyakapil/react-native-country-picker)
- [NPM: react-native-phone-input](https://www.npmjs.com/package/react-native-phone-input)
- [Your custom picker code](./src/components/)
