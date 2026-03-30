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


interface ISettingBase {
    key: ESettingKey;
    label: string;
    description?: string;
    type: SettingValueType;
}

export interface IBooleanSettingDefinition extends ISettingBase {
    type: 'boolean';
    defaultValue: boolean;
}


interface IFieldValidationPattern {
    value: RegExp;
    message: string;
}

interface IBaseFieldValidation {
    required?: boolean;
}

export interface ITextFieldValidation extends IBaseFieldValidation {
    pattern?: IFieldValidationPattern
    maxLength?: number;
    minLength?: number;
}

export interface ITextSettingDefinition extends ISettingBase{
    type: 'text';
    defaultValue: string;
    placeholder?: string;
    validation?: ITextFieldValidation
}

export interface INumberFieldValidation extends IBaseFieldValidation {
    min?: number;
    max?: number;
}

export interface INumberSettingDefinition extends ISettingBase{
    type: 'number';
    defaultValue: number;
    validation?: INumberFieldValidation
}

export interface ISelectSettingDefinition extends ISettingBase{
    type: 'select';
    defaultValue: string;
    options: ISelectOption[];
}

export interface IMultiSelectSettingDefinition extends ISettingBase{
    type: 'multiselect';
    defaultValue: string[];
    options: ISelectOption[];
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
