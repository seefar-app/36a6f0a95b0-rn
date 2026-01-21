import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeInDown } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProfileSelector } from "@/components/shared/ProfileSelector";
import { useStore } from "@/store/useStore";
import { useAuthStore } from "@/store/useAuthStore";
import { subscriptionColors } from "@/constants/Colors";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { profiles, selectedProfile, setSelectedProfile, downloads } = useStore();
  const { user, subscription, logout, biometricEnabled, setBiometricEnabled } = useAuthStore();
  const [showProfiles, setShowProfiles] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            logout();
            router.replace("/(auth)/login");
          },
        },
      ]
    );
  };

  const menuItems = [
    {
      icon: "person-outline" as const,
      label: "Manage Profiles",
      onPress: () => setShowProfiles(!showProfiles),
      chevron: true,
    },
    {
      icon: "download-outline" as const,
      label: "Downloads",
      subtitle: `${downloads.length} items`,
      onPress: () => router.push("/downloads"),
      chevron: true,
    },
    {
      icon: "card-outline" as const,
      label: "Subscription",
      subtitle: subscription?.tier.charAt(0).toUpperCase() + subscription?.tier.slice(1),
      subtitleColor: subscriptionColors[subscription?.tier || "free"],
      onPress: () => {},
      chevron: true,
    },
    {
      icon: "notifications-outline" as const,
      label: "Notifications",
      onPress: () => {},
      toggle: true,
      toggleValue: true,
    },
    {
      icon: "finger-print-outline" as const,
      label: "Biometric Login",
      onPress: () => {},
      toggle: true,
      toggleValue: biometricEnabled,
      onToggle: setBiometricEnabled,
    },
    {
      icon: "videocam-outline" as const,
      label: "Playback Settings",
      subtitle: "Auto quality",
      onPress: () => {},
      chevron: true,
    },
    {
      icon: "shield-checkmark-outline" as const,
      label: "Parental Controls",
      onPress: () => {},
      chevron: true,
    },
    {
      icon: "help-circle-outline" as const,
      label: "Help Center",
      onPress: () => {},
      chevron: true,
    },
    {
      icon: "document-text-outline" as const,
      label: "Terms & Privacy",
      onPress: () => {},
      chevron: true,
    },
  ];

  return (
    <View className="flex-1 bg-gray-950" style={{ paddingTop: insets.top }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <Animated.View entering={FadeIn.duration(400)} className="px-4 pt-4 pb-2">
          <Text className="text-white text-3xl font-bold">Profile</Text>
        </Animated.View>

        {/* User Card */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} className="px-4 mt-4">
          <LinearGradient
            colors={["#1f2937", "#111827"]}
            className="rounded-2xl p-5"
          >
            <View className="flex-row items-center">
              <Avatar
                source={selectedProfile?.avatar || user?.avatar}
                name={selectedProfile?.name || user?.firstName}
                size="xl"
                color={selectedProfile?.avatarColor}
              />
              <View className="flex-1 ml-4">
                <Text className="text-white text-xl font-bold">
                  {selectedProfile?.name || `${user?.firstName} ${user?.lastName}`}
                </Text>
                <Text className="text-gray-400 text-sm">{user?.email}</Text>
                <View className="flex-row items-center mt-2">
                  <Badge
                    label={subscription?.tier.toUpperCase() || "FREE"}
                    variant="premium"
                    size="sm"
                  />
                  {subscription?.status === "active" && (
                    <View className="flex-row items-center ml-2">
                      <View className="w-2 h-2 rounded-full bg-green-500" />
                      <Text className="text-green-400 text-xs ml-1">Active</Text>
                    </View>
                  )}
                </View>
              </View>
              <Pressable onPress={() => setShowProfiles(!showProfiles)}>
                <Ionicons
                  name={showProfiles ? "chevron-up" : "chevron-down"}
                  size={24}
                  color="#9ca3af"
                />
              </Pressable>
            </View>

            {/* Profile Selector */}
            {showProfiles && (
              <Animated.View entering={FadeIn.duration(200)} className="mt-4 pt-4 border-t border-gray-800">
                <ProfileSelector
                  profiles={profiles}
                  selectedProfile={selectedProfile}
                  onSelectProfile={(profile) => {
                    setSelectedProfile(profile);
                    setShowProfiles(false);
                  }}
                />
              </Animated.View>
            )}
          </LinearGradient>
        </Animated.View>

        {/* Subscription Banner */}
        {subscription?.tier !== "premium_plus" && (
          <Animated.View entering={FadeInDown.delay(150).duration(400)} className="px-4 mt-4">
            <Pressable>
              <LinearGradient
                colors={["#ec4899", "#f43f5e", "#fb7185"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                className="rounded-2xl p-5"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-white font-bold text-lg">Upgrade to Premium+</Text>
                    <Text className="text-white/80 text-sm mt-1">
                      4K streaming, unlimited downloads, and more!
                    </Text>
                  </View>
                  <View className="bg-white/20 rounded-full p-3">
                    <Ionicons name="arrow-forward" size={20} color="#ffffff" />
                  </View>
                </View>
              </LinearGradient>
            </Pressable>
          </Animated.View>
        )}

        {/* Menu Items */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)} className="px-4 mt-6">
          <Card variant="elevated" padding="none">
            {menuItems.map((item, index) => (
              <Pressable
                key={item.label}
                onPress={item.onPress}
                className={`flex-row items-center p-4 ${
                  index < menuItems.length - 1 ? "border-b border-gray-800" : ""
                }`}
              >
                <View className="w-10 h-10 rounded-full bg-gray-800 items-center justify-center">
                  <Ionicons name={item.icon} size={20} color="#f43f5e" />
                </View>
                <View className="flex-1 ml-4">
                  <Text className="text-white font-medium">{item.label}</Text>
                  {item.subtitle && (
                    <Text
                      className="text-sm mt-0.5"
                      style={{ color: item.subtitleColor || "#9ca3af" }}
                    >
                      {item.subtitle}
                    </Text>
                  )}
                </View>
                {item.toggle ? (
                  <Switch
                    value={item.toggleValue}
                    onValueChange={(value) => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      item.onToggle?.(value);
                    }}
                    trackColor={{ false: "#374151", true: "#f43f5e" }}
                    thumbColor="#ffffff"
                  />
                ) : item.chevron ? (
                  <Ionicons name="chevron-forward" size={20} color="#6b7280" />
                ) : null}
              </Pressable>
            ))}
          </Card>
        </Animated.View>

        {/* Sign Out */}
        <Animated.View entering={FadeInDown.delay(250).duration(400)} className="px-4 mt-6">
          <Pressable
            onPress={handleLogout}
            className="flex-row items-center justify-center py-4 bg-gray-900 rounded-xl border border-gray-800"
          >
            <Ionicons name="log-out-outline" size={20} color="#ef4444" />
            <Text className="text-red-500 font-semibold ml-2">Sign Out</Text>
          </Pressable>
        </Animated.View>

        {/* App Version */}
        <View className="items-center mt-8">
          <Text className="text-gray-600 text-sm">StreamVibe v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}