import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CommunitiesScreen from "@/screens/main/CommunitiesScreen";
import CommunityDetailScreen from "@/screens/main/CommunityDetailScreen";
import UserProfileScreen from "@/screens/main/UserProfileScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type CommunitiesStackParamList = {
  Communities: undefined;
  CommunityDetail: { communityId: string };
  UserProfile: { userId: string };
};

const Stack = createNativeStackNavigator<CommunitiesStackParamList>();

export default function CommunitiesStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="Communities"
        component={CommunitiesScreen}
        options={{ headerTitle: "Communities" }}
      />
      <Stack.Screen
        name="CommunityDetail"
        component={CommunityDetailScreen}
        options={{ headerTitle: "" }}
      />
      <Stack.Screen
        name="UserProfile"
        component={UserProfileScreen}
        options={{ headerTitle: "Profile" }}
      />
    </Stack.Navigator>
  );
}
