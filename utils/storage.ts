import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getItem<T>(key: string, defaultValue: T): Promise<T> {
  try {
    const stored = await AsyncStorage.getItem(key);
    if (stored) {
      return JSON.parse(stored) as T;
    }
  } catch (error) {
    console.log(`[Storage] Error reading ${key}:`, error);
  }
  return defaultValue;
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log(`[Storage] Error writing ${key}:`, error);
  }
}

export async function removeItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.log(`[Storage] Error removing ${key}:`, error);
  }
}
