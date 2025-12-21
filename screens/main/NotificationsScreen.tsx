import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenFlatList } from "@/components/ScreenFlatList";
import { ThemedText } from "@/components/ThemedText";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useAppStore, Notification } from "@/store/appStore";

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

type NotificationsStackParamList = {
  Notifications: undefined;
  UserProfile: { userId: string };
};

type NotificationsScreenProps = {
  navigation: NativeStackNavigationProp<NotificationsStackParamList, "Notifications">;
};

export default function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  const { theme } = useTheme();
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationAsRead = useAppStore((state) => state.markNotificationAsRead);

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "like":
        return "heart";
      case "comment":
        return "message-circle";
      case "follow":
        return "user-plus";
      case "mention":
        return "at-sign";
      case "friend_request":
        return "users";
      default:
        return "bell";
    }
  };

  const getIconColor = (type: Notification["type"]) => {
    switch (type) {
      case "like":
        return theme.error;
      case "comment":
        return theme.secondary;
      case "follow":
        return theme.primary;
      case "mention":
        return theme.accent;
      case "friend_request":
        return theme.success;
      default:
        return theme.textSecondary;
    }
  };

  const formatTime = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (!(d instanceof Date) || isNaN(d.getTime())) return "Recently";
    
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const handlePress = (notification: Notification) => {
    markNotificationAsRead(notification.id);
    navigation.navigate("UserProfile", { userId: notification.fromUserId });
  };

  const renderItem = ({ item }: { item: Notification }) => (
    <Pressable
      style={({ pressed }) => [
        styles.notificationItem,
        {
          backgroundColor: item.isRead
            ? theme.backgroundRoot
            : theme.backgroundDefault,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      onPress={() => handlePress(item)}
    >
      <View style={styles.avatarContainer}>
        <Image
          source={AVATARS[item.fromUserAvatar - 1]}
          style={styles.avatar}
          resizeMode="cover"
        />
        <View
          style={[
            styles.iconBadge,
            { backgroundColor: getIconColor(item.type) },
          ]}
        >
          <Feather name={getIcon(item.type)} size={10} color="#FFFFFF" />
        </View>
      </View>
      <View style={styles.contentContainer}>
        <ThemedText type="body">
          <ThemedText type="body" style={{ fontWeight: "600" }}>
            {item.fromUserNickname}
          </ThemedText>
          {" "}
          {item.message}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {formatTime(item.createdAt)}
        </ThemedText>
      </View>
      {!item.isRead ? (
        <View style={[styles.unreadDot, { backgroundColor: theme.primary }]} />
      ) : null}
    </Pressable>
  );

  return (
    <ScreenFlatList
      data={notifications}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <Spacer height={Spacing.xs} />}
      ListEmptyComponent={() => (
        <View style={styles.emptyContainer}>
          <Feather name="bell-off" size={48} color={theme.textSecondary} />
          <Spacer height={Spacing.lg} />
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            No notifications yet
          </ThemedText>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  notificationItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  avatarContainer: {
    position: "relative",
    marginRight: Spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  iconBadge: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  contentContainer: {
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.sm,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
  },
});
