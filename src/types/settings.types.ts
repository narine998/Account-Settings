export type SettingValueType = boolean | string | number | string[];

export interface IBooleanSettingDefinition {
    type: 'boolean';
    key: string;
    label: string;
    description?: string;
    defaultValue: boolean;
}

export interface ITextSettingDefinition {
    type: 'text';
    key: string;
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
    key: string;
    label: string;
    description?: string;
    defaultValue: number;
    min?: number;
    max?: number;
    step?: number;
}

interface ISelectOption {
    value: string;
    label: string
}

export interface ISelectSettingDefinition {
    type: 'select';
    key: string;
    label: string;
    description?: string;
    defaultValue: string;
    options: ISelectOption[];
}

export interface IMultiSelectSettingDefinition {
    type: 'multiselect';
    key: string;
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

export type AccountSettingsMap = Record<string, SettingValueType>;

export type AllAccountSettingsType = Record<string, AccountSettingsMap>;

export type SettingsFormValuesType = Record<string, SettingValueType>;
