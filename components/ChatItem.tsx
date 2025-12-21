import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withSequence,
  WithSpringConfig,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Chat } from "@/store/appStore";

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

interface ChatItemProps {
  chat: Chat;
  onPress?: () => void;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ChatItem({ chat, onPress }: ChatItemProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const formatTime = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (!(d instanceof Date) || isNaN(d.getTime())) return "Now";
    
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Now";
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    if (days < 7) return `${days}d`;
    return d.toLocaleDateString();
  };

  const avatarIndex = chat.participantAvatars[1] - 1;

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        { backgroundColor: theme.backgroundDefault },
        animatedStyle,
      ]}
    >
      <View style={styles.avatarContainer}>
        {chat.type === "group" ? (
          <View style={[styles.groupAvatar, { backgroundColor: theme.primary }]}>
            <Feather name="users" size={20} color="#FFFFFF" />
          </View>
        ) : (
          <Image
            source={AVATARS[avatarIndex >= 0 ? avatarIndex : 0]}
            style={styles.avatar}
            resizeMode="cover"
          />
        )}
        {chat.type === "private" ? (
          <View
            style={[
              styles.onlineIndicator,
              { backgroundColor: theme.success, borderColor: theme.backgroundDefault },
            ]}
          />
        ) : null}
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.topRow}>
          <ThemedText type="body" style={styles.name} numberOfLines={1}>
            {chat.name}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {formatTime(chat.lastMessageTime)}
          </ThemedText>
        </View>
        <View style={styles.bottomRow}>
          {chat.isTyping ? (
            <ThemedText
              type="small"
              style={{ color: theme.primary, fontStyle: "italic" }}
            >
              typing...
            </ThemedText>
          ) : (
            <ThemedText
              type="small"
              style={{ color: theme.textSecondary, flex: 1 }}
              numberOfLines={1}
            >
              {chat.lastMessage}
            </ThemedText>
          )}
          {chat.unreadCount > 0 ? (
            <View style={[styles.unreadBadge, { backgroundColor: theme.primary }]}>
              <ThemedText
                type="small"
                style={styles.unreadText}
                lightColor="#FFFFFF"
                darkColor="#FFFFFF"
              >
                {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
              </ThemedText>
            </View>
          ) : null}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  groupAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },
  contentContainer: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  name: {
    fontWeight: "600",
    flex: 1,
    marginRight: Spacing.sm,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xs,
    marginLeft: Spacing.sm,
  },
  unreadText: {
    fontSize: 11,
    fontWeight: "600",
  },
});
