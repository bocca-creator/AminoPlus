import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { XPBar } from "@/components/XPBar";
import { PostCard } from "@/components/PostCard";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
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
  UserProfile: { userId: string };
};

type UserProfileScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, "UserProfile">;
  route: RouteProp<ProfileStackParamList, "UserProfile">;
};

export default function UserProfileScreen({
  navigation,
  route,
}: UserProfileScreenProps) {
  const { theme, isDark } = useTheme();
  const { userId } = route.params;

  const users = useAppStore((state) => state.users);
  const currentUser = useAppStore((state) => state.currentUser);
  const posts = useAppStore((state) => state.posts);
  const communities = useAppStore((state) => state.communities);
  const likePost = useAppStore((state) => state.likePost);

  const user = users.find((u) => u.id === userId);
  if (!user) return null;

  const userPosts = posts.filter((post) => post.authorId === userId);
  const userCommunities = communities.filter((c) =>
    user.communities.includes(c.id)
  );

  const isFriend = currentUser?.friends.includes(userId);
  const xpForNextLevel = user.level * 300;
  const xpProgress = (user.xp % 300) / 300;

  const handleAddFriend = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleMessage = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <ScreenScrollView>
      <LinearGradient
        colors={isDark ? ["#2a1a4a", "#0f0f0f"] : ["#8B5CF6", "#3B82F6"]}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.avatarSection}>
          <Image
            source={AVATARS[user.avatar - 1]}
            style={styles.avatar}
            resizeMode="cover"
          />
          {user.isVerified ? (
            <View style={[styles.verifiedBadge, { backgroundColor: theme.primary }]}>
              <Feather name="check" size={12} color="#FFFFFF" />
            </View>
          ) : null}
          <View
            style={[
              styles.statusIndicator,
              {
                backgroundColor:
                  user.status === "online"
                    ? theme.success
                    : user.status === "busy"
                    ? theme.warning
                    : theme.textSecondary,
              },
            ]}
          />
        </View>
        <ThemedText
          type="h3"
          style={styles.nickname}
          lightColor="#FFFFFF"
          darkColor="#FFFFFF"
        >
          {user.nickname}
        </ThemedText>
        <ThemedText
          type="body"
          style={styles.bio}
          lightColor="rgba(255,255,255,0.8)"
          darkColor="rgba(255,255,255,0.8)"
        >
          {user.bio}
        </ThemedText>
      </LinearGradient>

      <View style={styles.actionButtons}>
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            {
              backgroundColor: isFriend
                ? theme.backgroundSecondary
                : theme.primary,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
          onPress={handleAddFriend}
        >
          <Feather
            name={isFriend ? "user-check" : "user-plus"}
            size={18}
            color={isFriend ? theme.text : "#FFFFFF"}
          />
          <ThemedText
            type="body"
            style={{
              fontWeight: "600",
              color: isFriend ? theme.text : "#FFFFFF",
            }}
          >
            {isFriend ? "Friends" : "Add Friend"}
          </ThemedText>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            {
              backgroundColor: theme.backgroundSecondary,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
          onPress={handleMessage}
        >
          <Feather name="message-circle" size={18} color={theme.text} />
          <ThemedText type="body" style={{ fontWeight: "600" }}>
            Message
          </ThemedText>
        </Pressable>
      </View>

      <Spacer height={Spacing.lg} />

      <View style={[styles.xpContainer, { backgroundColor: theme.backgroundDefault }]}>
        <XPBar
          level={user.level}
          xp={user.xp}
          xpForNextLevel={xpForNextLevel}
          progress={xpProgress}
        />
      </View>

      <Spacer height={Spacing.lg} />

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <ThemedText type="h3">{userPosts.length}</ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Posts
          </ThemedText>
        </View>
        <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
        <View style={styles.statItem}>
          <ThemedText type="h3">{userCommunities.length}</ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Communities
          </ThemedText>
        </View>
        <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
        <View style={styles.statItem}>
          <ThemedText type="h3">{user.friends.length}</ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Friends
          </ThemedText>
        </View>
      </View>

      <Spacer height={Spacing.xl} />

      <ThemedText type="h4" style={styles.sectionTitle}>
        Posts
      </ThemedText>

      <Spacer height={Spacing.md} />

      {userPosts.length > 0 ? (
        userPosts.map((post) => (
          <View key={post.id} style={{ marginBottom: Spacing.lg }}>
            <PostCard post={post} onLike={() => likePost(post.id)} />
          </View>
        ))
      ) : (
        <View style={[styles.emptyPosts, { backgroundColor: theme.backgroundDefault }]}>
          <Feather name="edit-3" size={32} color={theme.textSecondary} />
          <Spacer height={Spacing.md} />
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            No posts yet
          </ThemedText>
        </View>
      )}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  headerGradient: {
    alignItems: "center",
    paddingVertical: Spacing["3xl"],
    marginHorizontal: -Spacing.xl,
    marginTop: -Spacing.xl,
    paddingTop: Spacing["5xl"],
  },
  avatarSection: {
    position: "relative",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.3)",
  },
  verifiedBadge: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  statusIndicator: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  nickname: {
    marginTop: Spacing.lg,
    textAlign: "center",
  },
  bio: {
    marginTop: Spacing.xs,
    textAlign: "center",
    maxWidth: "80%",
  },
  actionButtons: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: -Spacing["2xl"],
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
  },
  xpContainer: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 40,
  },
  sectionTitle: {
    marginBottom: Spacing.xs,
  },
  emptyPosts: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["3xl"],
    borderRadius: BorderRadius.md,
  },
});
