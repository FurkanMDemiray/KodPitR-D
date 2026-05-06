import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { View, StyleSheet, Text, Pressable, Animated } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";

export interface NotificationOptions {
  title: string;
  message: string;
  duration?: number;
}

interface NotificationContextType {
  showNotification: (options: NotificationOptions) => void;
  hideNotification: () => void;
}

const NotificationContext = createContext<NotificationContextType | null>(null);

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotification must be used within NotificationProvider");
  return ctx;
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [options, setOptions] = useState<NotificationOptions>({ title: "", message: "" });
  const opacity = useState(new Animated.Value(0))[0];
  const translateY = useState(new Animated.Value(-20))[0];

  const showNotification = useCallback((opts: NotificationOptions) => {
    setOptions(opts);
    setVisible(true);
    Animated.parallel([
      Animated.spring(opacity, { toValue: 1, useNativeDriver: true, tension: 80, friction: 10 }),
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true, tension: 80, friction: 10 }),
    ]).start();

    const duration = opts.duration ?? 4000;
    if (duration > 0) {
      setTimeout(() => hideNotification(), duration);
    }
  }, [opacity, translateY]);

  const hideNotification = useCallback(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: -20, duration: 250, useNativeDriver: true }),
    ]).start(() => setVisible(false));
  }, [opacity, translateY]);

  return (
    <NotificationContext.Provider value={{ showNotification, hideNotification }}>
      {children}
      {visible && (
        <Animated.View
          style={[
            styles.container,
            { opacity, transform: [{ translateY }] },
          ]}
        >
          <View style={styles.iconWrapper}>
            <Ionicons name="calendar-outline" size={24} color="#c0736e" />
          </View>
          <View style={styles.textBlock}>
            <Text style={styles.title} numberOfLines={1}>
              {options.title}
            </Text>
            <Text style={styles.message} numberOfLines={2}>
              {options.message}
            </Text>
          </View>
          <Pressable
            style={styles.closeButton}
            onPress={hideNotification}
            hitSlop={10}
          >
            <Ionicons name="close" size={18} color="#8a6f6f" />
          </Pressable>
        </Animated.View>
      )}
    </NotificationContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 60,
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f4e8e8",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    zIndex: 9999,
    shadowColor: "#c4a5a5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },
  iconWrapper: {
    marginRight: 12,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2d1f1f",
    letterSpacing: 0.1,
    marginBottom: 2,
  },
  message: {
    fontSize: 13,
    fontWeight: "400",
    color: "#8a6f6f",
    lineHeight: 18,
  },
  closeButton: {
    marginLeft: 8,
  },
});