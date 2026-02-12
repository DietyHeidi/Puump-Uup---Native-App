export const Fonts = {
  primary: "System", // iOS: SF Pro, Android: Roboto
  mono: "SpaceMono",
  // Add more custom fonts here as needed
} as const;

export const FontFamilies = {
  system: "System",
  mono: "SpaceMono",
  helveticaDisplayNow: "HelveticaDisplayNow-Medium",
  serif: "serif",
  sansSerif: "sans-serif",
  cursive: "cursive",
  fantasy: "fantasy",
} as const;

export type FontKey = keyof typeof Fonts;
export type FontFamilyKey = keyof typeof FontFamilies;
