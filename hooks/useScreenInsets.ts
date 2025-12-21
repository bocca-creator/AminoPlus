import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import { Spacing } from "@/constants/theme";

export function useScreenInsets() {
  const insets = useSafeAreaInsets();
  
  let headerHeight = 0;
  try {
    headerHeight = useHeaderHeight();
  } catch (e) {
    // Not in a header context
  }

  let tabBarHeight = 0;
  try {
    tabBarHeight = useBottomTabBarHeight();
  } catch (e) {
    // Not in a tab bar context
  }

  const hasHeader = headerHeight > 0;
  const hasTabBar = tabBarHeight > 0;

  return {
    paddingTop: hasHeader ? headerHeight : insets.top + Spacing.xl,
    paddingBottom: hasTabBar ? tabBarHeight + Spacing.xl : insets.bottom + Spacing.xl,
    scrollInsetBottom: hasTabBar ? tabBarHeight : insets.bottom + 16,
  };
}
