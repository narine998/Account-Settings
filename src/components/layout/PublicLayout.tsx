import {Box, Chip, Container, CssBaseline, Paper, Typography} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import {AccountList} from "../AccountList/AccountList.tsx";
import {MOCK_ACCOUNTS} from "../../data/accounts.data.ts";
import {SettingsForm} from "../SettingsForm/SettingsForm.tsx";
import {useState} from "react";
import {useAccountSettings} from "../../hooks/useAccountSettings.ts";

export const PublicLayout = () => {
    const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);
    const selectedAccount = MOCK_ACCOUNTS.find((a) => a.id === selectedAccountId);

    const { settings, isSaving, saveSettings, resetSettings } = useAccountSettings(selectedAccountId);

    return (
        <>
            <CssBaseline />
            <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 4 }}>
                <Container maxWidth="lg">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
                        <SettingsIcon color="primary" sx={{ fontSize: 28 }} />
                        <Typography variant="h5" fontWeight={700}>
                            Account Settings
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 3 }}>
                        <AccountList
                            accounts={MOCK_ACCOUNTS}
                            selectedId={selectedAccountId}
                            onSelect={setSelectedAccountId}
                        />

                        <Box>
                            {selectedAccount ? (
                                <>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                        <Typography variant="h6" fontWeight={600}>
                                            {selectedAccount.name}
                                        </Typography>
                                        <Chip label="Settings" size="small" variant="outlined" />
                                    </Box>
                                    <SettingsForm
                                        key={selectedAccountId}
                                        accountId={selectedAccount.id}
                                        accountName={selectedAccount.name}
                                        initialValues={settings}
                                        isSaving={isSaving}
                                        onSave={saveSettings}
                                        onReset={resetSettings}
                                    />
                                </>
                            ) : (
                                <Paper
                                    elevation={0}
                                    variant="outlined"
                                    sx={{
                                        height: 400,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: 2,
                                        flexDirection: 'column',
                                        gap: 1,
                                    }}
                                >
                                    <SettingsIcon sx={{ fontSize: 48, color: 'text.disabled' }} />
                                    <Typography color="text.secondary">
                                        Select an account to manage its settings
                                    </Typography>
                                </Paper>
                            )}
                        </Box>
                    </Box>
                </Container>
            </Box>
        </>
    )
}