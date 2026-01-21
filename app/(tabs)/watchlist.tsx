import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, FlatList, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Image } from "expo-image";
import Animated, { FadeIn, FadeInDown, SlideInRight, SlideOutRight } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { useStore } from "@/store/useStore";
import { Button } from "@/components/ui/Button";
import type { Content, ViewingHistory, WatchlistItem } from "@/types";

const { width } = Dimensions.get("window");

type Tab = "mylist" | "history";

export default function WatchlistScreen() {
  const insets = useSafeAreaInsets();
  const { myList, continueWatching, removeFromMyList } = useStore();
  const [activeTab, setActiveTab] = useState<Tab>("mylist");

  const handleTabChange = (tab: Tab) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveTab(tab);
  };

  const handleRemove = (contentId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    removeFromMyList(contentId);
  };

  const renderWatchlistItem = ({ item, index }: { item: WatchlistItem; index: number }) => {
    if (!item.content) return null;
    
    return (
      <Animated.View
        entering={SlideInRight.delay(index * 50).duration(300)}
        exiting={SlideOutRight.duration(200)}
        className="mb-4"
      >
        <Pressable
          onPress={() => router.push(`/content/${item.content!.id}`)}
          className="flex-row bg-gray-900 rounded-xl overflow-hidden"
        >
          <Image
            source={{ uri: item.content.posterUrl }}
            className="w-28 h-40"
            contentFit="cover"
          />
          <View className="flex-1 p-4 justify-between">
            <View>
              <Text className="text-white font-semibold text-lg" numberOfLines={1}>
                {item.content.title}
              </Text>
              <View className="flex-row items-center mt-1">
                <Ionicons name="star" size={14} color="#f59e0b" />
                <Text className="text-gray-400 text-sm ml-1">{item.content.rating}</Text>
                <Text className="text-gray-600 mx-2">•</Text>
                <Text className="text-gray-400 text-sm">{item.content.releaseYear}</Text>
              </View>
              <Text className="text-gray-500 text-sm mt-2" numberOfLines={2}>
                {item.content.description}
              </Text>
            </View>
            <View className="flex-row items-center justify-between mt-2">
              <Pressable
                onPress={() => router.push(`/player/${item.content!.id}`)}
                className="flex-row items-center bg-coral-500 rounded-lg px-4 py-2"
              >
                <Ionicons name="play" size={16} color="#ffffff" />
                <Text className="text-white font-semibold ml-2">Play</Text>
              </Pressable>
              <Pressable
                onPress={() => handleRemove(item.contentId)}
                className="p-2"
              >
                <Ionicons name="trash-outline" size={20} color="#ef4444" />
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Animated.View>
    );
  };

  const renderHistoryItem = ({ item, index }: { item: ViewingHistory; index: number }) => {
    if (!item.content) return null;
    const progress = (item.watchTimeSeconds / item.totalDurationSeconds) * 100;
    
    return (
      <Animated.View
        entering={SlideInRight.delay(index * 50).duration(300)}
        className="mb-4"
      >
        <Pressable
          onPress={() => router.push(`/content/${item.content!.id}`)}
          className="flex-row bg-gray-900 rounded-xl overflow-hidden"
        >
          <View className="relative">
            <Image
              source={{ uri: item.content.posterUrl }}
              className="w-28 h-40"
              contentFit="cover"
            />
            <View className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
              <View
                className="h-full bg-coral-500"
                style={{ width: `${progress}%` }}
              />
            </View>
          </View>
          <View className="flex-1 p-4 justify-between">
            <View>
              <Text className="text-white font-semibold text-lg" numberOfLines={1}>
                {item.content.title}
              </Text>
              <Text className="text-gray-400 text-sm mt-1">
                {Math.round(progress)}% watched
              </Text>
              <Text className="text-gray-500 text-xs mt-1">
                {Math.floor(item.watchTimeSeconds / 60)}m of {Math.floor(item.totalDurationSeconds / 60)}m
              </Text>
            </View>
            <Pressable
              onPress={() => router.push(`/player/${item.content!.id}`)}
              className="flex-row items-center bg-coral-500 rounded-lg px-4 py-2 self-start"
            >
              <Ionicons name="play" size={16} color="#ffffff" />
              <Text className="text-white font-semibold ml-2">Resume</Text>
            </Pressable>
          </View>
        </Pressable>
      </Animated.View>
    );
  };

  const EmptyState = ({ type }: { type: Tab }) => (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <View className="w-24 h-24 rounded-full bg-gray-900 items-center justify-center mb-6">
        <Ionicons
          name={type === "mylist" ? "bookmark-outline" : "time-outline"}
          size={40}
          color="#6b7280"
        />
      </View>
      <Text className="text-white text-xl font-bold text-center">
        {type === "mylist" ? "Your list is empty" : "No watch history yet"}
      </Text>
      <Text className="text-gray-400 text-center mt-2 mb-6">
        {type === "mylist"
          ? "Start adding movies and shows to your watchlist"
          : "Start watching content to see your history here"}
      </Text>
      <Button
        title="Browse Content"
        icon="search"
        onPress={() => router.push("/(tabs)/search")}
        variant="outline"
      />
    </View>
  );

  return (
    <View className="flex-1 bg-gray-950" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <Animated.View entering={FadeIn.duration(400)} className="px-4 pt-4 pb-2">
        <Text className="text-white text-3xl font-bold">My Library</Text>
      </Animated.View>

      {/* Tabs */}
      <Animated.View entering={FadeIn.delay(100).duration(400)} className="flex-row px-4 mt-4 mb-6">
        <Pressable
          onPress={() => handleTabChange("mylist")}
          className={`flex-1 py-3 rounded-xl mr-2 ${
            activeTab === "mylist" ? "bg-coral-500" : "bg-gray-900"
          }`}
        >
          <View className="flex-row items-center justify-center">
            <Ionicons
              name="bookmark"
              size={18}
              color={activeTab === "mylist" ? "#ffffff" : "#9ca3af"}
            />
            <Text
              className={`ml-2 font-semibold ${
                activeTab === "mylist" ? "text-white" : "text-gray-400"
              }`}
            >
              My List ({myList.length})
            </Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => handleTabChange("history")}
          className={`flex-1 py-3 rounded-xl ${
            activeTab === "history" ? "bg-coral-500" : "bg-gray-900"
          }`}
        >
          <View className="flex-row items-center justify-center">
            <Ionicons
              name="time"
              size={18}
              color={activeTab === "history" ? "#ffffff" : "#9ca3af"}
            />
            <Text
              className={`ml-2 font-semibold ${
                activeTab === "history" ? "text-white" : "text-gray-400"
              }`}
            >
              History ({continueWatching.length})
            </Text>
          </View>
        </Pressable>
      </Animated.View>

      {/* Content */}
      {activeTab === "mylist" ? (
        myList.length > 0 ? (
          <FlatList
            data={myList}
            renderItem={renderWatchlistItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <EmptyState type="mylist" />
        )
      ) : continueWatching.length > 0 ? (
        <FlatList
          data={continueWatching}
          renderItem={renderHistoryItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState type="history" />
      )}
    </View>
  );
}