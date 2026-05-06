import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface ShadowButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ShadowButton({ children, onPress }: ShadowButtonProps) {
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      // transform: [
      //   { scale: withSpring(pressed.value ? 0.97 : 1, { damping: 15 }) },
      // ],
      shadowOpacity: withSpring(pressed.value ? 0.08 : 0.2, { damping: 15 }),
      shadowRadius: withSpring(pressed.value ? 2 : 6, { damping: 15 }),
    };
  });

  const innerShadowStyle = useAnimatedStyle(() => {
    return {
      opacity: withSpring(pressed.value ? 1 : 0, { damping: 15 }),
    };
  });

  return (
    <AnimatedPressable
      style={[styles.button, animatedStyle]}
      onPressIn={() => {
        pressed.value = 1;
      }}
      onPressOut={() => {
        pressed.value = 0;
      }}
      onPress={onPress}
    >
      <Animated.View style={[styles.innerShadow, innerShadowStyle]} />
      <View style={styles.buttonContent}>
        <Text style={styles.buttonText}>{children}</Text>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    margin: 10,
    borderRadius: 14,
    backgroundColor: "#f5f5f7",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    overflow: "hidden",
  },
  innerShadow: {
    ...StyleSheet.absoluteFill,
    borderTopWidth: 2,
    borderTopColor: "rgba(0, 0, 0, 0.15)",
    borderRadius: 14,
  },
  buttonContent: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
  },
});
