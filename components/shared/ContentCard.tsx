import React from "react";
import { View, Text, Pressable } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import Animated, { FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import type { Content } from "@/types";

interface ContentCardProps {
  content: Content;
  size?: "sm" | "md" | "lg";
  showProgress?: boolean;
  progress?: number;
  index?: number;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  content,
  size = "md",
  showProgress = false,
  progress = 0,
  index = 0,
}) => {
  const sizeClasses = {
    sm: "w-28",
    md: "w-32",
    lg: "w-40",
  };

  const heightClasses = {
    sm: "h-40",
    md: "h-48",
    lg: "h-56",
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/content/${content.id}`);
  };

  return (
    <Animated.View entering={FadeIn.delay(index * 100).duration(400)}>
      <Pressable
        onPress={handlePress}
        className={`${sizeClasses[size]} mr-3`}
      >
        <View className={`${heightClasses[size]} rounded-xl overflow-hidden relative`}>
          <Image
            source={{ uri: content.posterUrl }}
            className="w-full h-full"
            contentFit="cover"
          />
          {content.matchScore && (
            <View className="absolute top-2 left-2 bg-coral-500 rounded-md px-2 py-0.5">
              <Text className="text-white text-xs font-bold">
                {content.matchScore}% Match
              </Text>
            </View>
          )}
          {showProgress && progress > 0 && (
            <View className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
              <View
                className="h-full bg-coral-500"
                style={{ width: `${progress}%` }}
              />
            </View>
          )}
        </View>
        <Text className="text-white text-sm font-medium mt-2" numberOfLines={1}>
          {content.title}
        </Text>
        <Text className="text-gray-500 text-xs">
          {content.type === "movie" ? `${content.durationMinutes} min` : `${content.seasons} Seasons`}
        </Text>
      </Pressable>
    </Animated.View>
  );
};