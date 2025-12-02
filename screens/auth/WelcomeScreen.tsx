import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  AvatarSelect: undefined;
};

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, "Welcome">;
};

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const insets = useSafeAreaInsets();
  const { isDark } = useTheme();

  return (
    <LinearGradient
      colors={isDark ? ["#1a0a2e", "#0f0f0f"] : ["#8B5CF6", "#3B82F6"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={[styles.content, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <View style={styles.logoContainer}>
          <Image
            source={require("@/assets/images/icon.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <ThemedText
            type="h1"
            style={styles.title}
            lightColor="#FFFFFF"
            darkColor="#FFFFFF"
          >
            AminoPlus
          </ThemedText>
          <ThemedText
            type="body"
            style={styles.tagline}
            lightColor="rgba(255,255,255,0.8)"
            darkColor="rgba(255,255,255,0.8)"
          >
            Connect with communities that share your passions
          </ThemedText>
        </View>

        <View style={styles.buttonsContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.primaryButton,
              { opacity: pressed ? 0.9 : 1 },
            ]}
            onPress={() => navigation.navigate("Login")}
          >
            <ThemedText
              type="body"
              style={styles.buttonText}
              lightColor="#8B5CF6"
              darkColor="#8B5CF6"
            >
              Sign In
            </ThemedText>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.secondaryButton,
              { opacity: pressed ? 0.9 : 1 },
            ]}
            onPress={() => navigation.navigate("Register")}
          >
            <ThemedText
              type="body"
              style={styles.buttonText}
              lightColor="#FFFFFF"
              darkColor="#FFFFFF"
            >
              Create Account
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing["5xl"],
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  tagline: {
    textAlign: "center",
    maxWidth: 280,
  },
  buttonsContainer: {
    width: "100%",
    gap: Spacing.md,
  },
  button: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    backgroundColor: "#FFFFFF",
  },
  secondaryButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  buttonText: {
    fontWeight: "600",
  },
});
