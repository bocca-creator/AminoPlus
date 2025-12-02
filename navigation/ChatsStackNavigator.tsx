import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ChatsScreen from "@/screens/main/ChatsScreen";
import ChatRoomScreen from "@/screens/main/ChatRoomScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type ChatsStackParamList = {
  Chats: undefined;
  ChatRoom: { chatId: string };
};

const Stack = createNativeStackNavigator<ChatsStackParamList>();

export default function ChatsStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="Chats"
        component={ChatsScreen}
        options={{ headerTitle: "Chats" }}
      />
      <Stack.Screen
        name="ChatRoom"
        component={ChatRoomScreen}
        options={{ headerTitle: "Chat" }}
      />
    </Stack.Navigator>
  );
}
