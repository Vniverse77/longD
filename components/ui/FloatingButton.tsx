/**
 * FloatingButton Component
 * Telegram-style floating action button (FAB)
 * Used for creating new chats, messages, etc.
 */

import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  StyleProp,
  Animated,
} from "react-native";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors, Shadow } from "@/constants/theme";
import { IconSymbol } from "@/components/ui/icon-symbol";

interface FloatingButtonProps {
  onPress: () => void;
  icon?: any;
  size?: number;
  style?: StyleProp<ViewStyle>;
  color?: string;
  backgroundColor?: string;
  disabled?: boolean;
}

export function FloatingButton({
  onPress,
  icon = "pencil",
  size = 56,
  style,
  color,
  backgroundColor,
  disabled = false,
}: FloatingButtonProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const buttonStyle: ViewStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: backgroundColor || colors.primary,
    ...Shadow.heavy,
  };

  const iconSize = size * 0.43;

  return (
    <Animated.View
      style={[styles.container, { transform: [{ scale: scaleAnim }] }, style]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={0.9}
        style={[styles.button, buttonStyle, disabled && styles.disabled]}
      >
        <IconSymbol name={icon} size={iconSize} color={color || "#FFFFFF"} />
      </TouchableOpacity>
    </Animated.View>
  );
}

// Mini floating button variant
interface MiniFloatingButtonProps extends Omit<FloatingButtonProps, "icon"> {
  icon?: any;
  label?: string;
}

export function MiniFloatingButton({
  onPress,
  icon = "plus",
  size = 44,
  style,
  color,
  backgroundColor,
  disabled = false,
}: MiniFloatingButtonProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[
        styles.miniButton,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: backgroundColor || colors.secondary,
          ...Shadow.medium,
        },
        disabled && styles.disabled,
        style,
      ]}
    >
      <IconSymbol name={icon} size={size * 0.45} color={color || "#FFFFFF"} />
    </TouchableOpacity>
  );
}

// Expandable FAB with multiple actions
interface FABAction {
  icon: any;
  label?: string;
  onPress: () => void;
  color?: string;
}

interface ExpandableFABProps {
  actions: FABAction[];
  mainIcon?: any;
  expandedIcon?: any;
  style?: StyleProp<ViewStyle>;
}

export function ExpandableFAB({
  actions,
  mainIcon = "plus",
  expandedIcon = "xmark",
  style,
}: ExpandableFABProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const [expanded, setExpanded] = React.useState(false);
  const animation = React.useRef(new Animated.Value(0)).current;
  const rotateAnimation = React.useRef(new Animated.Value(0)).current;

  const toggleExpand = () => {
    const toValue = expanded ? 0 : 1;

    Animated.parallel([
      Animated.spring(animation, {
        toValue,
        friction: 5,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnimation, {
        toValue,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    setExpanded(!expanded);
  };

  const rotation = rotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "45deg"],
  });

  return (
    <Animated.View style={[styles.expandableContainer, style]}>
      {/* Action buttons */}
      {actions.map((action, index) => {
        const translateY = animation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -((index + 1) * 60)],
        });

        const scale = animation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
        });

        const opacity = animation.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [0, 0, 1],
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.actionButton,
              {
                transform: [{ translateY }, { scale }],
                opacity,
              },
            ]}
          >
            <MiniFloatingButton
              icon={action.icon}
              onPress={() => {
                action.onPress();
                toggleExpand();
              }}
              backgroundColor={action.color || colors.secondary}
            />
          </Animated.View>
        );
      })}

      {/* Main button */}
      <Animated.View style={{ transform: [{ rotate: rotation }] }}>
        <FloatingButton
          icon={expanded ? expandedIcon : mainIcon}
          onPress={toggleExpand}
        />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 24,
    right: 24,
    zIndex: 100,
  },
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: {
    opacity: 0.5,
  },
  miniButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  expandableContainer: {
    position: "absolute",
    bottom: 24,
    right: 24,
    alignItems: "center",
    zIndex: 100,
  },
  actionButton: {
    position: "absolute",
    bottom: 0,
  },
});

export default FloatingButton;
