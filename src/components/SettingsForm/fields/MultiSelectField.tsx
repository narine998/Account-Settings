import {
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormHelperText,
    OutlinedInput,
    Chip,
    Box,
    SelectChangeEvent,
} from '@mui/material';
import {IMultiSelectFieldProps} from "./types";
import {Controller, useFormContext} from "react-hook-form";
import React from "react";
import {MENU_PROPS} from "./constants";


export const MultiSelectField: React.FC<IMultiSelectFieldProps> = ({ definition }) => {
    const { control, formState: { errors }} = useFormContext();
    const { label, description, key, options} = definition;


    const labelId = `${key}-label`;
    const error = errors[key];

    return (
        <Controller
            name={key}
            control={control}
            render={({ field }) => {
                const selected: string[] = Array.isArray(field.value) ? field.value : [];

                const handleChange = (e: SelectChangeEvent<typeof selected>) => {
                    const value = e.target.value;
                    field.onChange(typeof value === 'string' ? value.split(',') : value);
                };

                const handleDelete = (e: React.MouseEvent, valueToRemove: string) => {
                    e.stopPropagation();
                    field.onChange(selected.filter((v) => v !== valueToRemove));
                };

                return (
                    <FormControl fullWidth size="small" error={Boolean(error)}>
                        <InputLabel id={labelId}>{label}</InputLabel>
                        <Select<string[]>
                            labelId={labelId}
                            id={key}
                            multiple
                            value={selected}
                            onChange={handleChange}
                            onBlur={field.onBlur}
                            MenuProps={MENU_PROPS}
                            input={
                                <OutlinedInput label={label} name={field.name}/>
                            }
                            renderValue={(selectedValues) => (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                    {selectedValues.map((val) => {
                                        const match = options.find((opt) => opt.value === val);
                                        return (
                                            <Chip
                                                key={val}
                                                label={match?.label ?? val}
                                                size="small"
                                                onDelete={(e) => handleDelete(e, val)}
                                                onMouseDown={(e) => e.stopPropagation()}
                                            />
                                        );
                                    })}
                                </Box>
                            )}
                        >
                            {options.map((opt) => (
                                <MenuItem
                                    key={opt.value}
                                    value={opt.value}
                                    sx={{
                                        fontWeight: selected.includes(opt.value)
                                            ? 'fontWeightBold'
                                            : 'fontWeightRegular',
                                    }}
                                >
                                    {opt.label}
                                </MenuItem>
                            ))}
                        </Select>

                        <FormHelperText>
                            {error?.message
                                ? String(error.message)
                                : description}
                        </FormHelperText>
                    </FormControl>
                );
            }}
        />
    );
};
