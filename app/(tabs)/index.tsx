import React, { useEffect, useCallback } from "react";
import { View, ScrollView, RefreshControl, Text, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import Animated, { FadeIn } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { FeaturedContent } from "@/components/shared/FeaturedContent";
import { ContentRow, ContinueWatchingRow } from "@/components/shared/ContentRow";
import { Avatar } from "@/components/ui/Avatar";
import { useStore } from "@/store/useStore";
import { useAuthStore } from "@/store/useAuthStore";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { featuredContent, trendingContent, continueWatching, genres, loadInitialData, selectedProfile } = useStore();
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    loadInitialData();
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const featuredItem = featuredContent[0];

  return (
    <View className="flex-1 bg-gray-950">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#f43f5e"
          />
        }
      >
        {/* Header Overlay */}
        <Animated.View
          entering={FadeIn.duration(400)}
          className="absolute top-0 left-0 right-0 z-10"
          style={{ paddingTop: insets.top }}
        >
          <LinearGradient
            colors={["rgba(3,7,18,0.8)", "transparent"]}
            className="flex-row items-center justify-between px-4 py-3"
          >
            <View className="flex-row items-center">
              <LinearGradient
                colors={["#ec4899", "#f43f5e"]}
                className="w-10 h-10 rounded-xl items-center justify-center mr-3"
              >
                <Text className="text-white text-lg font-black">S</Text>
              </LinearGradient>
              <View>
                <Text className="text-gray-400 text-xs">Welcome back</Text>
                <Text className="text-white font-semibold">
                  {selectedProfile?.name || user?.firstName || "Guest"}
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-4">
              <Pressable onPress={() => router.push("/downloads")}>
                <Ionicons name="download-outline" size={24} color="#ffffff" />
              </Pressable>
              <Pressable>
                <Ionicons name="notifications-outline" size={24} color="#ffffff" />
                <View className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-coral-500" />
              </Pressable>
              <Avatar
                source={selectedProfile?.avatar || user?.avatar}
                name={selectedProfile?.name || user?.firstName}
                size="sm"
                color={selectedProfile?.avatarColor}
              />
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Featured Content */}
        {featuredItem && <FeaturedContent content={featuredItem} />}

        {/* Continue Watching */}
        <ContinueWatchingRow history={continueWatching} index={0} />

        {/* Trending Now */}
        <ContentRow
          title="Trending Now 🔥"
          contents={trendingContent.slice(0, 6)}
          showSeeAll
          index={1}
        />

        {/* Genre Rows */}
        <ContentRow
          title="New Releases"
          contents={trendingContent.slice(2, 8)}
          showSeeAll
          index={2}
        />

        <ContentRow
          title="Award Winners"
          contents={[...trendingContent].reverse().slice(0, 6)}
          showSeeAll
          index={3}
        />

        {/* Genres Quick Access */}
        <Animated.View entering={FadeIn.delay(450).duration(400)} className="px-4 mb-6">
          <Text className="text-white text-xl font-bold mb-3">Browse by Genre</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {genres.map((genre, index) => (
              <Pressable
                key={genre.id}
                className="mr-3 px-5 py-3 rounded-xl bg-gray-900 border border-gray-800"
              >
                <View className="flex-row items-center">
                  <Ionicons
                    name={genre.icon as any}
                    size={18}
                    color="#f43f5e"
                  />
                  <Text className="text-white font-medium ml-2">{genre.name}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </Animated.View>

        <ContentRow
          title="Because You Watched"
          contents={trendingContent.slice(1, 7)}
          showSeeAll
          index={4}
        />
      </ScrollView>
    </View>
  );
}