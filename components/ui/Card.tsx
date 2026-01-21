import React from "react";
import { View, Pressable, ViewProps } from "react-native";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CardProps extends ViewProps {
  children: React.ReactNode;
  pressable?: boolean;
  onPress?: () => void;
  variant?: "default" | "elevated" | "gradient";
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  children,
  pressable = false,
  onPress,
  variant = "default",
  padding = "md",
  className,
  ...props
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (pressable) {
      scale.value = withSpring(0.98);
    }
  };

  const handlePressOut = () => {
    if (pressable) {
      scale.value = withSpring(1);
    }
  };

  const handlePress = () => {
    if (pressable && onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const paddingClasses = {
    none: "",
    sm: "p-2",
    md: "p-4",
    lg: "p-6",
  };

  const variantClasses = {
    default: "bg-gray-900 border border-gray-800",
    elevated: "bg-gray-900 shadow-lg shadow-black/30",
    gradient: "bg-gradient-to-br from-gray-900 to-gray-800",
  };

  const baseClasses = `rounded-2xl overflow-hidden ${variantClasses[variant]} ${paddingClasses[padding]}`;

  if (pressable) {
    return (
      <AnimatedPressable
        style={animatedStyle}
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className={`${baseClasses} ${className}`}
        {...props}
      >
        {children}
      </AnimatedPressable>
    );
  }

  return (
    <View className={`${baseClasses} ${className}`} {...props}>
      {children}
    </View>
  );
};