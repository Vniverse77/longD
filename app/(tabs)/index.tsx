/**
 * Chats Screen (Home)
 * Telegram-style chat list with glass header, search, and floating button
 */

import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  StatusBar,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors, Spacing } from "@/constants/theme";
import { Chat } from "@/types";
import { getSortedChats } from "@/constants/mockData";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { SearchBar } from "@/components/ui/SearchBar";
import { FloatingButton } from "@/components/ui/FloatingButton";
import { ChatListItem } from "@/components/chat/ChatListItem";

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<Chat>);

export default function ChatsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [chats, setChats] = useState<Chat[]>(getSortedChats());

  const scrollY = useSharedValue(0);

  // Scroll handler for header animation
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  // Animated header style
  const headerAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, 50],
      [0, 1],
      Extrapolation.CLAMP,
    );

    return {
      borderBottomWidth: opacity,
      borderBottomColor: colors.border,
    };
  });

  // Filter chats based on search query
  const filteredChats = searchQuery
    ? chats.filter(
        (chat) =>
          chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          chat.lastMessage?.text
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()),
      )
    : chats;

  // Pull to refresh
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setChats(getSortedChats());
      setRefreshing(false);
    }, 1000);
  }, []);

  // Navigate to new chat
  const handleNewChat = () => {
    // TODO: Create new-chat screen
    console.log("New chat pressed");
  };

  // Render chat item
  const renderChatItem = useCallback(
    ({ item }: { item: Chat }) => <ChatListItem chat={item} />,
    [],
  );

  // Key extractor
  const keyExtractor = useCallback((item: Chat) => item.id, []);

  // Item separator
  const ItemSeparator = () => (
    <View
      style={[
        styles.separator,
        {
          backgroundColor: colors.separator,
          marginLeft: 82, // Avatar (56) + padding (16) + margin (10)
        },
      ]}
    />
  );

  // Empty state
  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <ThemedText style={styles.emptyTitle}>No Chats Yet</ThemedText>
      <ThemedText
        style={[styles.emptySubtitle, { color: colors.textSecondary }]}
      >
        Start a conversation by tapping the button below
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <StatusBar
        barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: colors.background,
          },
          headerAnimatedStyle,
        ]}
      >
        <View style={styles.headerContent}>
          <ThemedText style={styles.headerTitle}>Chats</ThemedText>
        </View>

        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search chats..."
        />
      </Animated.View>

      {/* Chat List */}
      <AnimatedFlatList
        data={filteredChats}
        renderItem={renderChatItem}
        keyExtractor={keyExtractor}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: insets.top + 110, // Header height
            paddingBottom: insets.bottom + 100, // FAB + tab bar
          },
        ]}
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={EmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
            progressViewOffset={insets.top + 110}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Action Button */}
      <FloatingButton
        icon="pencil"
        onPress={handleNewChat}
        style={{
          bottom: insets.bottom + 80, // Above tab bar
        }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xs,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "bold",
  },
  listContent: {
    flexGrow: 1,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xxl,
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: 15,
    textAlign: "center",
  },
});
