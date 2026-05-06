# Notification App

A React Native (Expo) notification app with global overlay notifications.

## Components

### NotificationContext (`src/component/NotificationContext.tsx`)

Global notification provider that renders an overlay notification at the top of the screen, independent of navigation. Uses `position: absolute` with high z-index to stay on top of all screens.

### PopUpNotification (`src/component/PopUpNotification.tsx`)

Local notification component with slide-in animations (for use within specific screens).

## Usage

### Global Notification (Recommended)

1. Wrap your app with `NotificationProvider` in `_layout.tsx`:

```tsx
import { NotificationProvider } from "./component/NotificationContext";

export default function RootLayout() {
  return (
    <NotificationProvider>
      <Stack />
    </NotificationProvider>
  );
}
```

2. Use anywhere in your app:

```tsx
import { useNotification } from "./component/NotificationContext";

function MyScreen() {
  const { showNotification } = useNotification();

  const handlePress = () => {
    showNotification({
      title: "Randevun yaklaşıyor.",
      message: "8. Hafta kontrolü 30 dakika sonra.",
      duration: 4000, // auto-dismiss after 4s, pass 0 to disable
    });
  };

  return <Button title="Bildirim Göster" onPress={handlePress} />;
}
```

### Options

| Property | Type | Required | Default | Description |
|----------|------|----------|---------|-------------|
| `title` | string | Yes | - | Notification title |
| `message` | string | Yes | - | Notification message |
| `duration` | number | No | 4000 | Auto-dismiss timeout in ms (0 to disable) |

## Get Started

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npx expo start
```

## Tech Stack

- Expo SDK 55
- React Native 0.83
- Expo Router (file-based routing)
- @react-native-vector-icons/ionicons
- React Native Reanimated