import React, { useState } from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { PostCard } from "@/components/PostCard";
import { Button } from "@/components/Button";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

type CommunitiesStackParamList = {
  Communities: undefined;
  CommunityDetail: { communityId: string };
  UserProfile: { userId: string };
};

type CommunityDetailScreenProps = {
  navigation: NativeStackNavigationProp<CommunitiesStackParamList, "CommunityDetail">;
  route: RouteProp<CommunitiesStackParamList, "CommunityDetail">;
};

const CATEGORY_COLORS: Record<string, readonly [string, string]> = {
  Anime: ["#FF6B9D", "#C44569"],
  Gaming: ["#4ECDC4", "#2C8C85"],
  Art: ["#A855F7", "#7C3AED"],
  Music: ["#F59E0B", "#D97706"],
  Cosplay: ["#EC4899", "#BE185D"],
};

export default function CommunityDetailScreen({
  navigation,
  route,
}: CommunityDetailScreenProps) {
  const { theme, isDark } = useTheme();
  const { communityId } = route.params;

  const communities = useAppStore((state) => state.communities);
  const posts = useAppStore((state) => state.posts);
  const users = useAppStore((state) => state.users);
  const joinCommunity = useAppStore((state) => state.joinCommunity);
  const leaveCommunity = useAppStore((state) => state.leaveCommunity);
  const likePost = useAppStore((state) => state.likePost);

  const [activeTab, setActiveTab] = useState<"posts" | "members" | "about">("posts");

  const community = communities.find((c) => c.id === communityId);
  if (!community) return null;

  const communityPosts = posts.filter((p) => p.communityId === communityId);
  const baseColors: readonly [string, string] = CATEGORY_COLORS[community.category] || ["#8B5CF6", "#3B82F6"];
  const gradientColors: readonly [string, string] = isDark ? [baseColors[1], "#0f0f0f"] : baseColors;

  const handleJoinLeave = () => {
    if (community.isJoined) {
      leaveCommunity(communityId);
    } else {
      joinCommunity(communityId);
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const formatMemberCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <ScreenScrollView>
      <LinearGradient
        colors={gradientColors}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <ThemedText
            type="h2"
            style={styles.communityName}
            lightColor="#FFFFFF"
            darkColor="#FFFFFF"
          >
            {community.name}
          </ThemedText>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Feather name="users" size={16} color="rgba(255,255,255,0.8)" />
              <ThemedText
                type="body"
                lightColor="rgba(255,255,255,0.9)"
                darkColor="rgba(255,255,255,0.9)"
              >
                {formatMemberCount(community.memberCount)} members
              </ThemedText>
            </View>
            <View
              style={[styles.categoryBadge, { backgroundColor: "rgba(255,255,255,0.2)" }]}
            >
              <ThemedText
                type="small"
                lightColor="#FFFFFF"
                darkColor="#FFFFFF"
                style={{ fontWeight: "600" }}
              >
                {community.category}
              </ThemedText>
            </View>
          </View>
        </View>
      </LinearGradient>

      <Spacer height={Spacing.lg} />

      <Pressable
        style={({ pressed }) => [
          styles.joinButton,
          {
            backgroundColor: community.isJoined
              ? theme.backgroundSecondary
              : theme.primary,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
        onPress={handleJoinLeave}
      >
        <Feather
          name={community.isJoined ? "check" : "plus"}
          size={18}
          color={community.isJoined ? theme.text : "#FFFFFF"}
        />
        <ThemedText
          type="body"
          style={{
            fontWeight: "600",
            color: community.isJoined ? theme.text : "#FFFFFF",
          }}
        >
          {community.isJoined ? "Joined" : "Join Community"}
        </ThemedText>
      </Pressable>

      <Spacer height={Spacing.xl} />

      <View style={styles.tabsContainer}>
        {(["posts", "members", "about"] as const).map((tab) => (
          <Pressable
            key={tab}
            style={[
              styles.tab,
              {
                borderBottomColor:
                  activeTab === tab ? theme.primary : "transparent",
              },
            ]}
            onPress={() => setActiveTab(tab)}
          >
            <ThemedText
              type="body"
              style={{
                color: activeTab === tab ? theme.primary : theme.textSecondary,
                fontWeight: activeTab === tab ? "600" : "400",
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <Spacer height={Spacing.lg} />

      {activeTab === "posts" ? (
        communityPosts.length > 0 ? (
          communityPosts.map((post) => (
            <View key={post.id} style={{ marginBottom: Spacing.lg }}>
              <PostCard
                post={post}
                onLike={() => likePost(post.id)}
                onUserPress={() =>
                  navigation.navigate("UserProfile", { userId: post.authorId })
                }
              />
            </View>
          ))
        ) : (
          <View style={[styles.emptyContainer, { backgroundColor: theme.backgroundDefault }]}>
            <Feather name="file-text" size={32} color={theme.textSecondary} />
            <Spacer height={Spacing.md} />
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              No posts yet
            </ThemedText>
          </View>
        )
      ) : null}

      {activeTab === "members" ? (
        <View>
          {users.slice(0, 4).map((user) => (
            <Pressable
              key={user.id}
              style={[styles.memberItem, { backgroundColor: theme.backgroundDefault }]}
              onPress={() => navigation.navigate("UserProfile", { userId: user.id })}
            >
              <View style={[styles.memberAvatar, { backgroundColor: theme.primary }]}>
                <Feather name="user" size={18} color="#FFFFFF" />
              </View>
              <View style={styles.memberInfo}>
                <ThemedText type="body" style={{ fontWeight: "600" }}>
                  {user.nickname}
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Level {user.level}
                </ThemedText>
              </View>
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor:
                      user.status === "online" ? theme.success : theme.textSecondary,
                  },
                ]}
              />
            </Pressable>
          ))}
        </View>
      ) : null}

      {activeTab === "about" ? (
        <View style={[styles.aboutContainer, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="body">{community.description}</ThemedText>
          <Spacer height={Spacing.xl} />
          <View style={styles.aboutStats}>
            <View style={styles.aboutStatItem}>
              <ThemedText type="h3">{formatMemberCount(community.memberCount)}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Members
              </ThemedText>
            </View>
            <View style={styles.aboutStatItem}>
              <ThemedText type="h3">{communityPosts.length}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Posts
              </ThemedText>
            </View>
          </View>
        </View>
      ) : null}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    marginHorizontal: -Spacing.xl,
    marginTop: -Spacing.xl,
    paddingTop: Spacing["5xl"],
    paddingBottom: Spacing["2xl"],
    paddingHorizontal: Spacing.xl,
  },
  headerContent: {
    alignItems: "center",
  },
  communityName: {
    textAlign: "center",
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.md,
    gap: Spacing.lg,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  joinButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
  },
  tabsContainer: {
    flexDirection: "row",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderBottomWidth: 2,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["3xl"],
    borderRadius: BorderRadius.md,
  },
  memberItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  memberInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  aboutContainer: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
  },
  aboutStats: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  aboutStatItem: {
    alignItems: "center",
  },
});
