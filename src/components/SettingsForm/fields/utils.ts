import {INumberSettingDefinition, ITextSettingDefinition} from "../../../types/settings.types.ts";
import {RegisterOptions} from "react-hook-form";

export const buildTextValidationRules = (definition: ITextSettingDefinition) => {
    const rules: RegisterOptions = {};
    const {validation} = definition;

    if (validation?.required) {
        rules.required = `${definition.label} is required`;
    }

    if (validation?.pattern) {
        rules.pattern = {
            value: validation.pattern.value,
            message: validation.pattern.message,
        };
    }

    if (validation?.maxLength) {
        rules.maxLength = {
            value: validation.maxLength,
            message: `Max ${validation.maxLength} characters`,
        };
    }

    return rules;
};

export const buildNumberValidationRules = (definition: INumberSettingDefinition) => {
    const rules: RegisterOptions = {};
    const {validation} = definition;

    if (validation?.required) {
        rules.required = `${definition.label} is required`;
    }

    if (validation?.min) {
        rules.min = {
            value: validation.min,
            message: `Minimum value is ${validation.min}`
        }
    }

    if (validation?.max) {
        rules.max = {
            value: validation.max,
            message: `Maximum value is ${validation.max}`
        }
    }
    return rules;
};