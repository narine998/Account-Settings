import type {AccountSettingsMap} from "../types/settings";
import {SETTINGS_DEFINITIONS} from "../config/settings.config";

export function buildDefaultSettings(): AccountSettingsMap {
    return SETTINGS_DEFINITIONS.reduce<AccountSettingsMap>((acc, setting) => {
        acc[setting.key] = setting.defaultValue;
        return acc;
    }, {});
}
