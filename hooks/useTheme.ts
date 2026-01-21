import { useColorScheme } from "react-native";
import { Colors } from "@/constants/Colors";

export const useTheme = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark" || true; // Force dark mode for streaming app

  return {
    colors: Colors.dark,
    isDark: true,
    gradients: Colors.gradients,
  };
};