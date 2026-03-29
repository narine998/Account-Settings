import {
    IBooleanSettingDefinition, INumberSettingDefinition,
    ITextSettingDefinition, ISelectSettingDefinition, IMultiSelectSettingDefinition, SettingDefinitionType,
} from "../../../types/settings.types.ts";

export interface ITextFieldInputProps {
    definition: ITextSettingDefinition;
}

export interface IBooleanFieldProps {
    definition: IBooleanSettingDefinition;
}

export interface INumberFieldProps {
    definition: INumberSettingDefinition;
}

export interface ISelectFieldProps {
    definition: ISelectSettingDefinition;
}

export interface IMultiSelectFieldProps {
    definition: IMultiSelectSettingDefinition;
}

export interface IDynamicFieldRendererProps {
    definition: SettingDefinitionType;
}
