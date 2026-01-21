import React, { useState } from "react";
import { View, TextInput, Text, Pressable, TextInputProps } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  secureTextEntry,
  className,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = secureTextEntry !== undefined;

  return (
    <View className={className}>
      {label && (
        <Text className="text-gray-400 text-sm font-medium mb-2">{label}</Text>
      )}
      <View
        className={`flex-row items-center bg-gray-900 rounded-xl border-2 px-4 ${
          focused ? "border-coral-500" : error ? "border-red-500" : "border-gray-800"
        }`}
      >
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color={focused ? "#f43f5e" : "#6b7280"}
            style={{ marginRight: 12 }}
          />
        )}
        <TextInput
          className="flex-1 py-4 text-white text-base"
          placeholderTextColor="#6b7280"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          secureTextEntry={isPassword && !showPassword}
          {...props}
        />
        {isPassword && (
          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color="#6b7280"
            />
          </Pressable>
        )}
        {rightIcon && !isPassword && (
          <Pressable onPress={onRightIconPress}>
            <Ionicons name={rightIcon} size={20} color="#6b7280" />
          </Pressable>
        )}
      </View>
      {error && (
        <Animated.Text
          entering={FadeIn}
          exiting={FadeOut}
          className="text-red-500 text-sm mt-1"
        >
          {error}
        </Animated.Text>
      )}
    </View>
  );
};