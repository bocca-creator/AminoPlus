import React from "react";
import { View, StyleSheet, Pressable, Alert, Switch } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

type ProfileStackParamList = {
  MyProfile: undefined;
  EditProfile: undefined;
  Settings: undefined;
};

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, "Settings">;
};

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const { theme, isDark } = useTheme();
  const logout = useAppStore((state) => state.logout);
  const currentUser = useAppStore((state) => state.currentUser);

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log Out",
          style: "destructive",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            logout();
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This action cannot be undone. All your data will be permanently deleted.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Alert.alert(
              "Confirm Delete",
              "Are you absolutely sure? This is permanent.",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Delete Forever",
                  style: "destructive",
                  onPress: () => {
                    Haptics.notificationAsync(
                      Haptics.NotificationFeedbackType.Warning
                    );
                    logout();
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  const SettingItem = ({
    icon,
    title,
    subtitle,
    onPress,
    rightComponent,
    destructive,
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
    destructive?: boolean;
  }) => (
    <Pressable
      style={({ pressed }) => [
        styles.settingItem,
        {
          backgroundColor: theme.backgroundDefault,
          opacity: pressed && onPress ? 0.8 : 1,
        },
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: destructive
              ? theme.error + "20"
              : theme.primary + "20",
          },
        ]}
      >
        <Feather
          name={icon as any}
          size={20}
          color={destructive ? theme.error : theme.primary}
        />
      </View>
      <View style={styles.settingContent}>
        <ThemedText
          type="body"
          style={{
            fontWeight: "500",
            color: destructive ? theme.error : theme.text,
          }}
        >
          {title}
        </ThemedText>
        {subtitle ? (
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
      {rightComponent ? (
        rightComponent
      ) : onPress ? (
        <Feather name="chevron-right" size={20} color={theme.textSecondary} />
      ) : null}
    </Pressable>
  );

  return (
    <ScreenScrollView>
      <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
        Account
      </ThemedText>
      <Spacer height={Spacing.sm} />
      <View style={styles.section}>
        <SettingItem
          icon="user"
          title="Edit Profile"
          subtitle="Change your avatar, nickname, and bio"
          onPress={() => navigation.navigate("EditProfile")}
        />
        <SettingItem
          icon="mail"
          title="Email"
          subtitle={currentUser?.email || "Not set"}
        />
        <SettingItem
          icon="lock"
          title="Change Password"
          onPress={() => {}}
        />
      </View>

      <Spacer height={Spacing.xl} />

      <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
        Preferences
      </ThemedText>
      <Spacer height={Spacing.sm} />
      <View style={styles.section}>
        <SettingItem
          icon="bell"
          title="Push Notifications"
          rightComponent={
            <Switch
              value={true}
              onValueChange={() => {}}
              trackColor={{ false: theme.backgroundTertiary, true: theme.primary }}
            />
          }
        />
        <SettingItem
          icon="moon"
          title="Dark Mode"
          subtitle="Currently using system theme"
          rightComponent={
            <Switch
              value={isDark}
              onValueChange={() => {}}
              trackColor={{ false: theme.backgroundTertiary, true: theme.primary }}
            />
          }
        />
      </View>

      <Spacer height={Spacing.xl} />

      <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
        Privacy
      </ThemedText>
      <Spacer height={Spacing.sm} />
      <View style={styles.section}>
        <SettingItem
          icon="eye-off"
          title="Who can see my profile"
          subtitle="Everyone"
          onPress={() => {}}
        />
        <SettingItem
          icon="users"
          title="Blocked Users"
          onPress={() => {}}
        />
      </View>

      <Spacer height={Spacing.xl} />

      <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
        Support
      </ThemedText>
      <Spacer height={Spacing.sm} />
      <View style={styles.section}>
        <SettingItem
          icon="help-circle"
          title="Help Center"
          onPress={() => {}}
        />
        <SettingItem
          icon="file-text"
          title="Terms of Service"
          onPress={() => {}}
        />
        <SettingItem
          icon="shield"
          title="Privacy Policy"
          onPress={() => {}}
        />
      </View>

      <Spacer height={Spacing.xl} />

      <View style={styles.section}>
        <SettingItem
          icon="log-out"
          title="Log Out"
          onPress={handleLogout}
          destructive
        />
      </View>

      <Spacer height={Spacing.md} />

      <View style={styles.section}>
        <SettingItem
          icon="trash-2"
          title="Delete Account"
          subtitle="Permanently delete your account and data"
          onPress={handleDeleteAccount}
          destructive
        />
      </View>

      <Spacer height={Spacing["3xl"]} />

      <ThemedText
        type="small"
        style={[styles.version, { color: theme.textSecondary }]}
      >
        AminoPlus v1.0.0
      </ThemedText>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: "600",
  },
  section: {
    gap: Spacing.sm,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  version: {
    textAlign: "center",
  },
});
