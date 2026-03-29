import React from 'react';
import {Controller, useFormContext} from 'react-hook-form';
import { TextField as MuiTextField, Box } from '@mui/material';
import {ITextFieldInputProps} from "./types.ts";
import {buildTextValidationRules} from "./utils.ts";


export const TextFieldInput: React.FC<ITextFieldInputProps> = ({ definition }) => {
    const { control, formState: { errors }} = useFormContext();

    const error = errors[definition.key];
    const { placeholder, label, description, key} = definition;
    const rules = buildTextValidationRules(definition);

    const labelWithAsterisk = definition.validation?.required ? (
        <span>
            {label} <span style={{ color: 'red' }}>*</span>
        </span>
    ) : (
        label
    );

    return (
        <Controller
            name={key}
            control={control}
            rules={rules}
            render={({ field }) => (
                <Box>
                    <MuiTextField
                        {...field}
                        value={field.value ?? ''}
                        label={labelWithAsterisk}
                        placeholder={placeholder}
                        error={Boolean(error)}
                        helperText={
                            error?.message
                                ? String(error.message)
                                : description
                        }
                        fullWidth
                        variant="outlined"
                        size="small"
                    />
                </Box>
            )}
        />
    );
};
