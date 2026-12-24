import * as SecureStore from 'expo-secure-store';

export async function setSensitiveValue(key: string, value: string) {
  await SecureStore.setItemAsync(key, value);
}

export async function getSensitiveValue(key: string) {
  return SecureStore.getItemAsync(key);
}

export async function deleteSensitiveValue(key: string) {
  await SecureStore.deleteItemAsync(key);
}

