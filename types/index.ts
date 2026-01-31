/**
 * TypeScript Types for Telegram-style Messaging App
 */

// User types
export interface User {
  id: string;
  name: string;
  avatar?: string;
  phone?: string;
  username?: string;
  bio?: string;
  lastSeen?: Date;
  isOnline: boolean;
}

// Message status
export type MessageStatus = "pending" | "sent" | "delivered" | "read";

// Message types
export type MessageType = "text" | "image" | "video" | "voice" | "file" | "sticker";

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text?: string;
  type: MessageType;
  timestamp: Date;
  status: MessageStatus;
  replyTo?: string;
  mediaUrl?: string;
  mediaThumbnail?: string;
  duration?: number; // For voice/video messages
  fileName?: string; // For file messages
  fileSize?: number;
}

// Chat types
export type ChatType = "private" | "group" | "channel";

export interface Chat {
  id: string;
  type: ChatType;
  name: string;
  avatar?: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  isPinned: boolean;
  isMuted: boolean;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// For group chats
export interface GroupChat extends Chat {
  type: "group";
  description?: string;
  admins: string[]; // User IDs
  createdBy: string;
}

// For channels
export interface Channel extends Chat {
  type: "channel";
  description?: string;
  subscriberCount: number;
  isPublic: boolean;
}

// Contact
export interface Contact {
  id: string;
  user: User;
  nickname?: string;
  isBlocked: boolean;
  isFavorite: boolean;
}

// Typing indicator
export interface TypingStatus {
  chatId: string;
  userId: string;
  isTyping: boolean;
}

// Read receipt
export interface ReadReceipt {
  messageId: string;
  readBy: string; // User ID
  readAt: Date;
}

// Notification settings
export interface NotificationSettings {
  chatId: string;
  isMuted: boolean;
  muteUntil?: Date;
  showPreview: boolean;
  sound: boolean;
  vibrate: boolean;
}

// App settings
export interface AppSettings {
  theme: "light" | "dark" | "system";
  fontSize: "small" | "medium" | "large";
  language: string;
  autoDownloadMedia: boolean;
  saveToGallery: boolean;
  notifications: {
    enabled: boolean;
    sound: boolean;
    vibrate: boolean;
    showPreview: boolean;
  };
  privacy: {
    lastSeen: "everyone" | "contacts" | "nobody";
    profilePhoto: "everyone" | "contacts" | "nobody";
    onlineStatus: "everyone" | "contacts" | "nobody";
  };
}

// Navigation params
export type RootStackParamList = {
  "(tabs)": undefined;
  "chat/[id]": { id: string };
  "profile/[id]": { id: string };
  "new-chat": undefined;
  modal: undefined;
};

// Chat screen params
export interface ChatScreenParams {
  chatId: string;
  chatName: string;
  chatAvatar?: string;
}

// Search result
export interface SearchResult {
  type: "chat" | "message" | "contact";
  item: Chat | Message | Contact;
  highlight?: string;
}

// Attachment
export interface Attachment {
  type: "image" | "video" | "file" | "contact" | "location";
  uri: string;
  name?: string;
  size?: number;
  mimeType?: string;
}

// Swipe action
export interface SwipeAction {
  type: "pin" | "archive" | "mute" | "delete" | "read";
  icon: string;
  color: string;
  label: string;
}
