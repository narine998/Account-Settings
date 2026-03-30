import React, { useEffect , useState} from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import {
    Box,
    Button,
    CircularProgress,
    Paper,
    Stack,
    Alert,
    Snackbar,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { SETTINGS_DEFINITIONS } from '../../config/settings.config';
import { AccountSettingsMap, SettingsFormValuesType } from '../../types/settings';
import { DynamicFieldRenderer } from './fields/DynamicFieldRenderer';
import {ISettingsFormProps} from "./types";


export const SettingsForm: React.FC<ISettingsFormProps> = (props) => {
    const {
        accountId,
        accountName,
        initialValues,
        isSaving,
        onSave,
        onReset,
    } = props;

    const [successOpen, setSuccessOpen] = useState(false);

    const form = useForm<SettingsFormValuesType>({
        defaultValues: initialValues,
        mode: 'onBlur',
    });

    const { handleSubmit, reset, formState: { isDirty, isValid } } = form;

    useEffect(() => {
        reset(initialValues);
    }, [accountId, initialValues, reset]);

    const onSubmit = (data: SettingsFormValuesType) => {
        onSave(data as AccountSettingsMap);
        setSuccessOpen(true);
        reset(data);
    };

    const handleReset = () => {
        onReset();
    };

    return (
        <FormProvider {...form}>
            <Box
                component="form"
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                aria-label={`Settings for ${accountName}`}
            >
                <Stack spacing={3}>
                    {SETTINGS_DEFINITIONS.map((definition) => (
                        <React.Fragment key={definition.key}>
                            <Paper
                                elevation={0}
                                variant="outlined"
                                sx={{ p: 2.5, borderRadius: 2 }}
                            >
                                <DynamicFieldRenderer definition={definition} />
                            </Paper>
                        </React.Fragment>
                    ))}

                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            pt: 1,
                        }}
                    >
                        <Button
                            variant="outlined"
                            color="secondary"
                            startIcon={<RestartAltIcon />}
                            onClick={handleReset}
                            disabled={isSaving}
                        >
                            Reset to Defaults
                        </Button>

                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={
                                isSaving ? (
                                    <CircularProgress size={16} color="inherit" />
                                ) : (
                                    <SaveIcon />
                                )
                            }
                            disabled={isSaving || !isDirty || !isValid}
                        >
                            {isSaving ? 'Saving…' : 'Save Settings'}
                        </Button>
                    </Box>
                </Stack>
            </Box>

            <Snackbar
                open={successOpen}
                autoHideDuration={3000}
                onClose={() => setSuccessOpen(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert severity="success" onClose={() => setSuccessOpen(false)}>
                    Settings saved for <strong>{accountName}</strong>
                </Alert>
            </Snackbar>
        </FormProvider>
    );
};
