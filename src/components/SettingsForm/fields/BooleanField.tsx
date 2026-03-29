import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import {
    Switch,
    FormHelperText,
    Box,
    Typography,
} from '@mui/material';
import {IBooleanFieldProps} from "./types.ts";



export const BooleanField: React.FC<IBooleanFieldProps> = ({ definition }) => {
    const { control } = useFormContext();
    const { label, description, key} = definition;


    return (
        <Controller
            name={key}
            control={control}
            render={({ field }) => (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        py: 1,
                    }}
                >
                    <Box>
                        <Typography variant="body1" fontWeight={500}>
                            {label}
                        </Typography>
                        {description && (
                            <FormHelperText sx={{ mt: 0 }}>
                                {description}
                            </FormHelperText>
                        )}
                    </Box>
                    <Switch
                        checked={Boolean(field.value)}
                        onChange={(e) => field.onChange(e.target.checked)}
                        onBlur={field.onBlur}
                        name={field.name}
                        slotProps={{
                            input: {
                                'aria-label': label,
                            },
                        }}
                    />
                </Box>
            )}
        />
    );
};
