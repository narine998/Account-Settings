import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import {
    Switch,
    FormHelperText,
    Box,
    FormControl,
    FormControlLabel,
} from '@mui/material';
import { IBooleanFieldProps } from "./types";

export const BooleanField: React.FC<IBooleanFieldProps> = ({ definition }) => {
    const { control } = useFormContext();
    const { label, description, key } = definition;

    return (
        <Controller
            name={key}
            control={control}
            render={({ field }) => (
                <FormControl component="fieldset" variant="standard">
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            py: 1,
                        }}
                    >
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={Boolean(field.value)}
                                    onChange={(e) => field.onChange(e.target.checked)}
                                    onBlur={field.onBlur}
                                    name={field.name}
                                />
                            }
                            label={label}
                            labelPlacement="start"
                        />
                    </Box>

                    {description && (
                        <FormHelperText>
                            {description}
                        </FormHelperText>
                    )}
                </FormControl>
            )}
        />
    );
};