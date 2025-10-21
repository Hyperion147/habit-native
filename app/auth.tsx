import { useState } from "react";
import { KeyboardAvoidingView, Platform, View, StyleSheet, Text } from "react-native";
import { Button, TextInput } from "react-native-paper";
import "./global.css"

export default function AuthScreen() {
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  
  const handleAuth = async () => {
    
  }

  const handleSwitch = () => {
    setIsSignUp((prev) => !prev);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text className="bg-gray-500 text-center">
          {isSignUp ? "Create Account" : "Welcome Back"}
        </Text>

        <TextInput
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          mode="outlined"
        />
        <TextInput
          label="Password"
          autoCapitalize="none"
          keyboardType="email-address"
          mode="outlined"
        />

        <Button mode="contained-tonal" onPress={handleAuth}>
          {isSignUp ? "Sign Up" : "Sign In"}
        </Button>
        <Button mode="text" onPress={handleSwitch}>
          {isSignUp
            ? "Already have an account? Sign In"
            : "Don't have an account? Sign Up"}
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#f5f5f5",
    marginTop: 4,
  },
  content: {
    flex: 1,
    gap: 4,
    paddingHorizontal: 14,
    justifyContent: "center",
  },
  title: {
    color: "purple",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "600",
  },
});
