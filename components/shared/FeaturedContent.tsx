import React from "react";
import { View, Text, Pressable, Dimensions, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import Animated, { FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { Content } from "@/types";

const { width } = Dimensions.get("window");

interface FeaturedContentProps {
  content: Content;
}

export const FeaturedContent: React.FC<FeaturedContentProps> = ({ content }) => {
  const handlePlay = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/player/${content.id}`);
  };

  const handleInfo = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/content/${content.id}`);
  };

  return (
    <Animated.View entering={FadeIn.duration(600)} className="mb-6">
      <ImageBackground
        source={{ uri: content.backdropUrl }}
        className="w-full"
        style={{ height: width * 1.2 }}
      >
        <LinearGradient
          colors={["transparent", "rgba(3,7,18,0.6)", "rgba(3,7,18,1)"]}
          locations={[0, 0.6, 1]}
          className="flex-1 justify-end px-6 pb-8"
        >
          <View className="flex-row items-center gap-2 mb-3">
            <Badge label="TOP 10" variant="premium" />
            <Badge label={content.contentRating} variant="default" />
          </View>
          
          <Text className="text-white text-4xl font-bold mb-2">
            {content.title}
          </Text>
          
          <Text className="text-gray-300 text-base mb-4" numberOfLines={2}>
            {content.description}
          </Text>
          
          <View className="flex-row items-center gap-3 mb-4">
            <View className="flex-row items-center">
              <Ionicons name="star" size={16} color="#f59e0b" />
              <Text className="text-white ml-1 font-semibold">{content.rating}</Text>
            </View>
            <Text className="text-gray-400">•</Text>
            <Text className="text-gray-400">{content.releaseYear}</Text>
            <Text className="text-gray-400">•</Text>
            <Text className="text-gray-400">{content.genres.slice(0, 2).join(", ")}</Text>
          </View>
          
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Button
                title="Play"
                icon="play"
                onPress={handlePlay}
                variant="primary"
                fullWidth
              />
            </View>
            <View className="flex-1">
              <Button
                title="More Info"
                icon="information-circle-outline"
                onPress={handleInfo}
                variant="secondary"
                fullWidth
              />
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </Animated.View>
  );
};