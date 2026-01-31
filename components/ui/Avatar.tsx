/**
 * Avatar Component
 * Displays user profile picture with optional online status indicator
 * Telegram-style design with green dot for online users
 */

import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp } from "react-native";
import { Image } from "expo-image";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

interface AvatarProps {
  uri?: string;
  name?: string;
  size?: number;
  showOnline?: boolean;
  isOnline?: boolean;
  style?: StyleProp<ViewStyle>;
  borderWidth?: number;
  borderColor?: string;
}

// Generate a color based on name for placeholder
const getColorFromName = (name: string): string => {
  const colors = [
    "#FF6B6B", // Red
    "#4ECDC4", // Teal
    "#45B7D1", // Blue
    "#96CEB4", // Green
    "#FFEAA7", // Yellow
    "#DDA0DD", // Plum
    "#98D8C8", // Mint
    "#F7DC6F", // Gold
    "#BB8FCE", // Purple
    "#85C1E9", // Light Blue
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
};

export function Avatar({
  uri,
  name = "",
  size = 50,
  showOnline = false,
  isOnline = false,
  style,
  borderWidth = 0,
  borderColor,
}: AvatarProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const onlineIndicatorSize = Math.max(size * 0.28, 12);
  const onlineBorderSize = Math.max(size * 0.06, 2);

  const containerStyle: ViewStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderWidth,
    borderColor: borderColor || colors.background,
  };

  const imageStyle = {
    width: size - borderWidth * 2,
    height: size - borderWidth * 2,
    borderRadius: (size - borderWidth * 2) / 2,
  };

  const placeholderStyle: ViewStyle = {
    width: size - borderWidth * 2,
    height: size - borderWidth * 2,
    borderRadius: (size - borderWidth * 2) / 2,
    backgroundColor: getColorFromName(name),
  };

  const onlineStyle: ViewStyle = {
    width: onlineIndicatorSize,
    height: onlineIndicatorSize,
    borderRadius: onlineIndicatorSize / 2,
    backgroundColor: colors.online,
    borderWidth: onlineBorderSize,
    borderColor: colors.background,
    position: "absolute",
    bottom: 0,
    right: 0,
  };

  return (
    <View style={[styles.container, containerStyle, style]}>
      {uri ? (
        <Image
          source={{ uri }}
          style={imageStyle}
          contentFit="cover"
          transition={200}
          placeholder={require("@/assets/images/icon.png")}
        />
      ) : (
        <View style={[styles.placeholder, placeholderStyle]}>
          <View style={styles.initialsContainer}>
            <Image
              source={require("@/assets/images/icon.png")}
              style={imageStyle}
              contentFit="cover"
            />
          </View>
        </View>
      )}

      {showOnline && isOnline && <View style={onlineStyle} />}
    </View>
  );
}

// Group avatar for group chats
interface GroupAvatarProps {
  uris: string[];
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export function GroupAvatar({ uris, size = 50, style }: GroupAvatarProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const smallSize = size * 0.6;
  const offset = size * 0.35;

  // Show up to 2 avatars overlapping
  const displayUris = uris.slice(0, 2);

  return (
    <View style={[styles.groupContainer, { width: size, height: size }, style]}>
      {displayUris.map((uri, index) => (
        <View
          key={index}
          style={[
            styles.groupAvatar,
            {
              width: smallSize,
              height: smallSize,
              borderRadius: smallSize / 2,
              borderWidth: 2,
              borderColor: colors.background,
              position: "absolute",
              top: index === 0 ? 0 : offset,
              left: index === 0 ? 0 : offset,
              zIndex: index === 0 ? 1 : 2,
            },
          ]}
        >
          <Image
            source={{ uri }}
            style={{
              width: smallSize - 4,
              height: smallSize - 4,
              borderRadius: (smallSize - 4) / 2,
            }}
            contentFit="cover"
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  initialsContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  groupContainer: {
    position: "relative",
  },
  groupAvatar: {
    overflow: "hidden",
  },
});

export default Avatar;
