import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable, Dimensions, ImageBackground, Share } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import Animated, { FadeIn, FadeInDown, FadeInRight, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { ContentRow } from "@/components/shared/ContentRow";
import { useStore } from "@/store/useStore";
import type { Content } from "@/types";

const { width, height } = Dimensions.get("window");

export default function ContentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { trendingContent, myList, addToMyList, removeFromMyList, isInMyList, addDownload } = useStore();
  const [content, setContent] = useState<Content | null>(null);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState(1);

  const isInList = content ? isInMyList(content.id) : false;
  const heartScale = useSharedValue(1);

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  useEffect(() => {
    const found = trendingContent.find((c) => c.id === id);
    if (found) {
      setContent(found);
    }
  }, [id, trendingContent]);

  const handlePlay = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/player/${id}`);
  };

  const handleToggleList = () => {
    if (!content) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    heartScale.value = withSpring(1.3, {}, () => {
      heartScale.value = withSpring(1);
    });

    if (isInList) {
      removeFromMyList(content.id);
    } else {
      addToMyList(content);
    }
  };

  const handleShare = async () => {
    if (!content) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await Share.share({
      message: `Check out "${content.title}" on StreamVibe!`,
    });
  };

  const handleDownload = () => {
    if (!content) return;
    
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addDownload(content, "1080p");
  };

  if (!content) {
    return (
      <View className="flex-1 bg-gray-950 items-center justify-center">
        <Text className="text-gray-400">Loading...</Text>
      </View>
    );
  }

  const similarContent = trendingContent.filter((c) => c.id !== content.id);

  return (
    <View className="flex-1 bg-gray-950">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Hero Section */}
        <ImageBackground
          source={{ uri: content.backdropUrl }}
          style={{ width, height: height * 0.5 }}
        >
          <LinearGradient
            colors={["rgba(3,7,18,0.3)", "rgba(3,7,18,0.8)", "#030712"]}
            locations={[0, 0.6, 1]}
            className="flex-1"
          >
            {/* Back Button */}
            <View className="flex-row items-center justify-between px-4" style={{ paddingTop: insets.top }}>
              <Pressable
                onPress={() => router.back()}
                className="w-10 h-10 rounded-full bg-black/50 items-center justify-center"
              >
                <Ionicons name="arrow-back" size={24} color="#ffffff" />
              </Pressable>
              <View className="flex-row gap-3">
                <Pressable
                  onPress={handleShare}
                  className="w-10 h-10 rounded-full bg-black/50 items-center justify-center"
                >
                  <Ionicons name="share-outline" size={22} color="#ffffff" />
                </Pressable>
              </View>
            </View>

            {/* Play Button Overlay */}
            <View className="flex-1 items-center justify-center">
              <Pressable
                onPress={handlePlay}
                className="w-20 h-20 rounded-full bg-coral-500/90 items-center justify-center"
              >
                <Ionicons name="play" size={36} color="#ffffff" style={{ marginLeft: 4 }} />
              </Pressable>
            </View>

            {/* Title & Info */}
            <View className="px-4 pb-4">
              <View className="flex-row items-center gap-2 mb-2">
                <Badge label={content.contentRating} variant="default" />
                <Badge label={content.type === "movie" ? "MOVIE" : "SERIES"} variant="info" />
                {content.matchScore && (
                  <Badge label={`${content.matchScore}% Match`} variant="success" />
                )}
              </View>
              <Text className="text-white text-3xl font-bold">{content.title}</Text>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* Quick Stats */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} className="flex-row items-center px-4 py-3 border-b border-gray-900">
          <View className="flex-row items-center">
            <Ionicons name="star" size={16} color="#f59e0b" />
            <Text className="text-white font-semibold ml-1">{content.rating}</Text>
          </View>
          <Text className="text-gray-600 mx-3">•</Text>
          <Text className="text-gray-400">{content.releaseYear}</Text>
          <Text className="text-gray-600 mx-3">•</Text>
          <Text className="text-gray-400">
            {content.type === "movie"
              ? `${Math.floor(content.durationMinutes / 60)}h ${content.durationMinutes % 60}m`
              : `${content.seasons} Seasons`}
          </Text>
          <Text className="text-gray-600 mx-3">•</Text>
          <Text className="text-gray-400">{content.availableQualities.includes("4k") ? "4K" : "HD"}</Text>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View entering={FadeInDown.delay(150).duration(400)} className="flex-row gap-3 px-4 py-4">
          <View className="flex-1">
            <Button title="Play" icon="play" onPress={handlePlay} fullWidth />
          </View>
          <Animated.View style={heartAnimatedStyle}>
            <Pressable
              onPress={handleToggleList}
              className={`w-12 h-12 rounded-xl items-center justify-center ${
                isInList ? "bg-coral-500" : "bg-gray-800"
              }`}
            >
              <Ionicons
                name={isInList ? "bookmark" : "bookmark-outline"}
                size={22}
                color="#ffffff"
              />
            </Pressable>
          </Animated.View>
          <Pressable
            onPress={handleDownload}
            className="w-12 h-12 rounded-xl bg-gray-800 items-center justify-center"
          >
            <Ionicons name="download-outline" size={22} color="#ffffff" />
          </Pressable>
        </Animated.View>

        {/* Description */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)} className="px-4 py-2">
          <Text
            className="text-gray-300 text-base leading-6"
            numberOfLines={showFullDescription ? undefined : 3}
          >
            {content.description}
          </Text>
          {content.description.length > 150 && (
            <Pressable onPress={() => setShowFullDescription(!showFullDescription)}>
              <Text className="text-coral-500 font-medium mt-2">
                {showFullDescription ? "Show less" : "Read more"}
              </Text>
            </Pressable>
          )}
        </Animated.View>

        {/* Genres */}
        <Animated.View entering={FadeInDown.delay(250).duration(400)} className="px-4 py-2">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {content.genres.map((genre) => (
              <View key={genre} className="mr-2 px-3 py-1.5 rounded-full bg-gray-800">
                <Text className="text-gray-300 text-sm">{genre}</Text>
              </View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Director & Cast */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)} className="px-4 py-4">
          <Text className="text-gray-500 text-sm mb-1">Director</Text>
          <Text className="text-white font-medium mb-4">{content.director}</Text>
          
          <Text className="text-gray-500 text-sm mb-3">Cast</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {content.cast.map((member, index) => (
              <Animated.View
                key={member.id}
                entering={FadeInRight.delay(350 + index * 50).duration(400)}
                className="mr-4 items-center"
                style={{ width: 80 }}
              >
                <Avatar source={member.photoUrl} name={member.name} size="lg" />
                <Text className="text-white text-xs font-medium mt-2 text-center" numberOfLines={1}>
                  {member.name}
                </Text>
                <Text className="text-gray-500 text-xs text-center" numberOfLines={1}>
                  {member.character}
                </Text>
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Episodes (for series) */}
        {content.type === "series" && (
          <Animated.View entering={FadeInDown.delay(350).duration(400)} className="mt-4">
            <View className="flex-row items-center justify-between px-4 mb-4">
              <Text className="text-white text-xl font-bold">Episodes</Text>
              <Pressable className="flex-row items-center bg-gray-900 rounded-lg px-3 py-2">
                <Text className="text-white font-medium mr-2">Season {selectedSeason}</Text>
                <Ionicons name="chevron-down" size={16} color="#ffffff" />
              </Pressable>
            </View>
            {/* Mock episodes */}
            {[1, 2, 3, 4, 5].map((ep) => (
              <Pressable
                key={ep}
                className="flex-row items-center px-4 py-3 border-b border-gray-900"
              >
                <Image
                  source={{ uri: content.posterUrl }}
                  className="w-28 h-16 rounded-lg"
                  contentFit="cover"
                />
                <View className="flex-1 ml-3">
                  <Text className="text-white font-medium">Episode {ep}</Text>
                  <Text className="text-gray-400 text-sm">45 min</Text>
                </View>
                <View className="w-10 h-10 rounded-full bg-gray-800 items-center justify-center">
                  <Ionicons name="play" size={16} color="#ffffff" />
                </View>
              </Pressable>
            ))}
          </Animated.View>
        )}

        {/* Similar Content */}
        <View className="mt-6">
          <ContentRow title="More Like This" contents={similarContent} showSeeAll />
        </View>
      </ScrollView>
    </View>
  );
}