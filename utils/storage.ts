import AsyncStorage from '@react-native-async-storage/async-storage';

export async function getItem<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`[Storage] getItem Error For Key "${key}":`, error);
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<boolean> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`[Storage] setItem Error For Key "${key}":`, error);
    return false;
  }
}

export async function removeItem(key: string): Promise<boolean> {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`[Storage] removeItem Error For Key "${key}":`, error);
    return false;
  }
}

export async function clearStorage(): Promise<boolean> {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error(`[Storage] clearStorage Error:`, error);
    return false;
  }
}

export const STORAGE_KEYS = {
  TASKS: 'todolist:tasks',
  USER_PROFILE: 'todolist:user_profile',
  SETTINGS: 'todolist:settings',
  THEME: 'todolist:theme',
} as const;