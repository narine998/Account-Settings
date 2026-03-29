import type {AccountSettingsMap, AllAccountSettingsType} from "../../types/settings.types.ts";
import {EStorageKeys} from "./types.ts";
import {getLocalStorageItem, setLocalStorageItem} from "./localStorage.ts";
import {buildDefaultSettings} from "../../utils/settings.ts";

/**
 * Builds the default settings map from the definitions config.
 * This means any new definition automatically gets a default
 * value without extra code.
 */


function readSettingsStorage(): AllAccountSettingsType {
    try {
        const raw = getLocalStorageItem<AllAccountSettingsType>(EStorageKeys.ACCOUNT_SETTINGS);
        return raw || {};
    } catch(e) {
        console.error('Failed to read settings', e);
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
        const stored = allAccountsSettings[accountId] ?? {};

        return { ...buildDefaultSettings(), ...stored };
    },

    /**
     * Persist the full settings map for an account.
     */
    saveAccountSettings(accountId: string, settings: AccountSettingsMap): void {
        const allAccountsSettings = readSettingsStorage();

        const updated = {
            ...allAccountsSettings,
            [accountId]:{
                ...allAccountsSettings[accountId],
                ...settings,
            },
        };

        writeSettingsStorage(updated);
    },
    /**
     * Reset an account's settings to defaults.
     */

    resetAccountSettings(accountId: string): void {
        const allAccountsSettings = readSettingsStorage();

        const { [accountId]: _, ...rest } = allAccountsSettings;

        writeSettingsStorage(rest);
    },
};
