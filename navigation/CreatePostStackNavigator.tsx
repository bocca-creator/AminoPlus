import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CreatePostScreen from "@/screens/main/CreatePostScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type CreatePostStackParamList = {
  CreatePost: undefined;
};

const Stack = createNativeStackNavigator<CreatePostStackParamList>();

export default function CreatePostStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{ headerTitle: "Create Post" }}
      />
    </Stack.Navigator>
  );
}
