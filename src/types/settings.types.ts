export type SettingValueType = boolean | string | number | string[];

interface ISelectOption {
    value: string;
    label: string
}

export enum ESettingKey {
    ENABLE_NOTIFICATIONS = 'enable_notifications',
    SUPPORT_EMAIL = 'support_email',
    DAILY_EMAIL_LIMIT = 'daily_email_limit',
    TIMEZONE = 'timezone',
    ALLOWED_CHANNELS = 'allowed_channels',
    LANGUAGE = 'language',
}

export interface IBooleanSettingDefinition {
    type: 'boolean';
    key: ESettingKey;
    label: string;
    description?: string;
    defaultValue: boolean;
}

export interface ITextSettingDefinition {
    type: 'text';
    key: ESettingKey;
    label: string;
    description?: string;
    defaultValue: string;
    placeholder?: string;
    validation?: {
        required?: boolean;
        pattern?: RegExp;
        maxLength?: number;
    };
}


export interface INumberSettingDefinition {
    type: 'number';
    key: ESettingKey;
    label: string;
    description?: string;
    defaultValue: number;
    min?: number;
    max?: number;
    step?: number;
}

export interface ISelectSettingDefinition {
    type: 'select';
    key: ESettingKey;
    label: string;
    description?: string;
    defaultValue: string;
    options: ISelectOption[];
}

export interface IMultiSelectSettingDefinition {
    type: 'multiselect';
    key: ESettingKey;
    label: string;
    description?: string;
    defaultValue: string[];
    options:  ISelectOption[];
}

export type SettingDefinitionType =
    | IBooleanSettingDefinition
    | ITextSettingDefinition
    | INumberSettingDefinition
    | ISelectSettingDefinition
    | IMultiSelectSettingDefinition;


export interface IAccount {
    id: string;
    name: string;
    avatarColor?: string;
}

// Map of settingKey → value, per account
export type AccountSettingsMap = Record<string, SettingValueType>;

// The top-level storage shape: accountId → settings
export type AllAccountSettingsType = Record<string, AccountSettingsMap>;

export type SettingsFormValuesType = Record<string, SettingValueType>;
