import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenFlatList } from "@/components/ScreenFlatList";
import { PostCard } from "@/components/PostCard";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { useAppStore, Post } from "@/store/appStore";

type FeedStackParamList = {
  Feed: undefined;
  Notifications: undefined;
  PostDetail: { postId: string };
  UserProfile: { userId: string };
  CommunityDetail: { communityId: string };
};

type FeedScreenProps = {
  navigation: NativeStackNavigationProp<FeedStackParamList, "Feed">;
};

export default function FeedScreen({ navigation }: FeedScreenProps) {
  const { theme } = useTheme();
  const posts = useAppStore((state) => state.posts);
  const likePost = useAppStore((state) => state.likePost);

  const renderItem = ({ item, index }: { item: Post; index: number }) => (
    <>
      {index > 0 ? <Spacer height={Spacing.lg} /> : null}
      <PostCard
        post={item}
        onPress={() => navigation.navigate("PostDetail", { postId: item.id })}
        onLike={() => likePost(item.id)}
        onUserPress={() => navigation.navigate("UserProfile", { userId: item.authorId })}
        onCommunityPress={
          item.communityId
            ? () => navigation.navigate("CommunityDetail", { communityId: item.communityId! })
            : undefined
        }
      />
    </>
  );

  return (
    <ScreenFlatList
      data={posts}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({});
