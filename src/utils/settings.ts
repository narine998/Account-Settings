import type {AccountSettingsMap} from "../types/settings.types.ts";
import {SETTINGS_DEFINITIONS} from "../config/settings.config.ts";

export function buildDefaultSettings(): AccountSettingsMap {
    return SETTINGS_DEFINITIONS.reduce<AccountSettingsMap>((acc, setting) => {
        acc[setting.key] = setting.defaultValue;
        return acc;
    }, {});
}
