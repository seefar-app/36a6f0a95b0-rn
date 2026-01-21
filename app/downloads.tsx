import React from "react";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import Animated, { FadeIn, FadeInDown, SlideOutLeft } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useStore } from "@/store/useStore";
import type { Download } from "@/types";

export default function DownloadsScreen() {
  const insets = useSafeAreaInsets();
  const { downloads, removeDownload, trendingContent, addDownload } = useStore();

  const handleDelete = (download: Download) => {
    Alert.alert(
      "Delete Download",
      `Remove "${download.content?.title}" from downloads?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            removeDownload(download.id);
          },
        },
      ]
    );
  };

  const getStatusColor = (status: Download["status"]) => {
    switch (status) {
      case "completed":
        return "success";
      case "downloading":
        return "info";
      case "failed":
        return "error";
      case "expired":
        return "warning";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status: Download["status"]) => {
    switch (status) {
      case "completed":
        return "Ready to watch";
      case "downloading":
        return "Downloading...";
      case "failed":
        return "Failed";
      case "expired":
        return "Expired";
      default:
        return "Pending";
    }
  };

  const totalSize = downloads.reduce((sum, d) => sum + (d.status === "completed" ? d.fileSizeMb : 0), 0);

  return (
    <View className="flex-1 bg-gray-950" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <Animated.View entering={FadeIn.duration(400)} className="flex-row items-center px-4 pt-4 pb-2">
        <Pressable
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-gray-900 items-center justify-center mr-3"
        >
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </Pressable>
        <View className="flex-1">
          <Text className="text-white text-2xl font-bold">Downloads</Text>
          <Text className="text-gray-400 text-sm">
            {downloads.length} items • {(totalSize / 1024).toFixed(1)} GB used
          </Text>
        </View>
        {downloads.length > 0 && (
          <Pressable className="px-3 py-2 rounded-lg bg-gray-900">
            <Text className="text-coral-500 font-medium">Edit</Text>
          </Pressable>
        )}
      </Animated.View>

      {downloads.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100, paddingTop: 16 }}
        >
          {downloads.map((download, index) => {
            if (!download.content) return null;
            
            return (
              <Animated.View
                key={download.id}
                entering={FadeInDown.delay(index * 50).duration(300)}
                exiting={SlideOutLeft.duration(200)}
                className="mb-4"
              >
                <View className="flex-row bg-gray-900 rounded-xl overflow-hidden">
                  <Image
                    source={{ uri: download.content.posterUrl }}
                    className="w-28 h-40"
                    contentFit="cover"
                  />
                  <View className="flex-1 p-4 justify-between">
                    <View>
                      <Text className="text-white font-semibold text-lg" numberOfLines={1}>
                        {download.content.title}
                      </Text>
                      <View className="flex-row items-center mt-1">
                        <Badge
                          label={getStatusLabel(download.status)}
                          variant={getStatusColor(download.status)}
                          size="sm"
                        />
                      </View>
                      <Text className="text-gray-500 text-sm mt-2">
                        {download.quality.toUpperCase()} • {(download.fileSizeMb / 1024).toFixed(1)} GB
                      </Text>
                    </View>

                    {/* Progress bar for downloading */}
                    {download.status === "downloading" && (
                      <View className="mt-2">
                        <View className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <View
                            className="h-full bg-coral-500"
                            style={{ width: `${download.downloadProgress}%` }}
                          />
                        </View>
                        <Text className="text-gray-400 text-xs mt-1">
                          {Math.round(download.downloadProgress)}% complete
                        </Text>
                      </View>
                    )}

                    <View className="flex-row items-center justify-between mt-2">
                      {download.status === "completed" ? (
                        <Pressable
                          onPress={() => router.push(`/player/${download.contentId}`)}
                          className="flex-row items-center bg-coral-500 rounded-lg px-4 py-2"
                        >
                          <Ionicons name="play" size={16} color="#ffffff" />
                          <Text className="text-white font-semibold ml-2">Play</Text>
                        </Pressable>
                      ) : download.status === "failed" ? (
                        <Pressable
                          onPress={() => {
                            removeDownload(download.id);
                            addDownload(download.content!, download.quality);
                          }}
                          className="flex-row items-center bg-gray-800 rounded-lg px-4 py-2"
                        >
                          <Ionicons name="refresh" size={16} color="#ffffff" />
                          <Text className="text-white font-medium ml-2">Retry</Text>
                        </Pressable>
                      ) : (
                        <View />
                      )}
                      <Pressable
                        onPress={() => handleDelete(download)}
                        className="p-2"
                      >
                        <Ionicons name="trash-outline" size={20} color="#ef4444" />
                      </Pressable>
                    </View>
                  </View>
                </View>
              </Animated.View>
            );
          })}

          {/* Storage Info */}
          <Animated.View entering={FadeInDown.delay(downloads.length * 50 + 100).duration(400)}>
            <View className="bg-gray-900 rounded-xl p-4 mt-4">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-gray-400 text-sm">Storage Used</Text>
                <Text className="text-white font-medium">{(totalSize / 1024).toFixed(1)} GB / 10 GB</Text>
              </View>
              <View className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <View
                  className="h-full bg-coral-500"
                  style={{ width: `${Math.min((totalSize / 10240) * 100, 100)}%` }}
                />
              </View>
              <Text className="text-gray-500 text-xs mt-2">
                Downloads expire 30 days after downloading
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center px-8">
          <View className="w-24 h-24 rounded-full bg-gray-900 items-center justify-center mb-6">
            <Ionicons name="download-outline" size={40} color="#6b7280" />
          </View>
          <Text className="text-white text-xl font-bold text-center">No downloads yet</Text>
          <Text className="text-gray-400 text-center mt-2 mb-6">
            Download movies and shows to watch offline
          </Text>
          <Button
            title="Browse Content"
            icon="search"
            onPress={() => router.push("/(tabs)/search")}
            variant="outline"
          />

          {/* Suggestions */}
          <View className="w-full mt-12">
            <Text className="text-white font-semibold mb-4">Recommended for Download</Text>
            {trendingContent.slice(0, 3).map((content, index) => (
              <Animated.View
                key={content.id}
                entering={FadeInDown.delay(index * 100).duration(400)}
              >
                <Pressable
                  onPress={() => router.push(`/content/${content.id}`)}
                  className="flex-row items-center py-3 border-b border-gray-900"
                >
                  <Image
                    source={{ uri: content.posterUrl }}
                    className="w-12 h-18 rounded-lg"
                    contentFit="cover"
                  />
                  <View className="flex-1 ml-3">
                    <Text className="text-white font-medium">{content.title}</Text>
                    <Text className="text-gray-500 text-xs">{content.genres.slice(0, 2).join(" • ")}</Text>
                  </View>
                  <Pressable
                    onPress={() => {
                      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                      addDownload(content, "1080p");
                    }}
                    className="w-10 h-10 rounded-full bg-gray-800 items-center justify-center"
                  >
                    <Ionicons name="download-outline" size={20} color="#f43f5e" />
                  </Pressable>
                </Pressable>
              </Animated.View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}