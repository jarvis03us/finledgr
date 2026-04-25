export const colors = {
  background: "#FAF8F4",
  foreground: "#1A1A2E",
  card: "#FFFFFF",
  muted: "#F0EDE6",
  mutedForeground: "#8A8680",
  primary: "#0D7377",
  accent: "#E8A838",
  border: "#000",
  success: "#2D8B4E",
  destructive: "#DC4545",
  subscription: "#E8A838",
} as const;

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  18: 72,
  20: 80,
  24: 96,
  30: 120,
} as const;

export const components = {
  tabBar: {
    height: spacing[18],
    horizontalInset: spacing[5],
    radius: spacing[5],
    iconFrame: spacing[12],
    itemPaddingVertical: spacing[2],
    borderWidth: spacing[1],
    borderColor: colors.border,
  },
} as const;

export const theme = {
  colors,
  spacing,
  components,
} as const;
