import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { FontFamilies, FontFamilyKey } from "@/constants/Fonts";
import { InteractionManager } from "react-native";

type Theme = "light" | "dark";

interface ColorScheme {
  background: string;
  cardBackground: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  border: string;
  overlay: string;
}

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: ColorScheme;
  customColors: Partial<ColorScheme>;
  updateCustomColor: (colorKey: keyof ColorScheme, color: string) => void;
  resetCustomColors: () => void;
  resetColorGroup: (colorKey: keyof ColorScheme) => void;
  fontFamily: FontFamilyKey;
  updateFontFamily: (fontKey: FontFamilyKey) => void;
  resetFontFamily: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const lightColors: ColorScheme = {
  background: "#FFFFFF",
  cardBackground: "#F8F9FA",
  text: "#000000",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  primary: "#bbfd07",
  border: "#E5E7EB",
  overlay: "rgba(0, 0, 0, 0.1)",
};

const darkColors: ColorScheme = {
  background: "#0D0D0D",
  cardBackground: "#1C1C1E",
  text: "#FFFFFF",
  textSecondary: "#AAAAAA",
  textMuted: "#AFAFAF",
  primary: "#bbfd07",
  border: "#374151",
  overlay: "rgba(0, 0, 0, 0.9)",
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [customColors, setCustomColors] = useState<Partial<ColorScheme>>({});
  const [fontFamily, setFontFamily] = useState<FontFamilyKey>("system");

  const toggleTheme = useCallback(() => {
    // Defer theme change to ensure smooth transition
    InteractionManager.runAfterInteractions(() => {
      setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    });
  }, []);

  const updateCustomColor = useCallback(
    (colorKey: keyof ColorScheme, color: string) => {
      InteractionManager.runAfterInteractions(() => {
        setCustomColors((prev) => ({ ...prev, [colorKey]: color }));
      });
    },
    [],
  );

  const resetCustomColors = () => {
    setCustomColors({});
  };

  const resetColorGroup = (colorKey: keyof ColorScheme) => {
    setCustomColors((prev) => {
      const updated = { ...prev };
      delete updated[colorKey];
      return updated;
    });
  };

  const updateFontFamily = (fontKey: FontFamilyKey) => {
    setFontFamily(fontKey);
  };

  const resetFontFamily = () => {
    setFontFamily("system");
  };

  const baseColors = theme === "dark" ? darkColors : lightColors;
  const colors = { ...baseColors, ...customColors };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        colors,
        customColors,
        updateCustomColor,
        resetCustomColors,
        resetColorGroup,
        fontFamily,
        updateFontFamily,
        resetFontFamily,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
