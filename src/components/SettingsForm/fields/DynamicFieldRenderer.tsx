import React from 'react';
import { BooleanField } from './BooleanField';
import { TextFieldInput } from './TextField';
import { NumberField } from './NumberField';
import { SelectField } from './SelectField';
import { MultiSelectField } from './MultiSelectField';
import {IDynamicFieldRendererProps} from "./types.ts";


export const DynamicFieldRenderer: React.FC<IDynamicFieldRendererProps> = ({ definition }) => {
    switch (definition.type) {
        case 'boolean':
            return <BooleanField definition={definition} />;

        case 'text':
            return <TextFieldInput definition={definition} />;

        case 'number':
            return <NumberField definition={definition} />;

        case 'select':
            return <SelectField definition={definition} />;

        case 'multiselect':
            return <MultiSelectField definition={definition} />;

        default: {
            const _exhaustive: never = definition;
            console.warn('Unknown setting type:', _exhaustive);
            return null;
        }
    }
};
