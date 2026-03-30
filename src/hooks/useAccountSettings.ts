import {useState, useCallback, useEffect, useMemo} from 'react';
import { AccountSettingsMap } from '../types/settings.ts';
import {settingsStorage} from "../service/localStorage/settingsStorage.ts";
import {buildDefaultSettings} from "../utils/settings.ts";

interface IAccountSettings {
    settings: AccountSettingsMap;
    isSaving: boolean;
    saveSettings: (values: AccountSettingsMap) => void;
    resetSettings: () => void;
}

export function useAccountSettings(accountId: string | null): IAccountSettings {
    const [settings, setSettings] = useState<AccountSettingsMap>({});
    const [isSaving, setIsSaving] = useState(false);

    const defaults = useMemo(() => buildDefaultSettings(), []);

    useEffect(() => {
        if (!accountId) {
            setSettings({});
            return;
        }

        const stored = settingsStorage.getAccountSettings(accountId);

        const merged = {
            ...defaults,
            ...(stored ?? {}),
        };

        setSettings(merged);
    }, [accountId, defaults]);

    const saveSettings = useCallback(
        async (values: AccountSettingsMap) => {
            if (!accountId) return;

            setIsSaving(true);

            try {
                // simulating API delay
                await new Promise((res) => setTimeout(res, 500));

                settingsStorage.saveAccountSettings(accountId, values);
                setSettings(values);
            } finally {
                setIsSaving(false);
            }
        },
        [accountId]
    );

    const resetSettings = useCallback(() => {
        if (!accountId) return;

        settingsStorage.resetAccountSettings(accountId);
        setSettings(buildDefaultSettings());
    }, [accountId]);

    return { settings, isSaving, saveSettings, resetSettings };
}

