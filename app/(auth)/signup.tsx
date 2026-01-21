import React, { useState } from "react";
import { View, Text, Pressable, KeyboardAvoidingView, Platform, ScrollView, ImageBackground } from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/useAuthStore";

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const { signup, isLoading } = useAuthStore();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!firstName) newErrors.firstName = "First name is required";
    if (!lastName) newErrors.lastName = "Last name is required";
    if (!email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email format";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 8) newErrors.password = "Password must be at least 8 characters";
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords don't match";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const success = await signup(email, password, firstName, lastName);
    
    if (success) {
      router.replace("/(tabs)");
    }
  };

  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200" }}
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
            <Animated.View entering={FadeIn.duration(600)}>
              <Pressable
                onPress={() => router.back()}
                className="w-10 h-10 rounded-full bg-gray-900/80 items-center justify-center mb-6"
              >
                <Ionicons name="arrow-back" size={24} color="#ffffff" />
              </Pressable>
            </Animated.View>

            <Animated.View entering={FadeIn.delay(100).duration(600)} className="mb-8">
              <Text className="text-white text-3xl font-bold">Create Account</Text>
              <Text className="text-gray-400 text-base mt-2">
                Join millions of streamers today
              </Text>
            </Animated.View>

            <View className="flex-row gap-3">
              <Animated.View entering={FadeInDown.delay(200).duration(500)} className="flex-1">
                <Input
                  label="First Name"
                  placeholder="John"
                  leftIcon="person-outline"
                  value={firstName}
                  onChangeText={(text) => {
                    setFirstName(text);
                    setErrors({ ...errors, firstName: "" });
                  }}
                  error={errors.firstName}
                />
              </Animated.View>
              <Animated.View entering={FadeInDown.delay(250).duration(500)} className="flex-1">
                <Input
                  label="Last Name"
                  placeholder="Doe"
                  value={lastName}
                  onChangeText={(text) => {
                    setLastName(text);
                    setErrors({ ...errors, lastName: "" });
                  }}
                  error={errors.lastName}
                />
              </Animated.View>
            </View>

            <Animated.View entering={FadeInDown.delay(300).duration(500)} className="mt-4">
              <Input
                label="Email"
                placeholder="john@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                leftIcon="mail-outline"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setErrors({ ...errors, email: "" });
                }}
                error={errors.email}
              />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(350).duration(500)} className="mt-4">
              <Input
                label="Password"
                placeholder="At least 8 characters"
                secureTextEntry
                leftIcon="lock-closed-outline"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  setErrors({ ...errors, password: "" });
                }}
                error={errors.password}
              />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(400).duration(500)} className="mt-4">
              <Input
                label="Confirm Password"
                placeholder="Re-enter password"
                secureTextEntry
                leftIcon="lock-closed-outline"
                value={confirmPassword}
                onChangeText={(text) => {
                  setConfirmPassword(text);
                  setErrors({ ...errors, confirmPassword: "" });
                }}
                error={errors.confirmPassword}
              />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(450).duration(500)} className="mt-4">
              <View className="flex-row items-start">
                <View className="w-5 h-5 rounded border-2 border-coral-500 mr-3 mt-0.5 items-center justify-center">
                  <Ionicons name="checkmark" size={12} color="#f43f5e" />
                </View>
                <Text className="text-gray-400 text-sm flex-1">
                  I agree to the{" "}
                  <Text className="text-coral-500">Terms of Service</Text> and{" "}
                  <Text className="text-coral-500">Privacy Policy</Text>
                </Text>
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(500).duration(500)} className="mt-8">
              <Button
                title="Create Account"
                onPress={handleSignup}
                loading={isLoading}
                fullWidth
              />
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(550).duration(500)}
              className="flex-row justify-center mt-6"
            >
              <Text className="text-gray-400">Already have an account? </Text>
              <Pressable onPress={() => router.back()}>
                <Text className="text-coral-500 font-semibold">Sign In</Text>
              </Pressable>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
}