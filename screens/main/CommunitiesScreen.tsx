import React, { useState } from "react";
import { View, StyleSheet, TextInput, ScrollView, Pressable } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import { ScreenScrollView } from "@/components/ScreenScrollView";
import { CommunityCard } from "@/components/CommunityCard";
import { ThemedText } from "@/components/ThemedText";
import Spacer from "@/components/Spacer";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { useAppStore, Community } from "@/store/appStore";

const CATEGORIES = ["All", "Anime", "Gaming", "Art", "Music", "Cosplay"];

type CommunitiesStackParamList = {
  Communities: undefined;
  CommunityDetail: { communityId: string };
};

type CommunitiesScreenProps = {
  navigation: NativeStackNavigationProp<CommunitiesStackParamList, "Communities">;
};

export default function CommunitiesScreen({ navigation }: CommunitiesScreenProps) {
  const { theme } = useTheme();
  const communities = useAppStore((state) => state.communities);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCommunities = communities.filter((community) => {
    const matchesSearch = community.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || community.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <ScreenScrollView>
      <View
        style={[
          styles.searchContainer,
          { backgroundColor: theme.backgroundDefault },
        ]}
      >
        <Feather name="search" size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search communities..."
          placeholderTextColor={theme.textSecondary}
        />
      </View>

      <Spacer height={Spacing.lg} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        {CATEGORIES.map((category) => (
          <Pressable
            key={category}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.categoryChip,
              {
                backgroundColor:
                  selectedCategory === category
                    ? theme.primary
                    : theme.backgroundDefault,
              },
            ]}
          >
            <ThemedText
              type="small"
              style={{
                color:
                  selectedCategory === category ? "#FFFFFF" : theme.text,
                fontWeight: selectedCategory === category ? "600" : "400",
              }}
            >
              {category}
            </ThemedText>
          </Pressable>
        ))}
      </ScrollView>

      <Spacer height={Spacing.xl} />

      <View style={styles.grid}>
        {filteredCommunities.map((community) => (
          <CommunityCard
            key={community.id}
            community={community}
            onPress={() =>
              navigation.navigate("CommunityDetail", { communityId: community.id })
            }
          />
        ))}
      </View>

      {filteredCommunities.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Feather name="search" size={48} color={theme.textSecondary} />
          <Spacer height={Spacing.lg} />
          <ThemedText
            type="body"
            style={[styles.emptyText, { color: theme.textSecondary }]}
          >
            No communities found
          </ThemedText>
        </View>
      ) : null}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  categoriesContainer: {
    gap: Spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
  },
  emptyText: {
    textAlign: "center",
  },
});
