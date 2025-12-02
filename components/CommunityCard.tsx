import React from "react";
import { View, StyleSheet, Pressable, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Community } from "@/store/appStore";

interface CommunityCardProps {
  community: Community;
  onPress?: () => void;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
};

const CATEGORY_COLORS: Record<string, readonly [string, string]> = {
  Anime: ["#FF6B9D", "#C44569"],
  Gaming: ["#4ECDC4", "#2C8C85"],
  Art: ["#A855F7", "#7C3AED"],
  Music: ["#F59E0B", "#D97706"],
  Cosplay: ["#EC4899", "#BE185D"],
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CommunityCard({ community, onPress }: CommunityCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const formatMemberCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const colors: readonly [string, string] = CATEGORY_COLORS[community.category] || ["#8B5CF6", "#3B82F6"];

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, animatedStyle]}
    >
      <LinearGradient
        colors={colors}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.categoryBadge}>
          <ThemedText
            type="small"
            style={styles.categoryText}
            lightColor="#FFFFFF"
            darkColor="#FFFFFF"
          >
            {community.category}
          </ThemedText>
        </View>

        {community.isJoined ? (
          <View style={styles.joinedBadge}>
            <ThemedText
              type="small"
              style={styles.joinedText}
              lightColor="#FFFFFF"
              darkColor="#FFFFFF"
            >
              Joined
            </ThemedText>
          </View>
        ) : null}

        <View style={styles.content}>
          <ThemedText
            type="body"
            style={styles.name}
            lightColor="#FFFFFF"
            darkColor="#FFFFFF"
            numberOfLines={2}
          >
            {community.name}
          </ThemedText>
          <ThemedText
            type="small"
            style={styles.members}
            lightColor="rgba(255,255,255,0.8)"
            darkColor="rgba(255,255,255,0.8)"
          >
            {formatMemberCount(community.memberCount)} members
          </ThemedText>
        </View>
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "48%",
    aspectRatio: 0.9,
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  gradient: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: "flex-end",
  },
  categoryBadge: {
    position: "absolute",
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  categoryText: {
    fontWeight: "600",
    fontSize: 10,
  },
  joinedBadge: {
    position: "absolute",
    top: Spacing.md,
    left: Spacing.md,
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  joinedText: {
    fontWeight: "600",
    fontSize: 10,
  },
  content: {
    marginTop: "auto",
  },
  name: {
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  members: {
    fontWeight: "500",
  },
});
