import React from 'react';
import {
    List,
    ListItemButton,
    ListItemAvatar,
    ListItemText,
    Avatar,
    Typography,
    Paper,
    Box,
} from '@mui/material';
import {IAccountListProps} from "./types";


export const AccountList: React.FC<IAccountListProps> = (props) => {
    const { accounts, selectedId, onSelect} = props;

    return (
        <Paper elevation={0} variant="outlined" sx={{ borderRadius: 2, overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="subtitle2" color="text.secondary" fontWeight={600}>
                    ACCOUNTS
                </Typography>
            </Box>
            <List disablePadding>
                {accounts.map((account) => (
                    <ListItemButton
                        key={account.id}
                        selected={account.id === selectedId}
                        onClick={() => onSelect(account.id)}
                        sx={{
                            '&.Mui-selected': {
                                backgroundColor: 'primary.50',
                                borderLeft: '3px solid',
                                borderColor: 'primary.main',
                            },
                            '&.Mui-selected:hover': {
                                backgroundColor: 'primary.100',
                            },
                        }}
                    >
                        <ListItemAvatar>
                            <Avatar
                                sx={{
                                    bgcolor: account.avatarColor ?? 'primary.main',
                                    width: 36,
                                    height: 36,
                                    fontSize: '0.875rem',
                                    fontWeight: 700,
                                }}
                            >
                                {account.name.slice(0, 2).toUpperCase()}
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary={account.name}
                            slotProps={
                                 { primary:
                                         { fontSize: '0.9rem', fontWeight: 500 }
                                 }}
                        />
                    </ListItemButton>
                ))}
            </List>
        </Paper>
    );
};
