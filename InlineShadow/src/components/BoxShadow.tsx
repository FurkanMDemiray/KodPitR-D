import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const BoxShadow = () => {
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    // Handle button press
    // apply boxShadow when pressed
    setIsPressed(!isPressed);
  };

  return (
    <View style={styles.outerBox}>
      <View style={styles.insideBox}>
        <Pressable onPress={handlePress}>
          <Text>BoxShadow</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default BoxShadow;

const styles = StyleSheet.create({
  outerBox: {
    width: 200,
    height: 80,
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#000",
  },
  insideBox: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    boxShadow: "-4px -4px 0px rgba(0, 0, 0, 0.1)",
  },
});
