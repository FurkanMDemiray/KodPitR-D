import BoxShadow from "@/components/BoxShadow";
import { StyleSheet, Text, View } from "react-native";
import { ShadowPressable } from "react-native-inner-shadow";
import { ShadowButton } from "../components/ShadowButton";

type Category = "reminders" | "organization" | null;

function PressableExample() {
  return (
    <ShadowPressable
      shadowBlur={6}
      duration={150}
      damping={0.8}
      style={{
        width: 180,
        height: 60,
        backgroundColor: "#0081a7",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
      }}
      onPress={() => console.log("Pressed!")}
    >
      <Text style={{ color: "white", fontWeight: "bold" }}>Press Me</Text>
    </ShadowPressable>
  );
}
export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.buttonsWrapper}>
        <ShadowButton>Press Me</ShadowButton>

        <PressableExample />

        <BoxShadow></BoxShadow>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffff",
  },
  buttonsWrapper: {
    flexDirection: "column",
    gap: 20,
  },
});
