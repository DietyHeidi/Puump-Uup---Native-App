import * as LocalAuthentication from "expo-local-authentication";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const BIOMETRIC_ENABLED_KEY = "biometric_enabled";
const BIOMETRIC_PROMPT_SHOWN_KEY = "biometric_prompt_shown";
const BIOMETRIC_CREDENTIALS_KEY = "biometric_credentials";
const BIOMETRIC_USER_ID_KEY = "biometric_user_id";

export interface BiometricAuthResult {
  success: boolean;
  error?: string;
  biometricType?: string;
}

/**
 * Check if biometric authentication is available and enrolled
 */
export const isBiometricAvailable = async (): Promise<{
  available: boolean;
  biometricType: string;
  availableTypes: string[];
}> => {
  try {
    // Biometric authentication is not available on web
    if (Platform.OS === "web") {
      return { available: false, biometricType: "None", availableTypes: [] };
    }

    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    if (!hasHardware) {
      return { available: false, biometricType: "None", availableTypes: [] };
    }

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    if (!isEnrolled) {
      return { available: false, biometricType: "None", availableTypes: [] };
    }

    const authTypes =
      await LocalAuthentication.supportedAuthenticationTypesAsync();
    const availableTypes: string[] = [];
    let biometricType = "Biometric Authentication";

    if (
      authTypes.includes(
        LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
      )
    ) {
      availableTypes.push("Face Recognition");
    }

    if (
      authTypes.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)
    ) {
      availableTypes.push("Fingerprint");
    }

    if (authTypes.includes(LocalAuthentication.AuthenticationType.IRIS)) {
      availableTypes.push("Iris Recognition");
    }

    // Set display text based on available types
    if (availableTypes.length === 1) {
      biometricType = availableTypes[0];
    } else if (availableTypes.length > 1) {
      biometricType = "Biometric Authentication";
    }

    return { available: true, biometricType, availableTypes };
  } catch (error) {
    console.error("Error checking biometric availability:", error);
    return { available: false, biometricType: "None", availableTypes: [] };
  }
};

/**
 * Authenticate user with biometrics
 */
export const authenticateWithBiometrics = async (
  promptMessage: string = "Authenticate to access the app",
): Promise<BiometricAuthResult> => {
  try {
    const { available, biometricType } = await isBiometricAvailable();

    if (!available) {
      return {
        success: false,
        error: "Biometric authentication is not available",
      };
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage,
      fallbackLabel: "Use Passcode",
      disableDeviceFallback: false,
      cancelLabel: "Cancel",
    });

    if (result.success) {
      return {
        success: true,
        biometricType,
      };
    } else {
      return {
        success: false,
        error: result.error || "Authentication failed",
      };
    }
  } catch (error) {
    console.error("Biometric authentication error:", error);
    return {
      success: false,
      error: "An error occurred during authentication",
    };
  }
};

/**
 * Check if biometric login is enabled by user
 */
export const isBiometricLoginEnabled = async (): Promise<boolean> => {
  try {
    // Skip biometric check on web platform
    if (Platform.OS === "web") {
      return false;
    }
    const enabled = await AsyncStorage.getItem(BIOMETRIC_ENABLED_KEY);
    return enabled === "true";
  } catch (error) {
    console.error("Error checking biometric login status:", error);
    return false;
  }
};

/**
 * Enable or disable biometric login
 */
export const setBiometricLoginEnabled = async (
  enabled: boolean,
): Promise<void> => {
  try {
    await AsyncStorage.setItem(BIOMETRIC_ENABLED_KEY, enabled.toString());
  } catch (error) {
    console.error("Error setting biometric login status:", error);
  }
};

/**
 * Check if biometric prompt has been shown to user
 */
export const hasBiometricPromptBeenShown = async (): Promise<boolean> => {
  try {
    const shown = await AsyncStorage.getItem(BIOMETRIC_PROMPT_SHOWN_KEY);
    return shown === "true";
  } catch (error) {
    console.error("Error checking biometric prompt status:", error);
    return false;
  }
};

/**
 * Mark biometric prompt as shown
 */
export const setBiometricPromptShown = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(BIOMETRIC_PROMPT_SHOWN_KEY, "true");
  } catch (error) {
    console.error("Error setting biometric prompt status:", error);
  }
};

/**
 * Store user credentials securely for biometric authentication
 */
