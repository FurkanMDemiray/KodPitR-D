import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  ViewStyle,
  TextStyle,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

// ─── Types ───────────────────────────────────────────────────────────────────

interface PopUpNotificationProps {
  title?: string;
  message?: string;
  onDismiss?: () => void;
  /** Auto-hide after N milliseconds. Pass 0 to disable. */
  autoDismissMs?: number;
  visible?: boolean;
}

// ─── Component ───────────────────────────────────────────────────────────────

const PopUpNotification: React.FC<PopUpNotificationProps> = ({
  title = "Randevun yaklaşıyor.",
  message = "8. Hafta kontrolün 30 dakika sonra.",
  onDismiss,
  autoDismissMs = 4000,
  visible = true,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-12)).current;

  // Slide-in on mount
  useEffect(() => {
    if (!visible) return;

    Animated.parallel([
      Animated.spring(opacity, {
        toValue: 1,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }),
    ]).start();

    if (autoDismissMs > 0) {
      const timer = setTimeout(() => handleDismiss(), autoDismissMs);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleDismiss = () => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: -12,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => onDismiss?.());
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={[styles.container, { opacity, transform: [{ translateY }] }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
    >
      {/* Calendar Icon */}
      <View style={styles.iconWrapper}>
        <CalendarIcon />
      </View>

      {/* Text */}
      <View style={styles.textBlock}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.message} numberOfLines={2}>
          {message}
        </Text>
      </View>

      {/* Dismiss Button */}
      <Pressable
        style={styles.closeButton}
        onPress={handleDismiss}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        accessibilityLabel="Bildirimi kapat"
        accessibilityRole="button"
      >
        <CloseIcon />
      </Pressable>
    </Animated.View>
  );
};

// ─── Icons ────────────────────────────────────────────────────────────────────

const CalendarIcon: React.FC = () => (
  <Ionicons name="calendar-outline" size={28} color={ICON_COLOR} />
);

const CloseIcon: React.FC = () => (
  <Ionicons name="close" size={18} color={TEXT_MUTED} />
);

// ─── Styles ───────────────────────────────────────────────────────────────────

const ROSE = "#f4e8e8";
const ICON_COLOR = "#c0736e";
const TEXT_DARK = "#2d1f1f";
const TEXT_MUTED = "#8a6f6f";
const SHADOW = "#c4a5a5";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: ROSE,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    // Shadow (iOS)
    shadowColor: SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    // Elevation (Android)
    elevation: 5,
  } as ViewStyle,

  iconWrapper: {
    marginRight: 12,
  } as ViewStyle,

  textBlock: {
    flex: 1,
  } as ViewStyle,

  title: {
    fontSize: 14,
    fontWeight: "700",
    color: TEXT_DARK,
    letterSpacing: 0.1,
    marginBottom: 2,
  } as TextStyle,

  message: {
    fontSize: 13,
    fontWeight: "400",
    color: TEXT_MUTED,
    lineHeight: 18,
  } as TextStyle,

  closeButton: {
    marginLeft: 8,
  } as ViewStyle,
});

export default PopUpNotification;
