import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, Alert } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography, Colors } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  AvatarSelect: undefined;
};

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, "Login">;
};

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const { theme, isDark } = useTheme();
  const setCurrentUser = useAppStore((state) => state.setCurrentUser);
  const users = useAppStore((state) => state.users);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setCurrentUser(user);
    } else {
      setCurrentUser({
        id: "current",
        nickname: email.split("@")[0],
        email: email,
        bio: "New to AminoPlus!",
        avatar: 1,
        xp: 0,
        level: 1,
        status: "online",
        isVerified: false,
        friends: [],
        communities: [],
        createdAt: new Date(),
      });
    }
  };

  const handleGoogleSignIn = () => {
    setCurrentUser(users[0]);
  };

  const inputStyle = [
    styles.input,
    {
      backgroundColor: theme.backgroundDefault,
      color: theme.text,
    },
  ];

  return (
    <ScreenKeyboardAwareScrollView>
      <ThemedText type="h2" style={styles.title}>
        Welcome Back
      </ThemedText>
      <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
        Sign in to continue to AminoPlus
      </ThemedText>

      <Spacer height={Spacing["3xl"]} />

      <View style={styles.fieldContainer}>
        <ThemedText type="small" style={styles.label}>
          Email
        </ThemedText>
        <TextInput
          style={inputStyle}
          value={email}
          onChangeText={setEmail}
          placeholder="your.email@example.com"
          placeholderTextColor={theme.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
          returnKeyType="next"
        />
      </View>

      <Spacer height={Spacing.lg} />

      <View style={styles.fieldContainer}>
        <ThemedText type="small" style={styles.label}>
          Password
        </ThemedText>
        <View style={styles.passwordContainer}>
          <TextInput
            style={[inputStyle, styles.passwordInput]}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor={theme.textSecondary}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            returnKeyType="done"
          />
          <Pressable
            style={styles.eyeButton}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Feather
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color={theme.textSecondary}
            />
          </Pressable>
        </View>
      </View>

      <Spacer height={Spacing["2xl"]} />

      <Button onPress={handleLogin}>Sign In</Button>

      <Spacer height={Spacing.xl} />

      <View style={styles.dividerContainer}>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <ThemedText type="small" style={[styles.dividerText, { color: theme.textSecondary }]}>
          or
        </ThemedText>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
      </View>

      <Spacer height={Spacing.xl} />

      <Pressable
        style={({ pressed }) => [
          styles.googleButton,
          { backgroundColor: theme.backgroundDefault, opacity: pressed ? 0.8 : 1 },
        ]}
        onPress={handleGoogleSignIn}
      >
        <Feather name="mail" size={20} color={theme.text} />
        <ThemedText type="body" style={styles.googleButtonText}>
          Continue with Google
        </ThemedText>
      </Pressable>

      <Spacer height={Spacing["3xl"]} />

      <View style={styles.footer}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Don't have an account?{" "}
        </ThemedText>
        <Pressable onPress={() => navigation.navigate("Register")}>
          <ThemedText type="small" style={{ color: theme.primary }}>
            Sign Up
          </ThemedText>
        </Pressable>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: Spacing.xl,
  },
  subtitle: {
    marginTop: Spacing.sm,
  },
  fieldContainer: {
    width: "100%",
  },
  label: {
    marginBottom: Spacing.sm,
    fontWeight: "600",
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.body.fontSize,
  },
  passwordContainer: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: Spacing["5xl"],
  },
  eyeButton: {
    position: "absolute",
    right: Spacing.lg,
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: Spacing.lg,
  },
  googleButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  googleButtonText: {
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
