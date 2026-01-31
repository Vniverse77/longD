/**
 * SearchBar Component
 * Telegram-style search input with glass effect
 * Used in chat list and contacts screens
 */

import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from "react-native";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors, Spacing, FontSize, BorderRadius } from "@/constants/theme";
import { IconSymbol } from "@/components/ui/icon-symbol";

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  onCancel?: () => void;
  autoFocus?: boolean;
  showCancel?: boolean;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = "Search",
  onFocus,
  onBlur,
  onCancel,
  autoFocus = false,
  showCancel = true,
}: SearchBarProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);
  const cancelWidth = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    setIsFocused(true);
    if (showCancel) {
      Animated.timing(cancelWidth, {
        toValue: 60,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (showCancel && !value) {
      Animated.timing(cancelWidth, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
    onBlur?.();
  };

  const handleCancel = () => {
    onChangeText("");
    inputRef.current?.blur();
    Animated.timing(cancelWidth, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onCancel?.();
  };

  const handleClear = () => {
    onChangeText("");
    inputRef.current?.focus();
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: colors.backgroundSecondary,
            borderColor: isFocused ? colors.primary : "transparent",
          },
        ]}
      >
        {/* Search Icon */}
        <IconSymbol
          name="magnifyingglass"
          size={18}
          color={colors.textSecondary}
          style={styles.searchIcon}
        />

        {/* Text Input */}
        <TextInput
          ref={inputRef}
          style={[
            styles.input,
            {
              color: colors.text,
            },
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          onFocus={handleFocus}
          onBlur={handleBlur}
          autoFocus={autoFocus}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          clearButtonMode="never"
        />

        {/* Clear Button */}
        {value.length > 0 && (
          <TouchableOpacity
            onPress={handleClear}
            style={styles.clearButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View
              style={[
                styles.clearIcon,
                { backgroundColor: colors.textSecondary },
              ]}
            >
              <IconSymbol name="xmark" size={10} color={colors.background} />
            </View>
          </TouchableOpacity>
        )}
      </View>

      {/* Cancel Button */}
      {showCancel && (
        <Animated.View style={[styles.cancelContainer, { width: cancelWidth }]}>
          <TouchableOpacity onPress={handleCancel} style={styles.cancelButton}>
            <Animated.Text
              style={[
                styles.cancelText,
                { color: colors.primary },
              ]}
              numberOfLines={1}
            >
              Cancel
            </Animated.Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}

// Minimal version for headers
export function SearchBarMinimal({
  onPress,
}: {
  onPress: () => void;
}) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <TouchableOpacity
      style={[
        styles.minimalContainer,
        { backgroundColor: colors.backgroundSecondary },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <IconSymbol
        name="magnifyingglass"
        size={16}
        color={colors.textSecondary}
        style={styles.minimalIcon}
      />
      <View style={styles.minimalTextContainer}>
        <Animated.Text
          style={[styles.minimalText, { color: colors.textSecondary }]}
        >
          Search
        </Animated.Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  inputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
    height: 36,
    borderWidth: 1,
  },
  searchIcon: {
    marginRight: Spacing.xs,
  },
  input: {
    flex: 1,
    fontSize: FontSize.md,
    paddingVertical: Platform.OS === "ios" ? Spacing.xs : 0,
  },
  clearButton: {
    padding: Spacing.xs,
  },
  clearIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelContainer: {
    overflow: "hidden",
  },
  cancelButton: {
    paddingLeft: Spacing.sm,
    justifyContent: "center",
    height: 36,
  },
  cancelText: {
    fontSize: FontSize.md,
  },
  // Minimal styles
  minimalContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    height: 36,
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.sm,
  },
  minimalIcon: {
    marginRight: Spacing.sm,
  },
  minimalTextContainer: {
    flex: 1,
  },
  minimalText: {
    fontSize: FontSize.md,
  },
});

export default SearchBar;
