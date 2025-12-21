import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, Image } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Typography } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

const AVATARS = [
  require("@/assets/avatars/avatar1.png"),
  require("@/assets/avatars/avatar2.png"),
  require("@/assets/avatars/avatar3.png"),
  require("@/assets/avatars/avatar4.png"),
  require("@/assets/avatars/avatar5.png"),
  require("@/assets/avatars/avatar6.png"),
  require("@/assets/avatars/avatar7.png"),
  require("@/assets/avatars/avatar8.png"),
];

import { RouteProp } from "@react-navigation/native";

type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  AvatarSelect: { email: string };
};

type AvatarSelectScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, "AvatarSelect">;
  route: RouteProp<AuthStackParamList, "AvatarSelect">;
};

export default function AvatarSelectScreen({ navigation, route }: AvatarSelectScreenProps) {
  const { theme } = useTheme();
  const setCurrentUser = useAppStore((state) => state.setCurrentUser);
  const email = route.params?.email || "user@example.com";

  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [nickname, setNickname] = useState("");
  const [bio, setBio] = useState("");

  const handleSelectAvatar = (index: number) => {
    setSelectedAvatar(index);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleComplete = () => {
    if (!nickname.trim()) {
      return;
    }

    setCurrentUser({
      id: Math.random().toString(36).substring(7),
      nickname: nickname.trim(),
      email: email,
      bio: bio.trim() || "New to AminoPlus!",
      avatar: selectedAvatar + 1,
      xp: 0,
      level: 1,
      status: "online",
      isVerified: false,
      friends: [],
      communities: [],
      createdAt: new Date().toISOString(),
    });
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
        Set Up Your Profile
      </ThemedText>
      <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
        Choose an avatar and create your nickname
      </ThemedText>

      <Spacer height={Spacing["3xl"]} />

      <ThemedText type="small" style={styles.label}>
        Choose Your Avatar
      </ThemedText>

      <View style={styles.avatarGrid}>
        {AVATARS.map((avatar, index) => (
          <Pressable
            key={index}
            onPress={() => handleSelectAvatar(index)}
            style={({ pressed }) => [
              styles.avatarContainer,
              {
                borderColor:
                  selectedAvatar === index ? theme.primary : "transparent",
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Image source={avatar} style={styles.avatar} resizeMode="cover" />
            {selectedAvatar === index ? (
              <View style={[styles.checkmark, { backgroundColor: theme.primary }]}>
                <Feather name="check" size={12} color="#FFFFFF" />
              </View>
            ) : null}
          </Pressable>
        ))}
      </View>

      <Spacer height={Spacing["2xl"]} />

      <View style={styles.fieldContainer}>
        <ThemedText type="small" style={styles.label}>
          Nickname
        </ThemedText>
        <TextInput
          style={inputStyle}
          value={nickname}
          onChangeText={setNickname}
          placeholder="Enter your nickname"
          placeholderTextColor={theme.textSecondary}
          autoCapitalize="none"
          returnKeyType="next"
          maxLength={20}
        />
      </View>

      <Spacer height={Spacing.lg} />

      <View style={styles.fieldContainer}>
        <ThemedText type="small" style={styles.label}>
          Bio (optional)
        </ThemedText>
        <TextInput
          style={[inputStyle, styles.bioInput]}
          value={bio}
          onChangeText={setBio}
          placeholder="Tell us about yourself..."
          placeholderTextColor={theme.textSecondary}
          multiline
          maxLength={150}
          textAlignVertical="top"
        />
      </View>

      <Spacer height={Spacing["2xl"]} />

      <Button onPress={handleComplete} disabled={!nickname.trim()}>
        Complete Setup
      </Button>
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
  label: {
    marginBottom: Spacing.sm,
    fontWeight: "600",
  },
  avatarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  avatarContainer: {
    width: "22%",
    aspectRatio: 1,
    borderRadius: BorderRadius.full,
    borderWidth: 3,
    overflow: "hidden",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  checkmark: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  fieldContainer: {
    width: "100%",
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.body.fontSize,
  },
  bioInput: {
    height: 100,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
});
