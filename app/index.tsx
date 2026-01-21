import React, { useEffect, useRef } from "react";
import { View, Text, Dimensions, ImageBackground } from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
} from "react-native-reanimated";
import { useAuthStore } from "@/store/useAuthStore";

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const pulseScale = useSharedValue(1);

  useEffect(() => {
    // Logo animation
    logoOpacity.value = withTiming(1, { duration: 600 });
    logoScale.value = withSequence(
      withTiming(1.1, { duration: 400 }),
      withTiming(1, { duration: 300 })
    );
    
    // Text animation
    textOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
    
    // Pulse animation
    pulseScale.value = withDelay(
      800,
      withSequence(
        withTiming(1.05, { duration: 600 }),
        withTiming(1, { duration: 600 })
      )
    );

    // Navigate after animation
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace("/(tabs)");
      } else {
        router.replace("/(auth)/login");
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [isAuthenticated]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value * pulseScale.value }],
  }));

  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200" }}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={["rgba(3,7,18,0.8)", "rgba(3,7,18,0.95)", "#030712"]}
        locations={[0, 0.5, 1]}
        className="flex-1 items-center justify-center"
      >
        <Animated.View style={logoAnimatedStyle} className="items-center">
          <LinearGradient
            colors={["#ec4899", "#f43f5e", "#fb7185"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="w-28 h-28 rounded-3xl items-center justify-center shadow-lg"
            style={{
              shadowColor: "#f43f5e",
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: 0.5,
              shadowRadius: 20,
            }}
          >
            <Text className="text-white text-5xl font-black">S</Text>
          </LinearGradient>
        </Animated.View>

        <Animated.View style={textAnimatedStyle} className="items-center mt-6">
          <Text className="text-white text-4xl font-black tracking-tight">
            Stream<Text className="text-coral-400">Vibe</Text>
          </Text>
          <Text className="text-gray-400 text-base mt-2 tracking-wider">
            ENTERTAINMENT REDEFINED
          </Text>
        </Animated.View>

        <Animated.View style={textAnimatedStyle} className="absolute bottom-20">
          <View className="flex-row items-center gap-2">
            <View className="w-2 h-2 rounded-full bg-coral-500 animate-pulse" />
            <Text className="text-gray-500 text-sm">Loading your experience...</Text>
          </View>
        </Animated.View>
      </LinearGradient>
    </ImageBackground>
  );
}