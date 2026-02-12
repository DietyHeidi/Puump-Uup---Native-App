import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface LanguageContextType {
  currentLanguage: string;
  setLanguage: (lang: string) => void;
  translate: (key: string, fallback?: string) => string;
  isLoading: boolean;
  translationsReady: boolean;
  getAvailableLanguages: () => Array<{
    code: string;
    name: string;
    isReady: boolean;
  }>;
  clearTranslationCache: () => Promise<void>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

// Supported languages for pre-translation
const SUPPORTED_LANGUAGES = [
  "en",
  "es",
  "fr",
  "de",
  "it",
  "pt",
  "ru",
  "ja",
  "ko",
  "zh",
];

// Base English translations - Add all your app content here
const baseTranslations = {
  en: {
    "welcome.title": "Welcome to puump uup®",
    "welcome.subtitle": "Your personal fitness companion",
    "dashboard.greeting": "Welcome back",
    "workouts.title": "Workout Program",
    "metrics.calories": "Calories",
    "metrics.weight": "Weight",
    "metrics.heartRate": "Heart Rate",
    "buttons.getStarted": "Get Started",
    "buttons.signIn": "Sign In",
    "buttons.signUp": "Sign Up",
    "navigation.home": "Home",
    "navigation.workouts": "Workouts",
    "navigation.profile": "Profile",
    // Add more content keys here as you build your app
    "auth.emailPlaceholder": "Enter your email",
    "auth.passwordPlaceholder": "Enter your password",
    "auth.forgotPassword": "Forgot Password?",
    "settings.title": "Settings",
    "settings.language": "Language",
    "settings.theme": "Theme",
    "profile.editProfile": "Edit Profile",
    "profile.logout": "Logout",
    "workouts.startWorkout": "Start Workout",
    "workouts.duration": "Duration",
    "workouts.difficulty": "Difficulty",
  },
};

// Cache for translated content - will be populated with all languages
let translationCache: { [key: string]: { [key: string]: string } } = {
  ...baseTranslations,
};

// Track if translations have been loaded
let translationsLoaded = false;

// Mock translation function (replace with actual API)
const translateText = async (
  text: string,
  targetLang: string,
): Promise<string> => {
  // This would be replaced with actual translation API call
  // For demo purposes, we'll just return the original text with a prefix
  if (targetLang === "es") {
    const spanishTranslations: { [key: string]: string } = {
      "Welcome to puump uup®": "Bienvenido a puump uup®",
      "Your personal fitness companion": "Tu compañero personal de fitness",
      "Welcome back": "Bienvenido de vuelta",
      "Workout Program": "Programa de Ejercicios",
      Calories: "Calorías",
      Weight: "Peso",
      "Heart Rate": "Ritmo Cardíaco",
      "Get Started": "Comenzar",
      "Sign In": "Iniciar Sesión",
      "Sign Up": "Registrarse",
      Home: "Inicio",
      Workouts: "Ejercicios",
      Profile: "Perfil",
    };
    return spanishTranslations[text] || text;
  }

  if (targetLang === "fr") {
    const frenchTranslations: { [key: string]: string } = {
      "Welcome to puump uup®": "Bienvenue à puump uup®",
      "Your personal fitness companion": "Votre compagnon de fitness personnel",
      "Welcome back": "Bon retour",
      "Workout Program": "Programme d'Entraînement",
      Calories: "Calories",
      Weight: "Poids",
      "Heart Rate": "Rythme Cardiaque",
      "Get Started": "Commencer",
      "Sign In": "Se Connecter",
      "Sign Up": "S'Inscrire",
      Home: "Accueil",
      Workouts: "Entraînements",
      Profile: "Profil",
    };
    return frenchTranslations[text] || text;
  }

  return text;
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const [isLoading, setIsLoading] = useState(true); // Start with loading true
  const [translationsReady, setTranslationsReady] = useState(false);

  useEffect(() => {
    initializeTranslations();
  }, []);

  const initializeTranslations = async () => {
    try {
      // Load saved language preference
      const savedLang = await AsyncStorage.getItem("@app_language");
      if (savedLang && SUPPORTED_LANGUAGES.includes(savedLang)) {
        setCurrentLanguage(savedLang);
      }

      // Check if translations are already cached
      const cachedTranslations =
        await AsyncStorage.getItem("@app_translations");
      if (cachedTranslations && !translationsLoaded) {
        try {
          translationCache = JSON.parse(cachedTranslations);
          translationsLoaded = true;
          setTranslationsReady(true);
          setIsLoading(false);
          return;
        } catch (error) {
          console.log("Failed to parse cached translations, will re-translate");
        }
      }

      // If no cache or cache is invalid, perform bulk translation
      if (!translationsLoaded) {
        await performBulkTranslation();
      }
    } catch (error) {
      console.error("Error initializing translations:", error);
      setTranslationsReady(true); // Allow app to continue with English only
      setIsLoading(false);
    }
  };

  const performBulkTranslation = async () => {
    console.log("Starting bulk translation for all languages...");

    const englishKeys = Object.keys(baseTranslations.en);
    const totalTranslations =
      (SUPPORTED_LANGUAGES.length - 1) * englishKeys.length; // -1 for English
    let completedTranslations = 0;

    // Translate to each supported language (except English)
    for (const lang of SUPPORTED_LANGUAGES) {
      if (lang === "en") continue; // Skip English as it's already available

      console.log(`Translating to ${lang}...`);
      const translations: { [key: string]: string } = {};

      // Translate each key
      for (const key of englishKeys) {
        const englishText =
          baseTranslations.en[key as keyof typeof baseTranslations.en];
        try {
          const translatedText = await translateText(englishText, lang);
          translations[key] = translatedText;
          completedTranslations++;

          // Optional: Update progress (you could emit this to show progress)
          const progress = (completedTranslations / totalTranslations) * 100;
          console.log(`Translation progress: ${Math.round(progress)}%`);
        } catch (error) {
          console.error(`Error translating ${key} to ${lang}:`, error);
          translations[key] = englishText; // Fallback to English
        }
      }

      translationCache[lang] = translations;
    }

    // Cache the translations for future app launches
    try {
      await AsyncStorage.setItem(
        "@app_translations",
        JSON.stringify(translationCache),
      );
      console.log("Translations cached successfully!");
    } catch (error) {
      console.error("Failed to cache translations:", error);
    }

    translationsLoaded = true;
    setTranslationsReady(true);
    setIsLoading(false);
    console.log("Bulk translation completed!");
  };

  // Clear translation cache (useful for development or forcing re-translation)
  const clearTranslationCache = async () => {
    try {
      await AsyncStorage.removeItem("@app_translations");
      translationsLoaded = false;
      console.log("Translation cache cleared");
    } catch (error) {
      console.error("Error clearing translation cache:", error);
    }
  };

  const setLanguage = async (lang: string) => {
    if (!SUPPORTED_LANGUAGES.includes(lang)) {
      console.warn(`Language ${lang} is not supported`);
      return;
    }

    try {
      // Save language preference
      await AsyncStorage.setItem("@app_language", lang);
      setCurrentLanguage(lang);
    } catch (error) {
      console.error("Error setting language:", error);
    }
  };

  // Get available languages
  const getAvailableLanguages = () => {
    return SUPPORTED_LANGUAGES.map((lang) => ({
      code: lang,
      name: getLanguageName(lang),
      isReady: translationCache[lang] !== undefined,
    }));
  };

  const getLanguageName = (code: string): string => {
    const names: { [key: string]: string } = {
      en: "English",
      es: "Español",
      fr: "Français",
      de: "Deutsch",
      it: "Italiano",
      pt: "Português",
      ru: "Русский",
      ja: "日本語",
      ko: "한국어",
      zh: "中文",
    };
    return names[code] || code;
  };

  const translate = (key: string, fallback?: string): string => {
    const langTranslations = translationCache[currentLanguage];
    if (langTranslations && langTranslations[key]) {
      return langTranslations[key];
    }

    // Fallback to English
    const englishTranslation =
      baseTranslations.en[key as keyof typeof baseTranslations.en];
    if (englishTranslation) {
      return englishTranslation;
    }

    // Final fallback
    return fallback || key;
  };

  // Don't render children until translations are ready
  if (!translationsReady) {
    return null; // You could return a loading screen here
  }

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        setLanguage,
        translate,
        isLoading,
        translationsReady,
        getAvailableLanguages,
        clearTranslationCache, // Useful for development
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

// Utility hook for easy translation
export function useTranslation() {
  const { translate } = useLanguage();
  return { t: translate };
}
