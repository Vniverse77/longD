/**
 * Telegram-style Theme Configuration
 * Glass effects, modern colors, and smooth design
 */

import { Platform } from "react-native";

// Telegram-style colors
const telegramBlue = "#0088CC";
const telegramLightBlue = "#5AB7D5";
const telegramGreen = "#34C759";
const telegramSentBubble = "#EFFDDE";

export const Colors = {
  light: {
    // Base colors
    text: "#000000",
    textSecondary: "#8E8E93",
    background: "#FFFFFF",
    backgroundSecondary: "#F2F2F7",

    // Brand colors
    tint: telegramBlue,
    primary: telegramBlue,
    secondary: telegramLightBlue,
    accent: telegramGreen,

    // Chat colors
    sentBubble: telegramSentBubble,
    receivedBubble: "#FFFFFF",
    sentText: "#000000",
    receivedText: "#000000",

    // UI elements
    icon: "#8E8E93",
    tabIconDefault: "#8E8E93",
    tabIconSelected: telegramBlue,
    border: "#E5E5EA",
    separator: "#C6C6C8",

    // Status
    online: telegramGreen,
    offline: "#8E8E93",
    typing: telegramBlue,

    // Badges
    badge: telegramBlue,
    badgeText: "#FFFFFF",

    // Glass effect
    glass: "rgba(255, 255, 255, 0.7)",
    glassBorder: "rgba(255, 255, 255, 0.3)",

    // Message status
    messagePending: "#8E8E93",
    messageSent: "#8E8E93",
    messageRead: telegramBlue,
  },
  dark: {
    // Base colors
    text: "#FFFFFF",
    textSecondary: "#8E8E93",
    background: "#17212B",
    backgroundSecondary: "#0E1621",

    // Brand colors
    tint: telegramLightBlue,
    primary: telegramBlue,
    secondary: telegramLightBlue,
    accent: telegramGreen,

    // Chat colors
    sentBubble: "#2B5278",
    receivedBubble: "#182533",
    sentText: "#FFFFFF",
    receivedText: "#FFFFFF",

    // UI elements
    icon: "#8E8E93",
    tabIconDefault: "#8E8E93",
    tabIconSelected: telegramLightBlue,
    border: "#2C3E50",
    separator: "#1C2733",

    // Status
    online: telegramGreen,
    offline: "#8E8E93",
    typing: telegramLightBlue,

    // Badges
    badge: telegramBlue,
    badgeText: "#FFFFFF",

    // Glass effect
    glass: "rgba(23, 33, 43, 0.8)",
    glassBorder: "rgba(255, 255, 255, 0.1)",

    // Message status
    messagePending: "#8E8E93",
    messageSent: "#8E8E93",
    messageRead: telegramLightBlue,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "System",
    sansBold: "System",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  android: {
    sans: "Roboto",
    sansBold: "Roboto-Medium",
    rounded: "Roboto",
    mono: "monospace",
  },
  default: {
    sans: "System",
    sansBold: "System",
    rounded: "System",
    mono: "monospace",
  },
});

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
  bubble: 18,
  bubbleTail: 4,
};

export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  title: 28,
};

export const Shadow = {
  light: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  heavy: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
};

// Glass effect styles
export const GlassEffect = {
  light: {
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    borderColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 1,
  },
  dark: {
    backgroundColor: "rgba(23, 33, 43, 0.8)",
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 1,
  },
};
