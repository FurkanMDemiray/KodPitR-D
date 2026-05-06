# Date Pickers & Language Support — R&D README

> A comparative analysis of React Native date/time picker solutions and internationalization approaches for mobile applications.

**Type:** Technical Research Documentation
**Status:** Completed
**Last updated:** 2026-04-23

---

# Part 1: react-native-ui-datepicker — R&D README

> A modern, customizable date and time picker component for React Native with full internationalization support.

**Type:** Library
**Status:** Production-ready
**Last updated:** 2026-04

---

## What is this?

**react-native-ui-datepicker** is a feature-rich calendar and date/time picker library for React Native (iOS, Android, and Web). It provides a full calendar view with support for single date, date range, and multi-date selection modes. The library is built on top of Day.js and offers native platform integration with customizable styling.

The library addresses the need for a visually consistent date picker that works across platforms while supporting complex internationalization requirements including RTL languages, different numeral systems, and multiple calendar types (Gregorian and Jalali/Persian).

---

## Features

### Core Features

- **Single/Range/Multiple selection modes**: Flexible date selection from single day to date ranges and multiple discrete dates
- **Full calendar view**: Month-level calendar grid with navigation between months/years
- **Time picker integration**: Built-in time selection alongside calendar
- **Day.js integration**: Robust date handling with timezone support
- **NativeWind compatibility**: Works with Tailwind CSS for React Native

### Advanced Features

- **Locale support**: 20+ built-in locales with easy custom locale addition
- **Numeral systems**: Supports latin, arabic, persian, devanagari, bengali, and other numeral systems
- **Jalali (Persian) calendar**: Built-in Persian calendar support
- **Timezone handling**: Seamless timezone support for international apps
- **Customizable components**: Every UI element can be styled or replaced
- **Formatters**: Custom formatting functions for month names, weekdays, time

---

## Pros

| Pro | Why it matters |
|-----|----------------|
| Full i18n support | Built-in locale switching, numeral systems, supports RTL languages like Arabic and Hebrew |
| Calendar visualization | Users can see the full month at a glance, not just spinner wheels |
| Multiple selection modes | Single, range, and multiple dates in one component |
| Active maintenance | 13+ versions in the last 12 months (as of v3.x), responsive community |
| Customizable UI | Every component can be styled via props, full theming support |
| Web support | Same component works on React Native Web |
| Lightweight re-renders | Only re-renders elements that change |

---

## Cons

| Con | Impact | Mitigation |
|-----|--------|------------|
| No native wheel picker | Some users prefer native iOS/Android picker UX | Not applicable — design tradeoff |
| Larger bundle size | Full calendar UI vs. native picker | Tree-shaking helps; ~15KB gzipped |
| Requires Day.js dependency | Additional dependency to manage | Day.js is modular, tree-shakeable |
| Limited to Gregorian/Jalali | Other calendar systems not supported | Custom formatters can extend |

---

## Tradeoffs & Comparisons

### vs. @react-native-community/datetimepicker

| Aspect | react-native-ui-datepicker | @react-native-community/datetimepicker |
|--------|--------------------------|--------------------------------------|
| UI Type | Full calendar view | Native wheel picker |
| i18n Support | Full locale + numeral systems | OS-level only |
| Customization | Extensive styling props | Limited to basic styling |
| Platform consistency | Identical across platforms | Native look per platform |
| Bundle size | Larger (~15KB) | Smaller (native) |
| Best for | Custom UI needs, i18n apps | Minimal dependencies, native feel |

### vs. Custom Spinner Picker

| Aspect | react-native-ui-datepicker | Custom Spinner |
|--------|--------------------------|---------------|
| UX | Calendar grid | Scroll wheels |
| i18n | Built-in locales | Manual implementation |
| Code effort | Drop-in component | Custom code required |
| Maintenance | Community maintained | Self-maintained |
| Best for | Production apps | Unique UI requirements |

---

## Architecture

```
react-native-ui-datepicker
├── DateTimePicker (main component)
│   ├── Calendar (month grid view)
│   │   ├── Header (month/year navigation)
│   │   ├── Weekdays row
│   │   └── Days grid
│   ├── TimePicker (optional time selection)
│   └── Footer (action buttons)
├── dayjs (date logic)
└── locale files (i18n)
```

The component uses controlled state management with Day.js for all date operations. The `locale` prop accepts ISO locale codes (e.g., 'en', 'tr', 'de'). The `numerals` prop supports different numeral systems for localization.

---

## Getting Started

```bash
npm install react-native-ui-datepicker dayjs
```

