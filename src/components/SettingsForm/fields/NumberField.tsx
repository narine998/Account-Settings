import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { TextField, Box } from '@mui/material';
import {INumberFieldProps} from "./types.ts";
import {buildNumberValidationRules} from "./utils.ts";



export const NumberField: React.FC<INumberFieldProps> = ({ definition }) => {
    const { control, formState: { errors }} = useFormContext();

    const error = errors[definition.key];
    const rules = buildNumberValidationRules(definition);
    const { label, description, key, validation} = definition;

    return (
        <Controller
            name={key}
            control={control}
            rules={rules}
            render={({ field }) => (
                <Box>
                    <TextField
                        {...field}
                        value={field.value ?? ''}
                        onChange={(e) => {
                            const val = e.target.value;
                            field.onChange(val === '' ? '' : Number(val));
                         }}
                        label={label}
                        type="number"
                        error={Boolean(error)}
                        helperText={
                            error?.message
                                ? String(error.message)
                                : description
                        }
                        fullWidth
                        variant="outlined"
                        size="small"
                        slotProps={{
                            htmlInput: {
                                min: validation?.min,
                                max: validation?.max,
                            },
                        }}
                    />
                </Box>
            )}
        />
    );
};
