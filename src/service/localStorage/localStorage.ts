import type {EStorageKeys} from "./types.ts";

export function getLocalStorageItem<T>(key: EStorageKeys): T | null {
    try {
        const raw = localStorage.getItem(key);
        if (raw) {
            return JSON.parse(raw) as T;
        }
    } catch (error) {
        console.warn(`[localStorage] Failed to parse key "${key}":`, error);
    }

    return null;
}

export function setLocalStorageItem<T>(key: EStorageKeys, value: T): void {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.warn(`[localStorage] Failed to write key "${key}":`, error);
    }
}

export const clearLocalStorageItem = (key: EStorageKeys) => {
    localStorage.removeItem(key);
};

export const clearStorage = () => {
    localStorage.clear();
};