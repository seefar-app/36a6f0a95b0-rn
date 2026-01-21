import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";
import { ContentCard } from "./ContentCard";
import type { Content, ViewingHistory } from "@/types";

interface ContentRowProps {
  title: string;
  contents: Content[];
  showSeeAll?: boolean;
  onSeeAll?: () => void;
  index?: number;
}

export const ContentRow: React.FC<ContentRowProps> = ({
  title,
  contents,
  showSeeAll = false,
  onSeeAll,
  index = 0,
}) => {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 150).duration(400)}
      className="mb-6"
    >
      <View className="flex-row items-center justify-between px-4 mb-3">
        <Text className="text-white text-xl font-bold">{title}</Text>
        {showSeeAll && (
          <Pressable onPress={onSeeAll} className="flex-row items-center">
            <Text className="text-coral-500 font-medium mr-1">See All</Text>
            <Ionicons name="chevron-forward" size={16} color="#f43f5e" />
          </Pressable>
        )}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {contents.map((content, idx) => (
          <ContentCard key={content.id} content={content} index={idx} />
        ))}
      </ScrollView>
    </Animated.View>
  );
};

interface ContinueWatchingRowProps {
  history: ViewingHistory[];
  index?: number;
}

export const ContinueWatchingRow: React.FC<ContinueWatchingRowProps> = ({
  history,
  index = 0,
}) => {
  if (history.length === 0) return null;

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 150).duration(400)}
      className="mb-6"
    >
      <View className="flex-row items-center justify-between px-4 mb-3">
        <Text className="text-white text-xl font-bold">Continue Watching</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        {history.map((item, idx) => (
          <ContentCard
            key={item.id}
            content={item.content!}
            showProgress
            progress={(item.watchTimeSeconds / item.totalDurationSeconds) * 100}
            index={idx}
          />
        ))}
      </ScrollView>
    </Animated.View>
  );
};