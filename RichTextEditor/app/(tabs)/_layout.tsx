import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
// add icons to tabs

const RootLayout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="enriched"
        options={{
          title: "Enriched",
          headerShown: false,
          tabBarIcon: () => (
            <MaterialCommunityIcons
              name="abjad-arabic"
              size={24}
              color="black"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: "Rich Text",
          headerShown: false,
          tabBarIcon: () => (
            <MaterialCommunityIcons name="text" size={24} color="black" />
          ),
        }}
      />
    </Tabs>
    // <Stack>
    //   <Stack.Screen name="index" options={{ headerShown: false }} />
    //   <Stack.Screen name="enriched" options={{ headerShown: false }} />
    // </Stack>
  );
};

export default RootLayout;
