export const Colors = {
  primary: "#bbfd07",
  background: "#0D0D0D",
  cardBackground: "#1C1C1E",
  white: "#FFFFFF",
  black: "#000000",
  textPrimary: "#FFFFFF",
  textSecondary: "#AAAAAA",
  textMuted: "#AFAFAF",
} as const;

export type ColorKey = keyof typeof Colors;
