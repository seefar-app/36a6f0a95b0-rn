import React from "react";
import { View, Text } from "react-native";
import { Image } from "expo-image";

interface AvatarProps {
  source?: string;
  name?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showStatus?: boolean;
  isOnline?: boolean;
  color?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = "md",
  showStatus = false,
  isOnline = false,
  color,
}) => {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-12 w-12",
    lg: "h-16 w-16",
    xl: "h-24 w-24",
  };

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-lg",
    xl: "text-2xl",
  };

  const statusSizeClasses = {
    sm: "h-2 w-2",
    md: "h-3 w-3",
    lg: "h-4 w-4",
    xl: "h-5 w-5",
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const backgroundColor = color || "#f43f5e";

  return (
    <View className="relative">
      {source ? (
        <Image
          source={{ uri: source }}
          className={`${sizeClasses[size]} rounded-full`}
          contentFit="cover"
        />
      ) : (
        <View
          className={`${sizeClasses[size]} rounded-full items-center justify-center`}
          style={{ backgroundColor }}
        >
          <Text className={`text-white font-bold ${textSizeClasses[size]}`}>
            {name ? getInitials(name) : "?"}
          </Text>
        </View>
      )}
      {showStatus && (
        <View
          className={`absolute bottom-0 right-0 ${statusSizeClasses[size]} rounded-full border-2 border-gray-950 ${
            isOnline ? "bg-green-500" : "bg-gray-500"
          }`}
        />
      )}
    </View>
  );
};