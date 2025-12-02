import React from "react";
import { Pressable } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import FeedScreen from "@/screens/main/FeedScreen";
import NotificationsScreen from "@/screens/main/NotificationsScreen";
import UserProfileScreen from "@/screens/main/UserProfileScreen";
import CommunityDetailScreen from "@/screens/main/CommunityDetailScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";
import { Spacing } from "@/constants/theme";
import { useAppStore } from "@/store/appStore";

export type FeedStackParamList = {
  Feed: undefined;
  Notifications: undefined;
  PostDetail: { postId: string };
  UserProfile: { userId: string };
  CommunityDetail: { communityId: string };
};

const Stack = createNativeStackNavigator<FeedStackParamList>();

export default function FeedStackNavigator() {
  const { theme, isDark } = useTheme();
  const notifications = useAppStore((state) => state.notifications);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="Feed"
        component={FeedScreen}
        options={({ navigation }) => ({
          headerTitle: () => <HeaderTitle title="AminoPlus" />,
          headerRight: () => (
            <Pressable
              onPress={() => navigation.navigate("Notifications")}
              style={{ marginRight: Spacing.sm }}
            >
              <Feather name="bell" size={22} color={theme.text} />
              {unreadCount > 0 ? (
                <Feather
                  name="circle"
                  size={8}
                  color={theme.error}
                  style={{ position: "absolute", top: -2, right: -2 }}
                />
              ) : null}
            </Pressable>
          ),
        })}
      />
      <Stack.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ headerTitle: "Notifications" }}
      />
      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
        options={{ headerTitle: "Profile" }}
      />
      <Stack.Screen
        name="CommunityDetail"
        component={CommunityDetailScreen}
        options={{ headerTitle: "" }}
      />
    </Stack.Navigator>
  );
}
