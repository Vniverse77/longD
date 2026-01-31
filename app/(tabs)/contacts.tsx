/**
 * Contacts Screen
 * Telegram-style contacts list with search and alphabetical sections
 */

import React, { useState, useCallback, useMemo } from "react";
import {
  View,
  StyleSheet,
  SectionList,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors, Spacing, FontSize } from "@/constants/theme";
import { Contact } from "@/types";
import { mockContacts, formatLastSeen } from "@/constants/mockData";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { SearchBar } from "@/components/ui/SearchBar";
import { Avatar } from "@/components/ui/Avatar";
import { IconSymbol } from "@/components/ui/icon-symbol";

// Group contacts by first letter
const groupContactsByLetter = (contacts: Contact[]) => {
  const grouped: { [key: string]: Contact[] } = {};

  contacts.forEach((contact) => {
    const firstLetter = contact.user.name.charAt(0).toUpperCase();
    if (!grouped[firstLetter]) {
      grouped[firstLetter] = [];
    }
    grouped[firstLetter].push(contact);
  });

  // Sort contacts within each group
  Object.keys(grouped).forEach((key) => {
    grouped[key].sort((a, b) => a.user.name.localeCompare(b.user.name));
  });

  // Convert to section list format
  return Object.keys(grouped)
    .sort()
    .map((letter) => ({
      title: letter,
      data: grouped[letter],
    }));
};

export default function ContactsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [searchQuery, setSearchQuery] = useState("");

  // Filter and group contacts
  const sections = useMemo(() => {
    const filtered = searchQuery
      ? mockContacts.filter(
          (contact) =>
            contact.user.name
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            contact.user.username
              ?.toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            contact.user.phone?.includes(searchQuery),
        )
      : mockContacts;

    return groupContactsByLetter(filtered);
  }, [searchQuery]);

  // Handle contact press
  const handleContactPress = (contact: Contact) => {
    // TODO: Navigate to chat with this contact
    console.log("Contact pressed:", contact.user.name);
  };

  // Render contact item
  const renderContactItem = useCallback(
    ({ item }: { item: Contact }) => (
      <TouchableOpacity
        style={[styles.contactItem, { backgroundColor: colors.background }]}
        onPress={() => handleContactPress(item)}
        activeOpacity={0.7}
      >
        <Avatar
          uri={item.user.avatar}
          name={item.user.name}
          size={50}
          showOnline
          isOnline={item.user.isOnline}
        />

        <View style={styles.contactInfo}>
          <ThemedText style={styles.contactName}>{item.user.name}</ThemedText>
          <ThemedText
            style={[styles.contactStatus, { color: colors.textSecondary }]}
          >
            {item.user.isOnline
              ? "online"
              : item.user.lastSeen
                ? `last seen ${formatLastSeen(item.user.lastSeen)}`
                : "last seen recently"}
          </ThemedText>
        </View>
      </TouchableOpacity>
    ),
    [colors, handleContactPress],
  );

  // Render section header
  const renderSectionHeader = useCallback(
    ({ section }: { section: { title: string } }) => (
      <View
        style={[
          styles.sectionHeader,
          { backgroundColor: colors.backgroundSecondary },
        ]}
      >
        <ThemedText style={[styles.sectionTitle, { color: colors.primary }]}>
          {section.title}
        </ThemedText>
      </View>
    ),
    [colors],
  );

  // Key extractor
  const keyExtractor = useCallback((item: Contact) => item.id, []);

  // Empty state
  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <IconSymbol
        name="person.crop.circle.badge.questionmark"
        size={64}
        color={colors.textSecondary}
      />
      <ThemedText style={[styles.emptyTitle, { marginTop: Spacing.lg }]}>
        No Contacts Found
      </ThemedText>
      <ThemedText
        style={[styles.emptySubtitle, { color: colors.textSecondary }]}
      >
        {searchQuery
          ? "Try a different search term"
          : "Your contacts will appear here"}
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
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <View style={styles.headerContent}>
          <ThemedText style={styles.headerTitle}>Contacts</ThemedText>
          <TouchableOpacity style={styles.addButton}>
            <IconSymbol
              name="person.badge.plus"
              size={24}
              color={colors.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search contacts..."
        />
      </View>

      {/* Contacts List */}
      <SectionList
        sections={sections}
        renderItem={renderContactItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingBottom: insets.bottom + 100,
          },
        ]}
        stickySectionHeadersEnabled
        ListEmptyComponent={EmptyState}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => (
          <View
            style={[
              styles.separator,
              {
                backgroundColor: colors.separator,
                marginLeft: 78,
              },
            ]}
          />
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    borderBottomWidth: 0.5,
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
  addButton: {
    padding: Spacing.xs,
  },
  listContent: {
    flexGrow: 1,
  },
  sectionHeader: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
  },
  sectionTitle: {
    fontSize: FontSize.sm,
    fontWeight: "600",
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  contactInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  contactName: {
    fontSize: FontSize.md,
    fontWeight: "500",
    marginBottom: 2,
  },
  contactStatus: {
    fontSize: FontSize.sm,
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
