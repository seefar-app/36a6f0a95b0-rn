import React, { useState, useEffect, useCallback, useRef } from "react";
import { View, Text, Pressable, Dimensions, StatusBar, ActivityIndicator } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeIn, FadeOut, useSharedValue, useAnimatedStyle, withTiming, runOnJS } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import * as ScreenOrientation from "expo-screen-orientation";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useStore } from "@/store/useStore";
import type { Content } from "@/types";

const { width, height } = Dimensions.get("window");

export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { trendingContent, continueWatching, updatePlaybackProgress, selectedQuality, setSelectedQuality } = useStore();
  
  const [content, setContent] = useState<Content | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isBuffering, setIsBuffering] = useState(false);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  
  const controlsTimeout = useRef<NodeJS.Timeout>();
  const playbackInterval = useRef<NodeJS.Timeout>();
  const controlsOpacity = useSharedValue(1);

  const controlsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: controlsOpacity.value,
  }));

  useEffect(() => {
    const found = trendingContent.find((c) => c.id === id);
    if (found) {
      setContent(found);
      setDuration(found.durationMinutes * 60);
      
      // Check for existing progress
      const history = continueWatching.find((h) => h.contentId === id);
      if (history) {
        setCurrentTime(history.watchTimeSeconds);
      }
    }

    return () => {
      if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
      if (playbackInterval.current) clearInterval(playbackInterval.current);
    };
  }, [id]);

  // Simulate playback
  useEffect(() => {
    if (isPlaying && !isBuffering) {
      playbackInterval.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1;
          if (newTime >= duration) {
            setIsPlaying(false);
            clearInterval(playbackInterval.current);
            return duration;
          }
          return newTime;
        });
      }, 1000);
    } else {
      if (playbackInterval.current) {
        clearInterval(playbackInterval.current);
      }
    }

    return () => {
      if (playbackInterval.current) {
        clearInterval(playbackInterval.current);
      }
    };
  }, [isPlaying, isBuffering, duration]);

  // Save progress periodically
  useEffect(() => {
    if (content && currentTime > 0) {
      updatePlaybackProgress(content.id, currentTime, duration);
    }
  }, [Math.floor(currentTime / 10)]); // Save every 10 seconds

  const hideControls = useCallback(() => {
    controlsOpacity.value = withTiming(0, { duration: 300 });
    setShowControls(false);
  }, []);

  const showControlsWithTimeout = useCallback(() => {
    controlsOpacity.value = withTiming(1, { duration: 200 });
    setShowControls(true);
    
    if (controlsTimeout.current) {
      clearTimeout(controlsTimeout.current);
    }
    
    if (isPlaying) {
      controlsTimeout.current = setTimeout(hideControls, 4000);
    }
  }, [isPlaying, hideControls]);

  const handleScreenTap = () => {
    if (showControls) {
      hideControls();
    } else {
      showControlsWithTimeout();
    }
  };

  const handlePlayPause = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsPlaying(!isPlaying);
    showControlsWithTimeout();
  };

  const handleSeek = (value: number) => {
    setCurrentTime(value);
    showControlsWithTimeout();
  };

  const handleSkip = (seconds: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentTime((prev) => Math.max(0, Math.min(duration, prev + seconds)));
    showControlsWithTimeout();
  };

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (content) {
      updatePlaybackProgress(content.id, currentTime, duration);
    }
    router.back();
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const qualityOptions: ("auto" | "480p" | "720p" | "1080p" | "4k")[] = ["auto", "480p", "720p", "1080p", "4k"];

  if (!content) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator size="large" color="#f43f5e" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <StatusBar hidden />
      
      {/* Video Placeholder */}
      <Pressable onPress={handleScreenTap} className="flex-1 bg-black items-center justify-center">
        <View className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-50" />
        
        {/* Buffering Indicator */}
        {isBuffering && (
          <View className="absolute inset-0 items-center justify-center">
            <ActivityIndicator size="large" color="#f43f5e" />
          </View>
        )}

        {/* Center Play/Pause */}
        {showControls && (
          <Animated.View
            entering={FadeIn.duration(200)}
            exiting={FadeOut.duration(200)}
            className="flex-row items-center"
          >
            <Pressable
              onPress={() => handleSkip(-10)}
              className="w-14 h-14 rounded-full bg-white/10 items-center justify-center mx-6"
            >
              <Ionicons name="play-back" size={24} color="#ffffff" />
              <Text className="text-white text-xs absolute -bottom-4">10</Text>
            </Pressable>
            
            <Pressable
              onPress={handlePlayPause}
              className="w-20 h-20 rounded-full bg-white/20 items-center justify-center"
            >
              <Ionicons
                name={isPlaying ? "pause" : "play"}
                size={40}
                color="#ffffff"
                style={{ marginLeft: isPlaying ? 0 : 4 }}
              />
            </Pressable>
            
            <Pressable
              onPress={() => handleSkip(10)}
              className="w-14 h-14 rounded-full bg-white/10 items-center justify-center mx-6"
            >
              <Ionicons name="play-forward" size={24} color="#ffffff" />
              <Text className="text-white text-xs absolute -bottom-4">10</Text>
            </Pressable>
          </Animated.View>
        )}
      </Pressable>

      {/* Top Controls */}
      {showControls && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          className="absolute top-0 left-0 right-0 flex-row items-center justify-between p-4"
          style={{ paddingTop: insets.top || 16 }}
        >
          <Pressable
            onPress={handleBack}
            className="w-10 h-10 rounded-full bg-black/50 items-center justify-center"
          >
            <Ionicons name="arrow-back" size={24} color="#ffffff" />
          </Pressable>
          
          <View className="flex-1 mx-4">
            <Text className="text-white text-lg font-semibold text-center" numberOfLines={1}>
              {content.title}
            </Text>
          </View>
          
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setShowQualityMenu(!showQualityMenu);
              }}
              className="px-3 py-2 rounded-lg bg-black/50"
            >
              <Text className="text-white font-medium">
                {selectedQuality === "auto" ? "Auto" : selectedQuality.toUpperCase()}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      )}

      {/* Quality Menu */}
      {showQualityMenu && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          className="absolute top-20 right-4 bg-gray-900 rounded-xl overflow-hidden"
          style={{ marginTop: insets.top }}
        >
          <Text className="text-gray-400 text-xs font-medium px-4 py-2 bg-gray-800">
            VIDEO QUALITY
          </Text>
          {qualityOptions.map((quality) => (
            <Pressable
              key={quality}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedQuality(quality);
                setShowQualityMenu(false);
              }}
              className={`flex-row items-center justify-between px-4 py-3 ${
                selectedQuality === quality ? "bg-coral-500/20" : ""
              }`}
            >
              <Text className={selectedQuality === quality ? "text-coral-500 font-medium" : "text-white"}>
                {quality === "auto" ? "Auto" : quality.toUpperCase()}
              </Text>
              {selectedQuality === quality && (
                <Ionicons name="checkmark" size={18} color="#f43f5e" />
              )}
            </Pressable>
          ))}
        </Animated.View>
      )}

      {/* Bottom Controls */}
      {showControls && (
        <Animated.View
          entering={FadeIn.duration(200)}
          exiting={FadeOut.duration(200)}
          className="absolute bottom-0 left-0 right-0 p-4"
          style={{ paddingBottom: insets.bottom || 16 }}
        >
          {/* Progress Bar */}
          <View className="mb-4">
            <Slider
              style={{ width: "100%", height: 40 }}
              minimumValue={0}
              maximumValue={duration}
              value={currentTime}
              onSlidingComplete={handleSeek}
              minimumTrackTintColor="#f43f5e"
              maximumTrackTintColor="#4b5563"
              thumbTintColor="#f43f5e"
            />
            <View className="flex-row justify-between px-2">
              <Text className="text-white text-sm">{formatTime(currentTime)}</Text>
              <Text className="text-gray-400 text-sm">{formatTime(duration - currentTime)} remaining</Text>
            </View>
          </View>

          {/* Bottom Action Bar */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-4">
              <Pressable onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
                <Ionicons name="volume-high" size={24} color="#ffffff" />
              </Pressable>
              <Pressable onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
                <Ionicons name="chatbox-outline" size={24} color="#ffffff" />
              </Pressable>
            </View>
            
            <View className="flex-row items-center gap-4">
              <Pressable onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
                <Ionicons name="play-skip-forward" size={24} color="#ffffff" />
              </Pressable>
              <Pressable onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
                <Ionicons name="expand" size={24} color="#ffffff" />
              </Pressable>
            </View>
          </View>
        </Animated.View>
      )}
    </View>
  );
}