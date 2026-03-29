import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormHelperText,
} from '@mui/material';
import {ISelectFieldProps} from "./types.ts";


export const SelectField: React.FC<ISelectFieldProps> = ({ definition }) => {
    const { control } = useFormContext();

    const { label, description, key, options} = definition;
    const labelId = `${key}-label`;


    return (
        <Controller
            name={key}
            control={control}
            render={({ field }) => (
                <FormControl fullWidth size="small">
                    <InputLabel id={labelId}>{label}</InputLabel>
                    <Select
                        {...field}
                        labelId={labelId}
                        label={label}
                        value={field.value ?? ''}
                    >
                        {options.map((opt) => (
                            <MenuItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </MenuItem>
                        ))}
                    </Select>
                    {description && (
                        <FormHelperText>{description}</FormHelperText>
                    )}
                </FormControl>
            )}
        />
    );
};
