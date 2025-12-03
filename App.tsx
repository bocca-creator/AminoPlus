import React, { useEffect, useState } from "react";
import { StyleSheet, View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import MainTabNavigator from "@/navigation/MainTabNavigator";
import AuthStackNavigator from "@/navigation/AuthStackNavigator";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useAppStore } from "@/store/appStore";
import { Colors } from "@/constants/theme";

function AppContent() {
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);
  const hasInitialized = useAppStore((state) => state.hasInitialized);
  const initializeWithMockData = useAppStore((state) => state.initializeWithMockData);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const checkHydration = async () => {
      await new Promise((resolve) => {
        const unsubscribe = useAppStore.persist.onFinishHydration(() => {
          unsubscribe();
          resolve(true);
        });

        if (useAppStore.persist.hasHydrated()) {
          unsubscribe();
          resolve(true);
        }
      });
      setIsHydrated(true);
    };
    
    checkHydration();
  }, []);

  useEffect(() => {
    if (isHydrated && !hasInitialized) {
      initializeWithMockData();
    }
  }, [isHydrated, hasInitialized, initializeWithMockData]);

  if (!isHydrated) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.dark.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainTabNavigator /> : <AuthStackNavigator />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <GestureHandlerRootView style={styles.root}>
          <KeyboardProvider>
            <AppContent />
            <StatusBar style="auto" />
          </KeyboardProvider>
        </GestureHandlerRootView>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.dark.backgroundRoot,
  },
});
