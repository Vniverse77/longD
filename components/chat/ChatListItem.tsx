/**
 * ChatListItem Component
 * Displays a single chat preview in the chat list
 * Telegram-style design with avatar, name, last message, time, and badges
 */

import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors, Spacing, FontSize } from "@/constants/theme";
import { Chat, MessageStatus } from "@/types";
import { formatTime } from "@/constants/mockData";
import { Avatar } from "@/components/ui/Avatar";
import { IconSymbol } from "@/components/ui/icon-symbol";

interface ChatListItemProps {
  chat: Chat;
  onPress?: () => void;
  onLongPress?: () => void;
}

// Message status icons
const StatusIcon = ({ status }: { status: MessageStatus }) => {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  switch (status) {
    case "pending":
      return (
        <IconSymbol
          name="clock"
          size={14}
          color={colors.messagePending}
          style={styles.statusIcon}
        />
      );
    case "sent":
      return (
        <IconSymbol
          name="checkmark"
          size={14}
          color={colors.messageSent}
          style={styles.statusIcon}
        />
      );
    case "delivered":
      return (
        <View style={styles.doubleCheck}>
          <IconSymbol name="checkmark" size={14} color={colors.messageSent} />
        </View>
      );
    case "read":
      return (
        <View style={styles.doubleCheck}>
          <IconSymbol name="checkmark" size={14} color={colors.messageRead} />
        </View>
      );
    default:
      return null;
  }
};

export function ChatListItem({
  chat,
  onPress,
  onLongPress,
}: ChatListItemProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      // TODO: Navigate to chat screen
      console.log("Chat pressed:", chat.name);
    }
  };

  // Get the other participant for private chats
  const otherUser = chat.participants.find((p) => p.id !== "current-user");
  const isOnline = otherUser?.isOnline ?? false;

  // Check if last message is from current user
  const isOwnMessage = chat.lastMessage?.senderId === "current-user";

  // Format last message preview
  const getLastMessagePreview = () => {
    if (!chat.lastMessage) return "No messages yet";

    const text = chat.lastMessage.text || "";

    switch (chat.lastMessage.type) {
      case "image":
        return "📷 Photo";
      case "video":
        return "🎥 Video";
      case "voice":
        return "🎤 Voice message";
      case "file":
        return `📎 ${chat.lastMessage.fileName || "File"}`;
      case "sticker":
        return "Sticker";
      default:
        return text.length > 35 ? text.substring(0, 35) + "..." : text;
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      onLongPress={onLongPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: pressed
            ? colors.backgroundSecondary
            : colors.background,
        },
      ]}
    >
      {/* Avatar */}
      <Avatar
        uri={chat.avatar}
        name={chat.name}
        size={56}
        showOnline={chat.type === "private"}
        isOnline={isOnline}
      />

      {/* Content */}
      <View style={styles.content}>
        {/* Top row: Name and Time */}
        <View style={styles.topRow}>
          <View style={styles.nameContainer}>
            {chat.isMuted && (
              <IconSymbol
                name="speaker.slash.fill"
                size={14}
                color={colors.textSecondary}
                style={styles.mutedIcon}
              />
            )}
            <Text
              style={[styles.name, { color: colors.text }]}
              numberOfLines={1}
            >
              {chat.name}
            </Text>
          </View>

          <View style={styles.timeContainer}>
            {isOwnMessage && chat.lastMessage && (
              <StatusIcon status={chat.lastMessage.status} />
            )}
            <Text style={[styles.time, { color: colors.textSecondary }]}>
              {chat.lastMessage ? formatTime(chat.lastMessage.timestamp) : ""}
            </Text>
          </View>
        </View>

        {/* Bottom row: Last message and Badge */}
        <View style={styles.bottomRow}>
          <Text
            style={[
              styles.lastMessage,
              {
                color:
                  chat.unreadCount > 0 ? colors.text : colors.textSecondary,
                fontWeight: chat.unreadCount > 0 ? "500" : "400",
              },
            ]}
            numberOfLines={1}
          >
            {getLastMessagePreview()}
          </Text>

          {/* Badges */}
          <View style={styles.badgeContainer}>
            {chat.isPinned && (
              <IconSymbol
                name="pin.fill"
                size={14}
                color={colors.textSecondary}
                style={styles.pinIcon}
              />
            )}

            {chat.unreadCount > 0 && (
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: chat.isMuted
                      ? colors.textSecondary
                      : colors.badge,
                  },
                ]}
              >
                <Text style={[styles.badgeText, { color: colors.badgeText }]}>
                  {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  content: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
  nameContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: Spacing.sm,
  },
  name: {
    fontSize: FontSize.md,
    fontWeight: "600",
    flex: 1,
  },
  mutedIcon: {
    marginRight: Spacing.xs,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  time: {
    fontSize: FontSize.xs,
  },
  statusIcon: {
    marginRight: Spacing.xs,
  },
  doubleCheck: {
    flexDirection: "row",
    marginRight: Spacing.xs,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lastMessage: {
    flex: 1,
    fontSize: FontSize.sm,
    marginRight: Spacing.sm,
  },
  badgeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  pinIcon: {
    marginRight: Spacing.xs,
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xs,
  },
  badgeText: {
    fontSize: FontSize.xs,
    fontWeight: "600",
  },
});

export default ChatListItem;
