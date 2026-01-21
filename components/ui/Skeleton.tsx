import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from "react-native-reanimated";

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = "100%",
  height = 20,
  borderRadius = 8,
  className,
}) => {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.7, { duration: 1000 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        animatedStyle,
        {
          width,
          height,
          borderRadius,
          backgroundColor: "#374151",
        },
      ]}
      className={className}
    />
  );
};

export const ContentCardSkeleton: React.FC = () => (
  <View className="w-32 mr-4">
    <Skeleton height={180} borderRadius={12} />
    <View className="mt-2">
      <Skeleton height={14} width="80%" />
      <View className="mt-1">
        <Skeleton height={12} width="50%" />
      </View>
    </View>
  </View>
);

export const FeaturedSkeleton: React.FC = () => (
  <View className="mx-4 rounded-2xl overflow-hidden">
    <Skeleton height={400} borderRadius={16} />
  </View>
);