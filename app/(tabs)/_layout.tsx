import { Tabs } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "cyan",
        tabBarActiveBackgroundColor: "coral",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Index",
          tabBarIcon: ({color}) => <Entypo name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen name="test" options={{ title: "Test" }} />
    </Tabs>
  );
}
