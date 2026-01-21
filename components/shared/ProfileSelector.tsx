import React from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import Animated, { FadeIn, useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { Avatar } from "@/components/ui/Avatar";
import type { Profile } from "@/types";

interface ProfileSelectorProps {
  profiles: Profile[];
  selectedProfile: Profile | null;
  onSelectProfile: (profile: Profile) => void;
  onAddProfile?: () => void;
  editable?: boolean;
}

const ProfileItem: React.FC<{
  profile: Profile;
  isSelected: boolean;
  onSelect: () => void;
  index: number;
}> = ({ profile, isSelected, onSelect, index }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <Animated.View
      entering={FadeIn.delay(index * 100).duration(400)}
      style={animatedStyle}
    >
      <Pressable
        onPress={onSelect}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        className="items-center mx-4"
      >
        <View
          className={`rounded-xl p-1 ${
            isSelected ? "border-2 border-coral-500" : ""
          }`}
        >
          <Avatar
            source={profile.avatar}
            name={profile.name}
            size="xl"
            color={profile.avatarColor}
          />
        </View>
        <Text
          className={`mt-2 font-medium ${
            isSelected ? "text-white" : "text-gray-400"
          }`}
        >
          {profile.name}
        </Text>
        {profile.isKidProfile && (
          <View className="flex-row items-center mt-1">
            <Ionicons name="happy" size={12} color="#f43f5e" />
            <Text className="text-coral-500 text-xs ml-1">Kids</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  profiles,
  selectedProfile,
  onSelectProfile,
  onAddProfile,
  editable = false,
}) => {
  const handleSelect = (profile: Profile) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSelectProfile(profile);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
    >
      {profiles.map((profile, index) => (
        <ProfileItem
          key={profile.id}
          profile={profile}
          isSelected={selectedProfile?.id === profile.id}
          onSelect={() => handleSelect(profile)}
          index={index}
        />
      ))}
      {onAddProfile && (
        <Pressable
          onPress={onAddProfile}
          className="items-center mx-4"
        >
          <View className="h-24 w-24 rounded-full bg-gray-800 items-center justify-center border-2 border-dashed border-gray-600">
            <Ionicons name="add" size={32} color="#6b7280" />
          </View>
          <Text className="mt-2 text-gray-400 font-medium">Add Profile</Text>
        </Pressable>
      )}
    </ScrollView>
  );
};