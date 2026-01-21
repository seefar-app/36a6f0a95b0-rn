import React from "react";
import { View, ViewProps } from "react-native";

interface ThemedViewProps extends ViewProps {
  variant?: "default" | "card" | "surface";
}

export const ThemedView: React.FC<ThemedViewProps> = ({
  variant = "default",
  className,
  children,
  ...props
}) => {
  const variantClasses = {
    default: "bg-gray-950",
    card: "bg-gray-900",
    surface: "bg-gray-800",
  };

  return (
    <View className={`${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </View>
  );
};