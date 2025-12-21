import React, { useState, useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Pressable,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useAppStore, Message } from "@/store/appStore";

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

type ChatsStackParamList = {
  Chats: undefined;
  ChatRoom: { chatId: string };
};

type ChatRoomScreenProps = {
  navigation: NativeStackNavigationProp<ChatsStackParamList, "ChatRoom">;
  route: RouteProp<ChatsStackParamList, "ChatRoom">;
};

export default function ChatRoomScreen({ navigation, route }: ChatRoomScreenProps) {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);

  const { chatId } = route.params;
  const currentUser = useAppStore((state) => state.currentUser);
  const chats = useAppStore((state) => state.chats);
  const messages = useAppStore((state) => state.messages);
  const sendMessage = useAppStore((state) => state.sendMessage);
  const markChatAsRead = useAppStore((state) => state.markChatAsRead);

  const [messageText, setMessageText] = useState("");

  const chat = chats.find((c) => c.id === chatId);
  const chatMessages = messages[chatId] || [];

  useEffect(() => {
    markChatAsRead(chatId);
  }, [chatId]);

  useEffect(() => {
    if (chat) {
      navigation.setOptions({
        headerTitle: chat.name,
      });
    }
  }, [chat]);

  const handleSend = () => {
    if (!messageText.trim() || !currentUser) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      chatId,
      senderId: currentUser.id,
      senderNickname: currentUser.nickname,
      senderAvatar: currentUser.avatar,
      content: messageText.trim(),
      type: "text",
      createdAt: new Date().toISOString() as any,
      isRead: false,
    };

    sendMessage(chatId, newMessage);
    setMessageText("");
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const formatTime = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    if (!(d instanceof Date) || isNaN(d.getTime())) return "";
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isCurrentUser = item.senderId === currentUser?.id;

    return (
      <View
        style={[
          styles.messageContainer,
          isCurrentUser ? styles.sentMessage : styles.receivedMessage,
        ]}
      >
        {!isCurrentUser ? (
          <Image
            source={AVATARS[item.senderAvatar - 1]}
            style={styles.messageAvatar}
            resizeMode="cover"
          />
        ) : null}
        <View
          style={[
            styles.messageBubble,
            {
              backgroundColor: isCurrentUser
                ? theme.primary
                : theme.backgroundSecondary,
            },
            isCurrentUser ? styles.sentBubble : styles.receivedBubble,
          ]}
        >
          <ThemedText
            type="body"
            style={{
              color: isCurrentUser ? "#FFFFFF" : theme.text,
            }}
          >
            {item.content}
          </ThemedText>
        </View>
        <ThemedText
          type="small"
          style={[
            styles.messageTime,
            { color: theme.textSecondary },
            isCurrentUser ? { alignSelf: "flex-end" } : { alignSelf: "flex-start" },
          ]}
        >
          {formatTime(item.createdAt)}
        </ThemedText>
      </View>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={100}
      >
        <FlatList
          ref={flatListRef}
          data={chatMessages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          inverted={false}
          onContentSizeChange={() => {
            flatListRef.current?.scrollToEnd({ animated: true });
          }}
        />

        {chat?.isTyping ? (
          <View style={styles.typingContainer}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {chat.name} is typing...
            </ThemedText>
          </View>
        ) : null}

        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.backgroundRoot,
              paddingBottom: insets.bottom + Spacing.sm,
              borderTopColor: theme.border,
            },
          ]}
        >
          <Pressable style={styles.attachButton}>
            <Feather name="plus" size={24} color={theme.textSecondary} />
          </Pressable>
          <TextInput
            style={[
              styles.textInput,
              {
                backgroundColor: theme.backgroundDefault,
                color: theme.text,
              },
            ]}
            value={messageText}
            onChangeText={setMessageText}
            placeholder="Type a message..."
            placeholderTextColor={theme.textSecondary}
            multiline
            maxLength={1000}
          />
          <Pressable
            style={[
              styles.sendButton,
              {
                backgroundColor: messageText.trim()
                  ? theme.primary
                  : theme.backgroundSecondary,
              },
            ]}
            onPress={handleSend}
            disabled={!messageText.trim()}
          >
            <Feather
              name="send"
              size={18}
              color={messageText.trim() ? "#FFFFFF" : theme.textSecondary}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  messageContainer: {
    marginBottom: Spacing.md,
    maxWidth: "75%",
  },
  sentMessage: {
    alignSelf: "flex-end",
    alignItems: "flex-end",
  },
  receivedMessage: {
    alignSelf: "flex-start",
    alignItems: "flex-start",
  },
  messageAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginBottom: Spacing.xs,
  },
  messageBubble: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    maxWidth: "100%",
  },
  sentBubble: {
    borderRadius: BorderRadius.md,
    borderBottomRightRadius: Spacing.xs,
  },
  receivedBubble: {
    borderRadius: BorderRadius.md,
    borderBottomLeftRadius: Spacing.xs,
  },
  messageTime: {
    marginTop: Spacing.xs,
    fontSize: 10,
  },
  typingContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
  },
  attachButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  textInput: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: 16,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.sm,
  },
});
