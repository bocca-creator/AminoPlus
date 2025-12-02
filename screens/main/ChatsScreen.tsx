import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenFlatList } from "@/components/ScreenFlatList";
import { ChatItem } from "@/components/ChatItem";
import { ThemedText } from "@/components/ThemedText";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useAppStore, Chat, FriendRequest } from "@/store/appStore";

type ChatsStackParamList = {
  Chats: undefined;
  ChatRoom: { chatId: string };
};

type ChatsScreenProps = {
  navigation: NativeStackNavigationProp<ChatsStackParamList, "Chats">;
};

export default function ChatsScreen({ navigation }: ChatsScreenProps) {
  const { theme } = useTheme();
  const chats = useAppStore((state) => state.chats);
  const friendRequests = useAppStore((state) => state.friendRequests);
  const acceptFriendRequest = useAppStore((state) => state.acceptFriendRequest);
  const rejectFriendRequest = useAppStore((state) => state.rejectFriendRequest);

  const pendingRequests = friendRequests.filter((r) => r.status === "pending");

  const renderHeader = () => (
    <>
      {pendingRequests.length > 0 ? (
        <>
          <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            Friend Requests
          </ThemedText>
          <Spacer height={Spacing.sm} />
          {pendingRequests.map((request) => (
            <FriendRequestItem
              key={request.id}
              request={request}
              onAccept={() => acceptFriendRequest(request.id)}
              onReject={() => rejectFriendRequest(request.id)}
            />
          ))}
          <Spacer height={Spacing.xl} />
          <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            Messages
          </ThemedText>
          <Spacer height={Spacing.sm} />
        </>
      ) : null}
    </>
  );

  const renderItem = ({ item }: { item: Chat }) => (
    <ChatItem
      chat={item}
      onPress={() => navigation.navigate("ChatRoom", { chatId: item.id })}
    />
  );

  return (
    <ScreenFlatList
      data={chats}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <Spacer height={Spacing.xs} />}
    />
  );
}

function FriendRequestItem({
  request,
  onAccept,
  onReject,
}: {
  request: FriendRequest;
  onAccept: () => void;
  onReject: () => void;
}) {
  const { theme } = useTheme();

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

  return (
    <View
      style={[
        styles.requestContainer,
        { backgroundColor: theme.backgroundDefault },
      ]}
    >
      <View style={styles.requestInfo}>
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
            <Feather name="user" size={20} color="#FFFFFF" />
          </View>
        </View>
        <View style={styles.requestText}>
          <ThemedText type="body" style={{ fontWeight: "600" }}>
            {request.fromUserNickname}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            wants to be your friend
          </ThemedText>
        </View>
      </View>
      <View style={styles.requestActions}>
        <Pressable
          style={[styles.actionButton, { backgroundColor: theme.success }]}
          onPress={onAccept}
        >
          <Feather name="check" size={18} color="#FFFFFF" />
        </Pressable>
        <Pressable
          style={[styles.actionButton, { backgroundColor: theme.error }]}
          onPress={onReject}
        >
          <Feather name="x" size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: "600",
  },
  requestContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  requestInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatarContainer: {
    marginRight: Spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  requestText: {
    flex: 1,
  },
  requestActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
});
