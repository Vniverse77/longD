/**
 * GlassContainer Component
 * Creates a glassmorphism effect with semi-transparent background
 * Used for headers, modals, and overlays in Telegram-style UI
 */

import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp } from "react-native";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

interface GlassContainerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  borderRadius?: number;
  noBorder?: boolean;
}

export function GlassContainer({
  children,
  style,
  borderRadius = 0,
  noBorder = false,
}: GlassContainerProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.glass,
          borderRadius,
          borderColor: noBorder ? "transparent" : colors.glassBorder,
          borderWidth: noBorder ? 0 : 1,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

// Simplified version for performance-critical areas
export function GlassView({
  children,
  style,
  borderRadius = 0,
  noBorder = false,
}: Omit<GlassContainerProps, "intensity">) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <View
      style={[
        styles.glassView,
        {
          backgroundColor: colors.glass,
          borderRadius,
          borderColor: noBorder ? "transparent" : colors.glassBorder,
          borderWidth: noBorder ? 0 : 1,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  glassView: {
    // Simple glass view
  },
});

export default GlassContainer;
