import React, { useState, useCallback } from "react";
import { View, Text, ScrollView, Pressable, TextInput, FlatList, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Image } from "expo-image";
import Animated, { FadeIn, FadeInDown, FadeInRight } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { useStore } from "@/store/useStore";
import { ContentCard } from "@/components/shared/ContentCard";
import { Skeleton } from "@/components/ui/Skeleton";
import type { Content } from "@/types";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { searchQuery, setSearchQuery, performSearch, searchResults, isSearching, genres, trendingContent } = useStore();
  const [activeGenre, setActiveGenre] = useState<string | null>(null);

  const handleSearch = useCallback((text: string) => {
    setSearchQuery(text);
    if (text.length >= 2) {
      performSearch(text);
    }
  }, []);

  const handleGenrePress = (genreId: string, genreName: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveGenre(genreId);
    performSearch(genreName);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setActiveGenre(null);
  };

  const renderSearchResult = ({ item, index }: { item: Content; index: number }) => (
    <Animated.View
      entering={FadeInRight.delay(index * 50).duration(300)}
      style={{ width: CARD_WIDTH }}
      className="mb-4"
    >
      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push(`/content/${item.id}`);
        }}
        className="rounded-xl overflow-hidden bg-gray-900"
      >
        <Image
          source={{ uri: item.posterUrl }}
          style={{ width: "100%", height: CARD_WIDTH * 1.5 }}
          contentFit="cover"
        />
        <View className="p-3">
          <Text className="text-white font-semibold" numberOfLines={1}>
            {item.title}
          </Text>
          <View className="flex-row items-center mt-1">
            <Ionicons name="star" size={12} color="#f59e0b" />
            <Text className="text-gray-400 text-xs ml-1">{item.rating}</Text>
            <Text className="text-gray-600 mx-2">•</Text>
            <Text className="text-gray-400 text-xs">{item.releaseYear}</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );

  const hasResults = searchQuery.length >= 2 && searchResults.length > 0;
  const showEmpty = searchQuery.length >= 2 && searchResults.length === 0 && !isSearching;

  return (
    <View className="flex-1 bg-gray-950" style={{ paddingTop: insets.top }}>
      {/* Search Header */}
      <Animated.View entering={FadeIn.duration(400)} className="px-4 pt-4 pb-2">
        <View className="flex-row items-center bg-gray-900 rounded-xl px-4 border border-gray-800">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            className="flex-1 py-4 px-3 text-white text-base"
            placeholder="Search movies, shows, genres..."
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={handleSearch}
            autoCapitalize="none"
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={clearSearch}>
              <Ionicons name="close-circle" size={20} color="#6b7280" />
            </Pressable>
          )}
        </View>
      </Animated.View>

      {/* Genre Chips */}
      <Animated.View entering={FadeIn.delay(100).duration(400)}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
        >
          {genres.map((genre) => (
            <Pressable
              key={genre.id}
              onPress={() => handleGenrePress(genre.id, genre.name)}
              className={`mr-2 px-4 py-2 rounded-full ${
                activeGenre === genre.id
                  ? "bg-coral-500"
                  : "bg-gray-900 border border-gray-800"
              }`}
            >
              <View className="flex-row items-center">
                <Ionicons
                  name={genre.icon as any}
                  size={14}
                  color={activeGenre === genre.id ? "#ffffff" : "#f43f5e"}
                />
                <Text
                  className={`ml-2 font-medium ${
                    activeGenre === genre.id ? "text-white" : "text-gray-300"
                  }`}
                >
                  {genre.name}
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Results or Browse */}
      {isSearching ? (
        <View className="flex-1 px-4">
          <View className="flex-row flex-wrap justify-between">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <View key={i} style={{ width: CARD_WIDTH }} className="mb-4">
                <Skeleton height={CARD_WIDTH * 1.5} borderRadius={12} />
                <View className="mt-2">
                  <Skeleton height={16} width="80%" />
                  <View className="mt-1">
                    <Skeleton height={12} width="50%" />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      ) : hasResults ? (
        <FlatList
          data={searchResults}
          renderItem={renderSearchResult}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      ) : showEmpty ? (
        <View className="flex-1 items-center justify-center px-8">
          <Ionicons name="search-outline" size={64} color="#374151" />
          <Text className="text-gray-400 text-lg font-semibold mt-4">No results found</Text>
          <Text className="text-gray-500 text-center mt-2">
            Try searching for a different title or browse by genre
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          {/* Browse Categories */}
          <View className="px-4 mb-6">
            <Text className="text-white text-xl font-bold mb-4">Popular Searches</Text>
            {trendingContent.slice(0, 5).map((content, index) => (
              <Animated.View
                key={content.id}
                entering={FadeInDown.delay(index * 50).duration(300)}
              >
                <Pressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    router.push(`/content/${content.id}`);
                  }}
                  className="flex-row items-center py-3 border-b border-gray-900"
                >
                  <Image
                    source={{ uri: content.posterUrl }}
                    className="w-16 h-24 rounded-lg"
                    contentFit="cover"
                  />
                  <View className="flex-1 ml-4">
                    <Text className="text-white font-semibold">{content.title}</Text>
                    <Text className="text-gray-400 text-sm mt-1">
                      {content.genres.slice(0, 2).join(" • ")}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#6b7280" />
                </Pressable>
              </Animated.View>
            ))}
          </View>

          {/* Trending */}
          <View className="px-4">
            <Text className="text-white text-xl font-bold mb-4">Trending This Week</Text>
            <View className="flex-row flex-wrap justify-between">
              {trendingContent.map((content, index) => (
                <Animated.View
                  key={content.id}
                  entering={FadeIn.delay(index * 50).duration(300)}
                  style={{ width: CARD_WIDTH }}
                  className="mb-4"
                >
                  <Pressable
                    onPress={() => router.push(`/content/${content.id}`)}
                    className="rounded-xl overflow-hidden"
                  >
                    <Image
                      source={{ uri: content.posterUrl }}
                      style={{ width: "100%", height: CARD_WIDTH * 1.5 }}
                      contentFit="cover"
                    />
                    <View className="absolute top-2 left-2 bg-coral-500 rounded-md px-2 py-0.5">
                      <Text className="text-white text-xs font-bold">#{index + 1}</Text>
                    </View>
                  </Pressable>
                </Animated.View>
              ))}
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}