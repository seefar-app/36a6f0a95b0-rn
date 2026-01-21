import React from "react";
import { Text, TextProps } from "react-native";

interface ThemedTextProps extends TextProps {
  variant?: "title" | "subtitle" | "body" | "caption" | "label";
  color?: "primary" | "secondary" | "tertiary" | "accent";
}

export const ThemedText: React.FC<ThemedTextProps> = ({
  variant = "body",
  color = "primary",
  className,
  children,
  ...props
}) => {
  const variantClasses = {
    title: "text-2xl font-bold",
    subtitle: "text-lg font-semibold",
    body: "text-base",
    caption: "text-sm",
    label: "text-xs font-medium uppercase tracking-wider",
  };

  const colorClasses = {
    primary: "text-white",
    secondary: "text-gray-400",
    tertiary: "text-gray-500",
    accent: "text-coral-500",
  };

  return (
    <Text
      className={`${variantClasses[variant]} ${colorClasses[color]} ${className}`}
      {...props}
    >
      {children}
    </Text>
  );
};