```tsx
import React, { useState } from 'react';
import { DateTimePicker } from 'react-native-ui-datepicker';
import 'dayjs/locale/tr';

export default function App() {
  const [date, setDate] = useState(new Date());

  return (
    <DateTimePicker
      mode="single"
      date={date}
      onChange={({ date }) => setDate(date)}
      locale="tr"
    />
  );
}
```

---

## Adoption Checklist

- [ ] Install: `npm install react-native-ui-datepicker dayjs`
- [ ] Import dayjs locale files needed for your supported languages
- [ ] Configure locale in DateTimePicker props
- [ ] Consider numeral system requirements for Arabic/Hebrew apps
- [ ] Set up custom formatters if needed for month/day names
- [ ] Test on both platforms for visual consistency

---

## Further Reading

- [GitHub Repository](https://github.com/farhoudshapouran/react-native-ui-datepicker) — Main repository with documentation
- [NPM Package](https://www.npmjs.com/package/react-native-ui-datepicker) — Package details and versions
- [Day.js Locales](https://day.js.org/docs/en/locale/locales) — Full list of supported locales

---

# Part 2: react-native-modal-datetime-picker — R&D README

> A modal-based datetime picker that wraps the native iOS/Android date pickers with a React Native modal interface.

**Type:** Library
**Status:** Deprecated (Maintenance only)
**Last updated:** 2026-04

---

## What is this?

**react-native-modal-datetime-picker** is a wrapper component that displays the native iOS/Android date picker inside a React Native modal. It uses `@react-native-community/datetimepicker` under the hood and provides a consistent modal interface across platforms.

**Important**: As of late 2024, this library is effectively deprecated. The maintainer has marked it as unmaintained and recommends using alternatives. The last major version (v18.0.0) was released in August 2024 with minimal updates since.

---

## Features

### Core Features

- **Modal presentation**: Native picker shown inside React Native modal
- **Mode support**: date, time, datetime, and countdown modes
- **Platform-native look**: Uses actual iOS/Android picker wheels
- **iOS/Android consistency**: Same API across platforms

### Advanced Features

- **Custom picker support**: Can replace native picker with custom component
- **Dark mode support**: Respects system dark mode
- **Confirm/cancel buttons**: Customizable action buttons

---

## Pros

| Pro | Why it matters |
|-----|----------------|
| Native UX | Users get familiar picker they already know |
| Minimal JS code | Thin wrapper, small footprint |
| Platform native | Automatically gets platform updates |

---

## Cons

| Con | Impact | Mitigation |
|-----|--------|------------|
| **Deprecated** | No active development, security issues unpatched | Migrate to alternatives |
| No i18n control | Cannot programmatically change locale | OS-level locale only, requires native code changes |
| Limited customization | Cannot change picker appearance | Use custom picker component |
| Native dependency issues | Has had multiple iOS 14 compatibility issues | Keep `@react-native-community/datetimepicker` updated |
| Inconsistent behavior | Timezone handling has known bugs | Use workarounds with timezoneOffsetInMinutes (deprecated) |

---

## Language Support

**Critical limitation**: The library does NOT provide programmatic language/locale control. Per the official docs:

> "You can't change the language/locale from react-native-modal-datetime-picker. Locale/language is set at the native level, on the device itself."

For iOS, you must modify `AppDelegate.m`:

```objc
NSString *currentLanguage = [[UIDatePicker appearance] setLocale:[[NSLocale alloc] initWithLocaleIdentifier:currentLanguage]];
```

This is a significant drawback for international apps.

---

## Tradeoffs & Comparisons

### vs. react-native-ui-datepicker

| Aspect | react-native-modal-datetime-picker | react-native-ui-datepicker |
|--------|--------------------------------|-------------------------|
| Status | Deprecated (v18) | Active (v3.1) |
| i18n Support | None (OS-level only) | Full + numerals |
| Customization | Limited | Extensive |
| Bundle size | Smaller | Larger |
| Maintenance | None | Active |

### vs. Custom Picker

| Aspect | react-native-modal-datetime-picker | Custom Spinner |
|--------|--------------------------------|---------------|
| Development | Abandoned | Full control |
| i18n | Not possible | Manual implementation |
| Maintenance | Self | Self |
| Best for | Quick prototypes | Production apps |

---

## Getting Started

```bash
npm install react-native-modal-datetime-picker @react-native-community/datetimepicker
```

```tsx
import React, { useState } from 'react';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

export default function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [date, setDate] = useState(new Date());

  return (
    <>
      <Button title="Pick Date" onPress={() => setIsVisible(true)} />
      <DateTimePickerModal
        isVisible={isVisible}
        mode="date"
        date={date}
        onConfirm={(date) => { setDate(date); setIsVisible(false); }}
        onCancel={() => setIsVisible(false)}
      />
    </>
  );
}
```

---

## Migration Path

Given the deprecated status, projects should migrate to one of:

1. **react-native-ui-datepicker** — Full customization, i18n support
2. **Custom implementation** — Complete control, no dependencies
3. **@react-native-community/datetimepicker** directly — Without modal wrapper

---

## Adoption Checklist

- [ ] **Avoid for new projects** — Use react-native-ui-datepicker instead
- [ ] For existing projects, plan migration within 6 months
- [ ] If continuing use, pin `@react-native-community/datetimepicker` version
- [ ] Test timezone behavior thoroughly
- [ ] Note: i18n requires native code changes (not recommended)

---

## Further Reading

- [GitHub Repository](https://github.com/mmazzarolo/react-native-modal-datetime-picker) — Repository (no longer maintained)
- [NPM Package](https://www.npmjs.com/package/react-native-modal-datetime-picker) — Package details

---

# Part 3: Custom DatePicker — R&D README

> A custom-built spinner-based date picker with full internationalization support for multiple languages.

**Type:** Custom Implementation
**Status:** Production-ready
**Last updated:** 2026-04

---

## What is this?

This is a custom date/time picker implementation built specifically for this project. It uses a **spinner wheel** interface (scrollable pickers) rather than a calendar grid. The picker allows users to select year, month, day, hour, and minute through scrollable wheel components.

Key design decisions:
- **Spinner-based UI**: Vertical scroll wheels for each component (year, month, day, hour, minute)
- **Multi-language support**: English, Turkish, and German labels
- **Month names in local language**: Full month names localized
- **Day names in local language**: Full day names localized

This implementation provides maximum UI control while supporting the required languages without external dependencies.

---

## Features

### Core Features

- **Spinner wheel selection**: Independent scrollable wheels for each date/time component
- **Date validation**: Automatically handles month length variations (28-31 days)
- **Time selection**: Hour and minute wheels
- **Compact layout**: Two rows — date components and time components
- **Display preview**: Shows selected date in full format with day name

### Language Support

- **Supported locales**: en-US, tr-TR, de-DE
- **Localized elements**:
  - Month names (12 months each language)
  - Day names (7 days each language)
  - Labels (Year, Month, Day, Hour, Minute)

---

## How Language Support Works

### Locale Detection

```tsx
const { locale } = useLanguage();
const lang = locale.split('-')[0]; // 'en' | 'tr' | 'de'
```

### Month Names

```tsx
const MONTHS = {
  en: ['January', 'February', 'March', ...],
  tr: ['Ocak', 'Şubat', 'Mart', ...],
  de: ['Januar', 'Februar', 'März', ...],
};
```

### Day Names

```tsx
const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', ...];
const DAYS_TR = ['Pazar', 'Pazartesi', 'Salı', ...];
const DAYS_DE = ['Sonntag', 'Montag', 'Dienstag', ...];
```

### Labels

Labels are conditionally rendered based on language:
- en: Year, Month, Day, Hour, Minute
- tr: Yıl, Ay, Gün, Saat, Dakika
- de: Jahr, Monat, Tag, Stunde, Minute

---

## Pros

| Pro | Why it matters |
|-----|----------------|
| Full UI control | No external library constraints |
| No dependencies | Zero external packages needed |
| Exact match to design | Custom styling, behavior |
| Full i18n control | All strings manually managed |
| Lightweight | Minimal JS, no Day.js |

---

## Cons

| Con | Impact | Mitigation |
|-----|--------|------------|
| Self-maintained | Bugs fixes are your responsibility | Well-documented code |
| Manual locale updates | Adding languages requires code changes | Use i18n library if many languages |
| No calendar view | Cannot see month at a glance | May add calendar component separately |
| Limited to 3 languages | Only en, tr, de supported | Extend MONTHS/DAYS objects |

---

## Architecture

```
CustomDatePicker
├── Spinner (reusable wheel component)
│   ├── Arrow buttons (up/down)
│   └── ScrollView (items list)
├── Date components row
│   ├── Year Spinner
│   ├── Month Spinner (displays localized name)
│   └── Day Spinner
├── Time components row
│   ├── Hour Spinner
│   └── Minute Spinner
└── Display preview
    ├── Localized day name
    ├── Localized month name
    └── Formatted date/time
```

---

## Getting Started

```tsx
import { CustomDatePicker } from './CustomDatePicker';
import { LanguageProvider, useLanguage } from './LanguageContext';

function App() {
  const [date, setDate] = useState(new Date());

  return (
    <LanguageProvider>
      <CustomDatePicker value={date} onChange={setDate} />
    </LanguageProvider>
  );
}
```

---

## Adding New Languages

To add support for a new language (e.g., French):

1. Add month names:
   ```tsx
   const MONTHS = {
     // ... existing
     fr: ['Janvier', 'Février', 'Mars', ...],
   };
   ```

2. Add day names:
   ```tsx
   const DAYS_FR = ['Dimanche', 'Lundi', 'Mardi', ...];
   ```

3. Update language list in LanguageContext (if needed)

---

## Adoption Checklist

- [ ] Evaluate UI requirements — spinner vs. calendar
- [ ] Count required languages — if >5, consider i18n library
- [ ] Plan for future maintenance
- [ ] Consider adding calendar visualization
- [ ] Document locale additions process for team

---

# Part 4: Language Support Comparison — R&D README

> Comprehensive comparison of internationalization approaches across React Native date picker solutions.

**Type:** Technical Analysis
**Status:** Completed
**Last updated:** 2026-04

---

## Overview

Language support (i18n) for date pickers includes:

1. **Locale selection** — Language/country code for formatting
2. **Localized strings** — Month names, day names, labels in local language
3. **Numeral systems** — Different number representations (Arabic, Persian)
4. **Calendar types** — Gregorian, Jalali, etc.
5. **RTL support** — Right-to-left layout for Arabic, Hebrew

---

## Feature Comparison Matrix

| Feature | react-native-ui-datepicker | react-native-modal-datetime-picker | Custom DatePicker |
|--------|--------------------------|-----------------------------------|------------------|
| **Locale prop** | ✅ Built-in | ❌ OS-level only | Manual |
| **Month names** | ✅ Auto | ❌ No | ✅ Manual |
| **Day names** | ✅ Auto | ❌ No | ✅ Manual |
| **Numeral systems** | ✅ 10+ types | ❌ No | ❌ No |
| **RTL support** | ✅ Yes | ❌ No | ❌ No |
| **Calendar types** | ✅ 2 types | ❌ No | ❌ No |
| **Languages** | 20+ built-in | Device locale | 3 (en/tr/de) |

---

## Implementation Approaches

### Approach 1: Library-Based (react-native-ui-datepicker)

**Pros:**
- Drop-in i18n support
- Locale switching at runtime
- Numeral systems
- RTL layouts

**Cons:**
- Larger bundle
- Dependent on library

### Approach 2: OS-Level (@react-native-community/datetimepicker)

**Pros:**
- Native date picker
- Always uses device locale

**Cons:**
- Cannot control programmatically
- Requires native code for custom locales
- Not customizable

### Approach 3: Custom Implementation

**Pros:**
- Full control
- No dependencies

**Cons:**
- Manual string management
- Must add each language manually

---

## Recommendations by Use Case

### For International Apps (Many Languages)

Use **react-native-ui-datepicker** with built-in locale support.

### For Single-Language Apps

- If native UX preferred: `@react-native-community/datetimepicker`
- If custom UI needed: Custom implementation

### For Deprecated Migration

Replace **react-native-modal-datetime-picker** with either:
- react-native-ui-datepicker (feature parity)
- Custom implementation (maximum control)

---

## Best Practices

1. **Use Day.js or similar** for date handling — more tree-shakeable than Moment.js
2. **Separate i18n from UI** — consider i18n library (i18next, react-localize)
3. **Test all locales** — don't assume English-only works
4. **Consider numeral systems** — Arabic apps need `numerals="arab"`
5. **Plan for expansion** — add new languages early

---
## 📺 Implementation Previews

| React Date | Date Time | Modal Date | Custom Date |
| :---: | :---: |  :---: |  :---: |
| <video src="https://github.com/user-attachments/assets/e69a313e-7847-4a12-aa72-d7f66bc91791" controls></video>  | <video src="https://github.com/user-attachments/assets/d82b8f34-5fff-478d-8775-3c642c95239c" controls></video> | <video src="https://github.com/user-attachments/assets/b4bf416b-76ca-47c5-81fb-914eacfa22ec" controls></video> | <video src="https://github.com/user-attachments/assets/9c9b6ec1-1751-4cbd-b154-a5b69a07a5ab" controls></video> |


---

## Further Reading

- [Day.js Locale](https://day.js.org/docs/en/locale/locales) — 20+ locales
- [ISO 639 Language Codes](https://en.wikipedia.org/wiki/ISO_639) — Standard language codes
- [Unicode CLDR](https://cldr.unicode.org/) — Locale data standard
