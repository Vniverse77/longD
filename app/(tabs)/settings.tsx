/**
 * Settings Screen
 * Telegram-style settings with profile header and options
 */

import React from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Switch,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/theme";
import { currentUser } from "@/constants/mockData";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Avatar } from "@/components/ui/Avatar";
import { IconSymbol } from "@/components/ui/icon-symbol";

// Settings section item type
interface SettingsItem {
  icon: string;
  iconColor?: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  showArrow?: boolean;
}

// Settings section type
interface SettingsSection {
  title?: string;
  items: SettingsItem[];
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = React.useState(
    colorScheme === "dark",
  );

  // Settings sections
  const settingsSections: SettingsSection[] = [
    {
      items: [
        {
          icon: "bell.fill",
          iconColor: "#FF3B30",
          title: "Notifications and Sounds",
          onPress: () => {},
          showArrow: true,
        },
        {
          icon: "lock.fill",
          iconColor: "#5856D6",
          title: "Privacy and Security",
          onPress: () => {},
          showArrow: true,
        },
        {
          icon: "externaldrive.fill",
          iconColor: "#34C759",
          title: "Data and Storage",
          onPress: () => {},
          showArrow: true,
        },
        {
          icon: "paintbrush.fill",
          iconColor: "#007AFF",
          title: "Appearance",
          onPress: () => {},
          showArrow: true,
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          icon: "moon.fill",
          iconColor: "#5856D6",
          title: "Dark Mode",
          rightElement: (
            <Switch
              value={darkModeEnabled}
              onValueChange={setDarkModeEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          ),
        },
        {
          icon: "bell.badge.fill",
          iconColor: "#FF9500",
          title: "Notifications",
          rightElement: (
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          ),
        },
        {
          icon: "globe",
          iconColor: "#AF52DE",
          title: "Language",
          subtitle: "English",
          onPress: () => {},
          showArrow: true,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          icon: "questionmark.circle.fill",
          iconColor: "#007AFF",
          title: "Help & FAQ",
          onPress: () => {},
          showArrow: true,
        },
        {
          icon: "envelope.fill",
          iconColor: "#34C759",
          title: "Contact Us",
          onPress: () => {},
          showArrow: true,
        },
        {
          icon: "star.fill",
          iconColor: "#FF9500",
          title: "Rate the App",
          onPress: () => {},
          showArrow: true,
        },
      ],
    },
    {
      items: [
        {
          icon: "arrow.right.square.fill",
          iconColor: "#FF3B30",
          title: "Log Out",
          onPress: () => {},
        },
      ],
    },
  ];

  // Render settings item
  const renderSettingsItem = (item: SettingsItem, index: number) => (
    <TouchableOpacity
      key={index}
      style={[styles.settingsItem, { backgroundColor: colors.background }]}
      onPress={item.onPress}
      activeOpacity={item.onPress ? 0.7 : 1}
      disabled={!item.onPress && !item.rightElement}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: item.iconColor || colors.primary },
        ]}
      >
        <IconSymbol name={item.icon as any} size={18} color="#FFFFFF" />
      </View>

      <View style={styles.itemContent}>
        <View style={styles.itemTextContainer}>
          <ThemedText style={styles.itemTitle}>{item.title}</ThemedText>
          {item.subtitle && (
            <ThemedText
              style={[styles.itemSubtitle, { color: colors.textSecondary }]}
            >
              {item.subtitle}
            </ThemedText>
          )}
        </View>

        {item.rightElement}

        {item.showArrow && (
          <IconSymbol
            name="chevron.right"
            size={14}
            color={colors.textSecondary}
            style={styles.arrowIcon}
          />
        )}
      </View>
    </TouchableOpacity>
  );

  // Render settings section
  const renderSection = (section: SettingsSection, sectionIndex: number) => (
    <View key={sectionIndex} style={styles.section}>
      {section.title && (
        <ThemedText
          style={[styles.sectionTitle, { color: colors.textSecondary }]}
        >
          {section.title}
        </ThemedText>
      )}
      <View
        style={[
          styles.sectionContent,
          {
            backgroundColor: colors.background,
            borderColor: colors.border,
          },
        ]}
      >
        {section.items.map((item, index) => (
          <React.Fragment key={index}>
            {renderSettingsItem(item, index)}
            {index < section.items.length - 1 && (
              <View
                style={[
                  styles.separator,
                  {
                    backgroundColor: colors.separator,
                    marginLeft: 54,
                  },
                ]}
              />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <StatusBar
        barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
        backgroundColor={colors.background}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top,
            paddingBottom: insets.bottom + 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <ThemedText style={styles.headerTitle}>Settings</ThemedText>
        </View>

        {/* Profile Card */}
        <TouchableOpacity
          style={[
            styles.profileCard,
            {
              backgroundColor: colors.background,
              borderColor: colors.border,
            },
          ]}
          activeOpacity={0.7}
        >
          <Avatar
            uri={currentUser.avatar}
            name={currentUser.name}
            size={64}
            showOnline
            isOnline={currentUser.isOnline}
          />
          <View style={styles.profileInfo}>
            <ThemedText style={styles.profileName}>
              {currentUser.name}
            </ThemedText>
            <ThemedText
              style={[styles.profilePhone, { color: colors.textSecondary }]}
            >
              {currentUser.phone}
            </ThemedText>
            {currentUser.username && (
              <ThemedText
                style={[styles.profileUsername, { color: colors.primary }]}
              >
                @{currentUser.username}
              </ThemedText>
            )}
          </View>
          <IconSymbol
            name="chevron.right"
            size={16}
            color={colors.textSecondary}
          />
        </TouchableOpacity>

        {/* Settings Sections */}
        {settingsSections.map((section, index) =>
          renderSection(section, index),
        )}

        {/* App Version */}
        <ThemedText
          style={[styles.versionText, { color: colors.textSecondary }]}
        >
          ChatFlow v1.0.0
        </ThemedText>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "bold",
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 0.5,
  },
  profileInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  profileName: {
    fontSize: FontSize.lg,
    fontWeight: "600",
    marginBottom: 2,
  },
  profilePhone: {
    fontSize: FontSize.sm,
    marginBottom: 2,
  },
  profileUsername: {
    fontSize: FontSize.sm,
    fontWeight: "500",
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.sm,
    fontWeight: "500",
    textTransform: "uppercase",
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
    paddingLeft: Spacing.sm,
  },
  sectionContent: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 0.5,
    overflow: "hidden",
  },
  settingsItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  iconContainer: {
    width: 30,
    height: 30,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  itemContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: Spacing.md,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: FontSize.md,
  },
  itemSubtitle: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  arrowIcon: {
    marginLeft: Spacing.sm,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  versionText: {
    fontSize: FontSize.sm,
    textAlign: "center",
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
});
