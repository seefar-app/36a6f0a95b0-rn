const tintColorLight = "#dc2626";
const tintColorDark = "#f43f5e";

export const Colors = {
  light: {
    text: "#111827",
    textSecondary: "#6b7280",
    textTertiary: "#9ca3af",
    background: "#ffffff",
    backgroundSecondary: "#f3f4f6",
    tint: tintColorLight,
    tabIconDefault: "#9ca3af",
    tabIconSelected: tintColorLight,
    card: "#ffffff",
    cardBorder: "#e5e7eb",
    primary: "#dc2626",
    primaryLight: "#fecaca",
    secondary: "#111827",
    accent: "#f43f5e",
    success: "#10b981",
    warning: "#f59e0b",
    error: "#ef4444",
    info: "#3b82f6",
    coral: {
      50: "#fff1f2",
      100: "#ffe4e6",
      200: "#fecdd3",
      300: "#fda4af",
      400: "#fb7185",
      500: "#f43f5e",
      600: "#e11d48",
    },
  },
  dark: {
    text: "#f9fafb",
    textSecondary: "#9ca3af",
    textTertiary: "#6b7280",
    background: "#030712",
    backgroundSecondary: "#111827",
    tint: tintColorDark,
    tabIconDefault: "#6b7280",
    tabIconSelected: tintColorDark,
    card: "#1f2937",
    cardBorder: "#374151",
    primary: "#f43f5e",
    primaryLight: "#881337",
    secondary: "#f9fafb",
    accent: "#fb7185",
    success: "#34d399",
    warning: "#fbbf24",
    error: "#f87171",
    info: "#60a5fa",
    coral: {
      50: "#fff1f2",
      100: "#ffe4e6",
      200: "#fecdd3",
      300: "#fda4af",
      400: "#fb7185",
      500: "#f43f5e",
      600: "#e11d48",
    },
  },
  gradients: {
    coral: ["#ec4899", "#f43f5e", "#fb7185"],
    coralReverse: ["#fb7185", "#f43f5e", "#ec4899"],
    darkOverlay: ["transparent", "rgba(0,0,0,0.8)"],
    darkOverlayFull: ["rgba(0,0,0,0.3)", "rgba(0,0,0,0.9)"],
    primaryGlow: ["#dc2626", "#f43f5e"],
  },
};

export const subscriptionColors = {
  free: "#6b7280",
  basic: "#3b82f6",
  premium: "#f43f5e",
  premium_plus: "#8b5cf6",
};

export const statusColors = {
  active: "#10b981",
  cancelled: "#ef4444",
  expired: "#6b7280",
  paused: "#f59e0b",
};