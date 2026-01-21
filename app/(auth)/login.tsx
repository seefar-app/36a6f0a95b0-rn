import React, { useState } from "react";
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView, ImageBackground } from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import * as LocalAuthentication from "expo-local-authentication";
import { Ionicons } from "@expo/vector-icons";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/useAuthStore";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login, isLoading, biometricEnabled } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const success = await login(email, password);
    
    if (success) {
      router.replace("/(tabs)");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleBiometric = async () => {
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login to StreamVibe",
      fallbackLabel: "Use password",
    });

    if (result.success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      // Auto-login with biometric
      const success = await login("demo@streamvibe.com", "password");
      if (success) {
        router.replace("/(tabs)");
      }
    }
  };

  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200" }}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={["rgba(3,7,18,0.7)", "rgba(3,7,18,0.95)", "#030712"]}
        locations={[0, 0.4, 0.7]}
        style={{ flex: 1 }}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              paddingTop: insets.top + 20,
              paddingBottom: insets.bottom + 20,
              paddingHorizontal: 24,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <Animated.View entering={FadeIn.duration(600)} className="items-center mb-12">
              <LinearGradient
                colors={["#ec4899", "#f43f5e", "#fb7185"]}
                className="w-20 h-20 rounded-2xl items-center justify-center mb-4"
              >
                <Text className="text-white text-3xl font-black">S</Text>
              </LinearGradient>
              <Text className="text-white text-3xl font-bold">Welcome Back</Text>
              <Text className="text-gray-400 text-base mt-2">
                Sign in to continue watching
              </Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(500)}>
              <Input
                label="Email"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon="mail-outline"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setError("");
                }}
              />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(300).duration(500)} className="mt-4">
              <Input
                label="Password"
                placeholder="Enter your password"
                secureTextEntry
                leftIcon="lock-closed-outline"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setError("");
                }}
                error={error}
              />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(400).duration(500)}>
              <Pressable className="self-end mt-3">
                <Text className="text-coral-500 font-medium">Forgot Password?</Text>
              </Pressable>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(500).duration(500)} className="mt-8">
              <Button
                title="Sign In"
                onPress={handleLogin}
                loading={isLoading}
                fullWidth
              />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(600).duration(500)} className="mt-6">
              <View className="flex-row items-center my-6">
                <View className="flex-1 h-px bg-gray-800" />
                <Text className="text-gray-500 mx-4">or continue with</Text>
                <View className="flex-1 h-px bg-gray-800" />
              </View>

              <View className="flex-row justify-center gap-4">
                <Pressable
                  onPress={handleBiometric}
                  className="w-14 h-14 rounded-xl bg-gray-900 border border-gray-800 items-center justify-center"
                >
                  <Ionicons name="finger-print" size={28} color="#f43f5e" />
                </Pressable>
                <Pressable className="w-14 h-14 rounded-xl bg-gray-900 border border-gray-800 items-center justify-center">
                  <Ionicons name="logo-google" size={24} color="#ffffff" />
                </Pressable>
                <Pressable className="w-14 h-14 rounded-xl bg-gray-900 border border-gray-800 items-center justify-center">
                  <Ionicons name="logo-apple" size={24} color="#ffffff" />
                </Pressable>
              </View>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(700).duration(500)}
              className="flex-row justify-center mt-8"
            >
              <Text className="text-gray-400">Don't have an account? </Text>
              <Pressable onPress={() => router.push("/(auth)/signup")}>
                <Text className="text-coral-500 font-semibold">Sign Up</Text>
              </Pressable>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
}