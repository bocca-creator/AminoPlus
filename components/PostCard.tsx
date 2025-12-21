import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { Post } from "@/store/appStore";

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

interface PostCardProps {
  post: Post;
  onPress?: () => void;
  onLike?: () => void;
  onUserPress?: () => void;
  onCommunityPress?: () => void;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PostCard({
  post,
  onPress,
  onLike,
  onUserPress,
  onCommunityPress,
}: PostCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const handleLike = () => {
    heartScale.value = withSpring(1.3, springConfig);
    setTimeout(() => {
      heartScale.value = withSpring(1, springConfig);
    }, 150);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onLike?.();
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
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const renderContent = () => {
    const parts: React.ReactNode[] = [];
    const words = post.content.split(" ");
    let currentText = "";

    words.forEach((word, index) => {
      if (word.startsWith("#")) {
        if (currentText) {
          parts.push(
            <ThemedText key={`text-${index}`} type="body">
              {currentText}
            </ThemedText>
          );
          currentText = "";
        }
        parts.push(
          <ThemedText
            key={`hashtag-${index}`}
            type="body"
            style={{ color: theme.primary }}
          >
            {word}{" "}
          </ThemedText>
        );
      } else {
        currentText += word + " ";
      }
    });

    if (currentText) {
      parts.push(
        <ThemedText key="text-final" type="body">
          {currentText}
        </ThemedText>
      );
    }

    return (
      <ThemedText type="body" style={styles.content}>
        {parts}
      </ThemedText>
    );
  };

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
      <View style={styles.header}>
        <Pressable onPress={onUserPress} style={styles.userInfo}>
          <Image
            source={AVATARS[post.authorAvatar - 1]}
            style={styles.avatar}
            resizeMode="cover"
          />
          <View style={styles.userText}>
            <View style={styles.nameRow}>
              <ThemedText type="body" style={styles.nickname}>
                {post.authorNickname}
              </ThemedText>
              {post.authorVerified ? (
                <View style={[styles.verifiedBadge, { backgroundColor: theme.primary }]}>
                  <Feather name="check" size={8} color="#FFFFFF" />
                </View>
              ) : null}
            </View>
            <View style={styles.metaRow}>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {formatTime(post.createdAt)}
              </ThemedText>
              {post.communityName ? (
                <>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    {" in "}
                  </ThemedText>
                  <Pressable onPress={onCommunityPress}>
                    <ThemedText type="small" style={{ color: theme.primary }}>
                      {post.communityName}
                    </ThemedText>
                  </Pressable>
                </>
              ) : null}
            </View>
          </View>
        </Pressable>
      </View>

      {renderContent()}

      <View style={styles.actions}>
        <Pressable onPress={handleLike} style={styles.actionButton}>
          <Animated.View style={heartAnimatedStyle}>
            <Feather
              name={post.isLiked ? "heart" : "heart"}
              size={20}
              color={post.isLiked ? theme.error : theme.textSecondary}
              style={{ opacity: post.isLiked ? 1 : 0.7 }}
            />
          </Animated.View>
          <ThemedText
            type="small"
            style={{
              color: post.isLiked ? theme.error : theme.textSecondary,
              marginLeft: Spacing.xs,
            }}
          >
            {post.likes}
          </ThemedText>
        </Pressable>

        <Pressable style={styles.actionButton}>
          <Feather
            name="message-circle"
            size={20}
            color={theme.textSecondary}
            style={{ opacity: 0.7 }}
          />
          <ThemedText
            type="small"
            style={{ color: theme.textSecondary, marginLeft: Spacing.xs }}
          >
            {post.commentCount}
          </ThemedText>
        </Pressable>

        <Pressable style={styles.actionButton}>
          <Feather
            name="share"
            size={20}
            color={theme.textSecondary}
            style={{ opacity: 0.7 }}
          />
        </Pressable>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    ...Shadows.card,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  userText: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  nickname: {
    fontWeight: "600",
  },
  verifiedBadge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.xs,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  content: {
    marginBottom: Spacing.md,
    lineHeight: 22,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xl,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xs,
  },
});
