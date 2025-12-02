import React from "react";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface XPBarProps {
  level: number;
  xp: number;
  xpForNextLevel: number;
  progress: number;
}

export function XPBar({ level, xp, xpForNextLevel, progress }: XPBarProps) {
  const { theme, isDark } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.levelBadge}>
          <LinearGradient
            colors={isDark ? ["#A78BFA", "#8B5CF6"] : ["#8B5CF6", "#7C3AED"]}
            style={styles.levelGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <ThemedText
              type="body"
              style={styles.levelText}
              lightColor="#FFFFFF"
              darkColor="#FFFFFF"
            >
              LVL {level}
            </ThemedText>
          </LinearGradient>
        </View>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {xp % 300} / 300 XP
        </ThemedText>
      </View>

      <View style={[styles.progressBackground, { backgroundColor: theme.backgroundSecondary }]}>
        <LinearGradient
          colors={["#8B5CF6", "#EC4899"]}
          style={[styles.progressBar, { width: `${Math.min(progress * 100, 100)}%` }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />
      </View>

      <View style={styles.footer}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Total XP: {xp}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          Next level: {xpForNextLevel} XP
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  levelBadge: {
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  levelGradient: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  levelText: {
    fontWeight: "700",
    fontSize: 13,
  },
  progressBackground: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.sm,
  },
});