export const storeBiometricCredentials = async (
  email: string,
  password: string,
  userId: string,
): Promise<void> => {
  try {
    console.log("[BIOMETRIC] Storing credentials for:", {
      email,
      userId,
      platform: Platform.OS,
    });
    console.log("[BIOMETRIC] Using keys:", {
      credKey: BIOMETRIC_CREDENTIALS_KEY,
      userIdKey: BIOMETRIC_USER_ID_KEY,
    });

    const credentialsData = { email, password };
    const credentialsJson = JSON.stringify(credentialsData);

    if (Platform.OS === "web") {
      // On web, store in localStorage (less secure but functional)
      localStorage.setItem(BIOMETRIC_CREDENTIALS_KEY, credentialsJson);
      localStorage.setItem(BIOMETRIC_USER_ID_KEY, userId);
      console.log("[BIOMETRIC] Stored in localStorage successfully");
    } else {
      // On mobile, use SecureStore for better security
      await SecureStore.setItemAsync(
        BIOMETRIC_CREDENTIALS_KEY,
        credentialsJson,
      );
      await SecureStore.setItemAsync(BIOMETRIC_USER_ID_KEY, userId);
      console.log("[BIOMETRIC] Stored in SecureStore successfully");
    }

    // Verify storage immediately
    const verification = await getBiometricCredentials();
    console.log(
      "[BIOMETRIC] Storage verification:",
      verification ? "SUCCESS" : "FAILED",
    );
  } catch (error) {
    console.error("[BIOMETRIC] Error storing biometric credentials:", error);
    throw error;
  }
};

/**
 * Retrieve stored credentials for biometric authentication
 */
export const getBiometricCredentials = async (): Promise<{
  email: string;
  password: string;
  userId: string;
} | null> => {
  try {
    console.log(
      "[BIOMETRIC] Retrieving credentials from platform:",
      Platform.OS,
    );
    console.log("[BIOMETRIC] Using keys:", {
      credKey: BIOMETRIC_CREDENTIALS_KEY,
      userIdKey: BIOMETRIC_USER_ID_KEY,
    });

    let credentialsJson: string | null = null;
    let userId: string | null = null;

    if (Platform.OS === "web") {
      credentialsJson = localStorage.getItem(BIOMETRIC_CREDENTIALS_KEY);
      userId = localStorage.getItem(BIOMETRIC_USER_ID_KEY);
      console.log("[BIOMETRIC] Retrieved from localStorage:", {
        hasCredentials: !!credentialsJson,
        hasUserId: !!userId,
        credentialsLength: credentialsJson?.length || 0,
      });
    } else {
      credentialsJson = await SecureStore.getItemAsync(
        BIOMETRIC_CREDENTIALS_KEY,
      );
      userId = await SecureStore.getItemAsync(BIOMETRIC_USER_ID_KEY);
      console.log("[BIOMETRIC] Retrieved from SecureStore:", {
        hasCredentials: !!credentialsJson,
        hasUserId: !!userId,
        credentialsLength: credentialsJson?.length || 0,
      });
    }

    if (!credentialsJson || !userId) {
      console.log("[BIOMETRIC] Missing data:", {
        credentialsJson: !!credentialsJson,
        userId: !!userId,
      });
      return null;
    }

    const credentials = JSON.parse(credentialsJson);
    console.log(
      "[BIOMETRIC] Successfully parsed credentials for email:",
      credentials.email,
    );

    return {
      email: credentials.email,
      password: credentials.password,
      userId,
    };
  } catch (error) {
    console.error("[BIOMETRIC] Error retrieving biometric credentials:", error);
    return null;
  }
};

/**
 * Clear stored biometric credentials
 */
export const clearBiometricCredentials = async (): Promise<void> => {
  try {
    console.log(
      "[BIOMETRIC] Clearing stored credentials from platform:",
      Platform.OS,
    );

    if (Platform.OS === "web") {
      localStorage.removeItem(BIOMETRIC_CREDENTIALS_KEY);
      localStorage.removeItem(BIOMETRIC_USER_ID_KEY);
      console.log("[BIOMETRIC] Cleared from localStorage");
    } else {
      await SecureStore.deleteItemAsync(BIOMETRIC_CREDENTIALS_KEY);
      await SecureStore.deleteItemAsync(BIOMETRIC_USER_ID_KEY);
      console.log("[BIOMETRIC] Cleared from SecureStore");
    }
  } catch (error) {
    console.error("[BIOMETRIC] Error clearing biometric credentials:", error);
  }
};

/**
 * Check if biometric credentials are stored
 */
export const hasBiometricCredentials = async (): Promise<boolean> => {
  try {
    console.log("[BIOMETRIC] Checking if credentials exist...");
    const credentials = await getBiometricCredentials();
    const hasCredentials = credentials !== null;
    console.log("[BIOMETRIC] Credentials check result:", hasCredentials);
    return hasCredentials;
  } catch (error) {
    console.error("[BIOMETRIC] Error checking biometric credentials:", error);
    return false;
  }
};
