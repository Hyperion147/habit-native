import { Text } from "@react-navigation/elements";
import { StyleSheet, View } from "react-native";

export default function Test() {
  return (
    <View style={styles.view}>
      <Text>Test Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
