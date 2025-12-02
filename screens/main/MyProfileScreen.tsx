import React from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { XPBar } from "@/components/XPBar";
import { PostCard } from "@/components/PostCard";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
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

type MyProfileScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, "MyProfile">;
};

export default function MyProfileScreen({ navigation }: MyProfileScreenProps) {
  const { theme, isDark } = useTheme();
  const currentUser = useAppStore((state) => state.currentUser);
  const posts = useAppStore((state) => state.posts);
  const communities = useAppStore((state) => state.communities);
  const likePost = useAppStore((state) => state.likePost);

  if (!currentUser) return null;

  const userPosts = posts.filter((post) => post.authorId === currentUser.id);
  const userCommunities = communities.filter((c) =>
    currentUser.communities.includes(c.id)
  );

  const xpForNextLevel = currentUser.level * 300;
  const xpProgress = (currentUser.xp % 300) / 300;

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
            source={AVATARS[currentUser.avatar - 1]}
            style={styles.avatar}
            resizeMode="cover"
          />
          {currentUser.isVerified ? (
            <View style={[styles.verifiedBadge, { backgroundColor: theme.primary }]}>
              <Feather name="check" size={12} color="#FFFFFF" />
            </View>
          ) : null}
        </View>
        <ThemedText
          type="h3"
          style={styles.nickname}
          lightColor="#FFFFFF"
          darkColor="#FFFFFF"
        >
          {currentUser.nickname}
        </ThemedText>
        <ThemedText
          type="body"
          style={styles.bio}
          lightColor="rgba(255,255,255,0.8)"
          darkColor="rgba(255,255,255,0.8)"
        >
          {currentUser.bio}
        </ThemedText>
      </LinearGradient>

      <View style={[styles.xpContainer, { backgroundColor: theme.backgroundDefault }]}>
        <XPBar
          level={currentUser.level}
          xp={currentUser.xp}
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
          <ThemedText type="h3">{currentUser.friends.length}</ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Friends
          </ThemedText>
        </View>
      </View>

      <Spacer height={Spacing.xl} />

      <ThemedText type="h4" style={styles.sectionTitle}>
        My Posts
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
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Share your first post with the community!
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
  nickname: {
    marginTop: Spacing.lg,
    textAlign: "center",
  },
  bio: {
    marginTop: Spacing.xs,
    textAlign: "center",
    maxWidth: "80%",
  },
  xpContainer: {
    marginHorizontal: -Spacing.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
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
