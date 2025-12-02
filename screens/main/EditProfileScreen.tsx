import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, Image, Alert } from "react-native";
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

type ProfileStackParamList = {
  MyProfile: undefined;
  EditProfile: undefined;
  Settings: undefined;
};

type EditProfileScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, "EditProfile">;
};

export default function EditProfileScreen({ navigation }: EditProfileScreenProps) {
  const { theme } = useTheme();
  const currentUser = useAppStore((state) => state.currentUser);
  const updateCurrentUser = useAppStore((state) => state.updateCurrentUser);

  const [selectedAvatar, setSelectedAvatar] = useState(
    currentUser ? currentUser.avatar - 1 : 0
  );
  const [nickname, setNickname] = useState(currentUser?.nickname || "");
  const [bio, setBio] = useState(currentUser?.bio || "");

  const handleSelectAvatar = (index: number) => {
    setSelectedAvatar(index);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleSave = () => {
    if (!nickname.trim()) {
      Alert.alert("Error", "Nickname is required");
      return;
    }

    updateCurrentUser({
      avatar: selectedAvatar + 1,
      nickname: nickname.trim(),
      bio: bio.trim(),
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.goBack();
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
      <ThemedText type="small" style={styles.label}>
        Avatar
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
          Bio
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
        <ThemedText
          type="small"
          style={[styles.charCount, { color: theme.textSecondary }]}
        >
          {bio.length}/150
        </ThemedText>
      </View>

      <Spacer height={Spacing["2xl"]} />

      <Button onPress={handleSave}>Save Changes</Button>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  label: {
    fontWeight: "600",
    marginBottom: Spacing.sm,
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
  charCount: {
    textAlign: "right",
    marginTop: Spacing.xs,
  },
});
