import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  hasCompletedOnboarding: "hasCompletedOnboarding",
  hasActiveSubscription: "hasActiveSubscription",
} as const;

const readBoolean = async (key: string) => {
  const value = await AsyncStorage.getItem(key);
  return value === "true";
};

const writeBoolean = async (key: string, value: boolean) => {
  await AsyncStorage.setItem(key, String(value));
};

export const getHasCompletedOnboarding = async () =>
  readBoolean(STORAGE_KEYS.hasCompletedOnboarding);

export const setHasCompletedOnboarding = async (value: boolean) =>
  writeBoolean(STORAGE_KEYS.hasCompletedOnboarding, value);

export const getHasActiveSubscription = async () =>
  readBoolean(STORAGE_KEYS.hasActiveSubscription);

export const setHasActiveSubscription = async (value: boolean) =>
  writeBoolean(STORAGE_KEYS.hasActiveSubscription, value);

export const clearAppState = async () => {
  await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
};
