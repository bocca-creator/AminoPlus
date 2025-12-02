import React, { useState } from "react";
import { View, StyleSheet, TextInput, Pressable, Alert } from "react-native";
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

type CreatePostStackParamList = {
  CreatePost: undefined;
};

type CreatePostScreenProps = {
  navigation: NativeStackNavigationProp<CreatePostStackParamList, "CreatePost">;
};

export default function CreatePostScreen({ navigation }: CreatePostScreenProps) {
  const { theme } = useTheme();
  const currentUser = useAppStore((state) => state.currentUser);
  const addPost = useAppStore((state) => state.addPost);
  const communities = useAppStore((state) => state.communities);

  const [content, setContent] = useState("");
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);

  const userCommunities = communities.filter((c) => c.isJoined);

  const extractHashtags = (text: string): string[] => {
    const matches = text.match(/#\w+/g);
    return matches ? matches.map((tag) => tag.slice(1).toLowerCase()) : [];
  };

  const handlePost = () => {
    if (!content.trim()) {
      Alert.alert("Error", "Please write something to post");
      return;
    }

    if (!currentUser) return;

    const community = selectedCommunity
      ? communities.find((c) => c.id === selectedCommunity)
      : undefined;

    addPost({
      id: Date.now().toString(),
      authorId: currentUser.id,
      authorNickname: currentUser.nickname,
      authorAvatar: currentUser.avatar,
      authorVerified: currentUser.isVerified,
      communityId: community?.id,
      communityName: community?.name,
      content: content.trim(),
      hashtags: extractHashtags(content),
      likes: 0,
      isLiked: false,
      commentCount: 0,
      createdAt: new Date(),
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.goBack();
  };

  return (
    <ScreenKeyboardAwareScrollView>
      <ThemedText type="small" style={styles.label}>
        Post to Community (optional)
      </ThemedText>

      <View style={styles.communitySelector}>
        <Pressable
          style={[
            styles.communityChip,
            {
              backgroundColor: !selectedCommunity
                ? theme.primary
                : theme.backgroundDefault,
            },
          ]}
          onPress={() => setSelectedCommunity(null)}
        >
          <ThemedText
            type="small"
            style={{
              color: !selectedCommunity ? "#FFFFFF" : theme.text,
              fontWeight: !selectedCommunity ? "600" : "400",
            }}
          >
            General
          </ThemedText>
        </Pressable>
        {userCommunities.map((community) => (
          <Pressable
            key={community.id}
            style={[
              styles.communityChip,
              {
                backgroundColor:
                  selectedCommunity === community.id
                    ? theme.primary
                    : theme.backgroundDefault,
              },
            ]}
            onPress={() => setSelectedCommunity(community.id)}
          >
            <ThemedText
              type="small"
              style={{
                color: selectedCommunity === community.id ? "#FFFFFF" : theme.text,
                fontWeight: selectedCommunity === community.id ? "600" : "400",
              }}
            >
              {community.name}
            </ThemedText>
          </Pressable>
        ))}
      </View>

      <Spacer height={Spacing.xl} />

      <View
        style={[
          styles.textAreaContainer,
          { backgroundColor: theme.backgroundDefault },
        ]}
      >
        <TextInput
          style={[styles.textArea, { color: theme.text }]}
          value={content}
          onChangeText={setContent}
          placeholder="What's on your mind? Use #hashtags to reach more people..."
          placeholderTextColor={theme.textSecondary}
          multiline
          maxLength={500}
          textAlignVertical="top"
        />
        <ThemedText
          type="small"
          style={[styles.charCount, { color: theme.textSecondary }]}
        >
          {content.length}/500
        </ThemedText>
      </View>

      <Spacer height={Spacing.xl} />

      <View style={styles.mediaButtons}>
        <Pressable
          style={[styles.mediaButton, { backgroundColor: theme.backgroundDefault }]}
        >
          <Feather name="image" size={20} color={theme.primary} />
          <ThemedText type="small" style={{ color: theme.text }}>
            Photo
          </ThemedText>
        </Pressable>
        <Pressable
          style={[styles.mediaButton, { backgroundColor: theme.backgroundDefault }]}
        >
          <Feather name="film" size={20} color={theme.primary} />
          <ThemedText type="small" style={{ color: theme.text }}>
            GIF
          </ThemedText>
        </Pressable>
      </View>

      <Spacer height={Spacing["2xl"]} />

      <Button onPress={handlePost} disabled={!content.trim()}>
        Post
      </Button>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  label: {
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  communitySelector: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  communityChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  textAreaContainer: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    minHeight: 200,
  },
  textArea: {
    flex: 1,
    fontSize: Typography.body.fontSize,
    minHeight: 160,
  },
  charCount: {
    textAlign: "right",
    marginTop: Spacing.sm,
  },
  mediaButtons: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  mediaButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
});
