/**
 * Translation utilities for automatic language translation
 */

export interface TranslationService {
  translate(text: string, targetLanguage: string): Promise<string>;
  translateBatch(texts: string[], targetLanguage: string): Promise<string[]>;
  getSupportedLanguages(): string[];
}

// Google Translate implementation
export class GoogleTranslateService implements TranslationService {
  private apiKey: string;
  private baseUrl = "https://translation.googleapis.com/language/translate/v2";

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async translate(text: string, targetLanguage: string): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: text,
          target: targetLanguage,
          source: "en",
        }),
      });

      const data = await response.json();
      return data.data.translations[0].translatedText;
    } catch (error) {
      console.error("Translation error:", error);
      return text; // Return original text on error
    }
  }

  async translateBatch(
    texts: string[],
    targetLanguage: string,
  ): Promise<string[]> {
    try {
      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          q: texts,
          target: targetLanguage,
          source: "en",
        }),
      });

      const data = await response.json();
      return data.data.translations.map((t: any) => t.translatedText);
    } catch (error) {
      console.error("Batch translation error:", error);
      return texts; // Return original texts on error
    }
  }

  getSupportedLanguages(): string[] {
    return [
      "es",
      "fr",
      "de",
      "it",
      "pt",
      "ru",
      "ja",
      "ko",
      "zh",
      "ar",
      "hi",
      "th",
      "vi",
      "tr",
      "pl",
      "nl",
      "sv",
      "da",
      "no",
      "fi",
      "cs",
      "hu",
      "ro",
      "bg",
      "hr",
      "sk",
      "sl",
      "et",
      "lv",
      "lt",
      "mt",
      "el",
      "cy",
      "ga",
      "eu",
      "ca",
    ];
  }
}

// Azure Translator implementation
export class AzureTranslatorService implements TranslationService {
  private subscriptionKey: string;
  private endpoint: string;
  private region: string;

  constructor(subscriptionKey: string, region: string = "global") {
    this.subscriptionKey = subscriptionKey;
    this.region = region;
    this.endpoint = "https://api.cognitive.microsofttranslator.com";
  }

  async translate(text: string, targetLanguage: string): Promise<string> {
    try {
      const response = await fetch(
        `${this.endpoint}/translate?api-version=3.0&from=en&to=${targetLanguage}`,
        {
          method: "POST",
          headers: {
            "Ocp-Apim-Subscription-Key": this.subscriptionKey,
            "Ocp-Apim-Subscription-Region": this.region,
            "Content-Type": "application/json",
          },
          body: JSON.stringify([{ text }]),
        },
      );

      const data = await response.json();
      return data[0].translations[0].text;
    } catch (error) {
      console.error("Azure translation error:", error);
      return text;
    }
  }

  async translateBatch(
    texts: string[],
    targetLanguage: string,
  ): Promise<string[]> {
    try {
      const requestBody = texts.map((text) => ({ text }));

      const response = await fetch(
        `${this.endpoint}/translate?api-version=3.0&from=en&to=${targetLanguage}`,
        {
          method: "POST",
          headers: {
            "Ocp-Apim-Subscription-Key": this.subscriptionKey,
            "Ocp-Apim-Subscription-Region": this.region,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
        },
      );

      const data = await response.json();
      return data.map((item: any) => item.translations[0].text);
    } catch (error) {
      console.error("Azure batch translation error:", error);
      return texts;
    }
  }

  getSupportedLanguages(): string[] {
    return [
      "af",
      "ar",
      "bg",
      "bn",
      "bs",
      "ca",
      "cs",
      "cy",
      "da",
      "de",
      "el",
      "en",
      "es",
      "et",
      "fa",
      "fi",
      "fr",
      "ga",
      "gu",
      "he",
      "hi",
      "hr",
      "hu",
      "hy",
      "id",
      "is",
      "it",
      "ja",
      "ka",
      "kk",
      "km",
      "kn",
      "ko",
      "ku",
      "ky",
      "lo",
      "lt",
      "lv",
      "mg",
      "mi",
      "mk",
      "ml",
      "mn",
      "mr",
      "ms",
      "mt",
      "my",
      "nb",
      "ne",
      "nl",
      "pa",
      "pl",
      "ps",
      "pt",
      "ro",
      "ru",
      "sk",
      "sl",
      "sm",
      "sq",
      "sr",
      "sv",
      "sw",
      "ta",
      "te",
      "th",
      "tl",
      "to",
      "tr",
      "ty",
      "uk",
      "ur",
      "uz",
      "vi",
      "zh",
      "zu",
    ];
  }
}

// Translation cache management
export class TranslationCache {
  private cache: Map<string, Map<string, string>> = new Map();
  private maxCacheSize = 1000;

  getCacheKey(text: string, targetLang: string): string {
    return `${targetLang}:${text}`;
  }

  get(text: string, targetLang: string): string | null {
    const langCache = this.cache.get(targetLang);
    return langCache?.get(text) || null;
  }

  set(text: string, targetLang: string, translation: string): void {
    if (!this.cache.has(targetLang)) {
      this.cache.set(targetLang, new Map());
    }

    const langCache = this.cache.get(targetLang)!;

    // Simple LRU implementation
    if (langCache.size >= this.maxCacheSize) {
      const firstKey = langCache.keys().next().value;
      langCache.delete(firstKey);
    }

    langCache.set(text, translation);
  }

  clear(targetLang?: string): void {
    if (targetLang) {
      this.cache.delete(targetLang);
    } else {
      this.cache.clear();
    }
  }
}

// Factory for creating translation services
export function createTranslationService(
  provider: "google" | "azure",
  config: { apiKey?: string; subscriptionKey?: string; region?: string },
): TranslationService {
  switch (provider) {
    case "google":
      if (!config.apiKey) {
        throw new Error("Google Translate API key is required");
      }
      return new GoogleTranslateService(config.apiKey);

    case "azure":
      if (!config.subscriptionKey) {
        throw new Error("Azure Translator subscription key is required");
      }
      return new AzureTranslatorService(config.subscriptionKey, config.region);

    default:
      throw new Error(`Unsupported translation provider: ${provider}`);
  }
}
