# Phone Code Picker - Research Results

### Recommended Libraries

| Library | Description | Pros | Cons | Link |
|---------|-------------|------|------|------|
| react-native-dialer-code-picker | Modern performant country code picker using FlashList | - Uses FlashList for performance<br>- Memoized filtering/sorting<br>- Lightweight with zero lag<br>- Both modal (DialerPicker) and list (DialerList) modes<br>- Full customization | - Newer library (less community examples)<br>- Requires @shopify/flash-list | https://www.npmjs.com/package/react-native-dialer-code-picker |
| react-native-country-select (rn-country-select) | Country picker with flags, search, i18n, offline support | - Supports Expo & CLI<br>- 32 languages<br>- Modern UI<br>- Cross-platform (iOS, Android, Web)<br>- Actively maintained (latest Apr 2026) | - Slightly heavier | https://github.com/AstrOOnauta/react-native-country-select/ |
| react-native-simple-country-picker | Flexible country picker with calling codes | - Zero dependencies<br>- 4 UI languages<br>- Whitelist support<br>- TypeScript | - Limited recent activity | https://github.com/baudtech/react-native-simple-country-picker |
| react-native-phone-picker-input | Phone input with country picker | - No third-party deps<br>- Built with Expo<br>- Full customization<br>- Fully typed | - Modal-based only | https://github.com/AtanuDebbarma/react-native-phone-country-picker-input |
| @digieggs/rn-country-code-picker | Searchable dropdown for country codes | - Uses device locale auto<br>- Simple API<br>- Long-standing | - Not actively maintained (2023)<br>- Requires react-native-svg | https://github.com/DIGIEGGS/rn-country-code-picker |

### Additional Options
- **@betterdev/react-native-country-codes-picker**: Multi-language support, popular countries feature

### Installation

For Expo:
```bash
npm install react-native-country-select react-native-safe-area-context
```

For React Native CLI:
```bash
npm install react-native-dialer-code-picker @shopify/flash-list
```

### Documentation & Resources
- [rn-country-select Expo Snack](https://snack.expo.dev/@astroonauta/react-native-country-select): Live demo
- [react-native-dialer-code-picker Medium Article](https://torsello.medium.com/introducing-react-native-dialer-code-picker-a-modern-performant-country-code-picker-for-react-33b54323124a): Introduction and performance details