import type {AccountSettingsMap, AllAccountSettingsType, SettingValueType} from "../../types/settings.types.ts";
import {SETTINGS_DEFINITIONS} from "../../config/settings.config.ts";
import {EStorageKeys} from "./types.ts";
import {getLocalStorageItem, setLocalStorageItem} from "./localStorage.ts";

/**
 * Builds the default settings map from the definitions config.
 * This means any new definition automatically gets a default
 * value without extra code.
 */
export function buildDefaultSettings(): AccountSettingsMap {
    return SETTINGS_DEFINITIONS.reduce<AccountSettingsMap>((acc, setting) => {
        acc[setting.key] = setting.defaultValue;
        return acc;
    }, {});
}

function readSettingsStorage(): AllAccountSettingsType {
    try {
        const raw = getLocalStorageItem<AllAccountSettingsType>(EStorageKeys.ACCOUNT_SETTINGS);
        return raw || {};
    } catch {
        return {};
    }
}

function writeSettingsStorage(data: AllAccountSettingsType) {
    setLocalStorageItem(EStorageKeys.ACCOUNT_SETTINGS, data);
}

export const settingsStorage = {
    /**
     * Get settings for a specific account.
     * Merges stored values with defaults so new settings
     * always appear even for existing accounts.
     */
    getAccountSettings(accountId: string): AccountSettingsMap {
        const allAccountsSettings = readSettingsStorage();
        const defaults = buildDefaultSettings();
        const stored = allAccountsSettings[accountId] ?? {};

        return { ...defaults, ...stored };
    },

    /**
     * Persist the full settings map for an account.
     */
    saveAccountSettings(accountId: string, settings: AccountSettingsMap): void {
        const allAccountsSettings = readSettingsStorage();
        allAccountsSettings[accountId] = settings;
        writeSettingsStorage(allAccountsSettings);
    },

    /**
     * Update a single value for an account.
     */
    updateSingleSetting(accountId: string, key: string, value: SettingValueType): void {
        const current = this.getAccountSettings(accountId);
        this.saveAccountSettings(accountId, { ...current, [key]: value });
    },

    /**
     * Reset an account's settings to defaults.
     */
    resetAccountSettings(accountId: string): void {
        const allAccountsSettings = readSettingsStorage();
        delete allAccountsSettings[accountId];
        writeSettingsStorage(allAccountsSettings);
    },
};
