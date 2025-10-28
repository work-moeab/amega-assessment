import { StyleSheet } from "react-native";

// Unified color constants - used throughout the app
export const COLORS = {
  // Primary brand colors
  primary: "#5568FE",
  secondary: "#1a1a1a",

  // Status colors
  success: "#4CAF50",
  error: "#F44336",
  warning: "#FF9800",
  info: "#2196F3",

  // Neutral colors
  white: "#ffffff",
  black: "#000000",

  // Gray scale
  gray: {
    50: "#f9f9f9",
    100: "#f0f0f0",
    200: "#e0e0e0",
    300: "#d0d0d0",
    400: "#999999",
    500: "#666666",
    600: "#333333",
    700: "#1a1a1a",
  },

  // Background colors
  background: {
    light: "#f5f5f5",
    card: "#ffffff",
    dark: "#1a1a1a",
  },

  // Specific UI colors used in the app
  ui: {
    header: "#5568FE",
    activeBorder: "#E91E63",
    tabInactive: "#999",
    chartLine: "#5568FE",
    priceUp: "#4CAF50",
    priceDown: "#F44336",
    liveStatus: "#4CAF50",
    disconnectedStatus: "#F44336",
  },
} as const;

// Spacing constants - only used values
export const SPACING = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

// Font size constants - only used values
export const FONT_SIZES = {
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxxl: 24,
  xxxxl: 32,
} as const;

// Border radius constants - only used values
export const BORDER_RADIUS = {
  md: 12,
  lg: 15,
  xl: 20,
} as const;

// Shadow constants - only used values
export const SHADOWS = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
} as const;

// Common styles - only what's actually used
export const COMMON_STYLES = StyleSheet.create({
  // Info card styles (shared between screens)
  infoSection: {
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.xxl,
  },
  infoCardsContainer: {
    paddingHorizontal: SPACING.sm,
  },
  infoCard: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    minWidth: 150,
    alignItems: "center",
  },
  infoLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.gray[400],
    marginBottom: SPACING.sm,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontWeight: "600",
  },
  infoValue: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    fontWeight: "600",
    textAlign: "center",
  },
});
