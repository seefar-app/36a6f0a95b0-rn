import React from "react";
import { View, Text } from "react-native";

interface BadgeProps {
  label: string;
  variant?: "default" | "success" | "warning" | "error" | "info" | "premium";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = "default",
  size = "sm",
}) => {
  const variantClasses = {
    default: "bg-gray-800 text-gray-300",
    success: "bg-green-900/50 text-green-400",
    warning: "bg-amber-900/50 text-amber-400",
    error: "bg-red-900/50 text-red-400",
    info: "bg-blue-900/50 text-blue-400",
    premium: "bg-coral-900/50 text-coral-400",
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <View
      className={`rounded-full self-start ${variantClasses[variant].split(" ")[0]}`}
    >
      <Text
        className={`font-medium ${sizeClasses[size]} ${
          variantClasses[variant].split(" ")[1]
        }`}
      >
        {label}
      </Text>
    </View>
  );
};