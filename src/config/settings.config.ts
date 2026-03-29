import {ESettingKey, type SettingDefinitionType} from "../types/settings.types.ts";

/**
 * SETTINGS REGISTRY
 *
 * This is the single place where all settings are defined.
 * Adding a new entry here will automatically render it in the UI
 * and persist it per account — no other code changes needed.
 *
 * Supported types: 'boolean' | 'text' | 'number' | 'select' | 'multiselect'
 */
export const SETTINGS_DEFINITIONS: SettingDefinitionType[] = [
    {
        type: 'boolean',
        key: ESettingKey.ENABLE_NOTIFICATIONS,
        label: 'Enable Notifications',
        description: 'Receive in-app and email notifications for account activity.',
        defaultValue: true,
    },
    {
        type: 'text',
        key: ESettingKey.SUPPORT_EMAIL,
        label: 'Support Email',
        description: 'Primary email address for receiving support tickets.',
        defaultValue: '',
        placeholder: 'support@example.com',
        validation: {
            required: true,
            pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address.',
            },
        },
    },
    {
        type: 'number',
        key: ESettingKey.DAILY_EMAIL_LIMIT,
        label: 'Daily Email Limit',
        description: 'Maximum number of emails this account can send per day.',
        defaultValue: 100,
        validation: {
            required: true,
            min: 1,
            max: 10000,
        },
    },
    {
        type: 'select',
        key: ESettingKey.TIMEZONE,
        label: 'Timezone',
        description: 'Timezone used for scheduling and reporting.',
        defaultValue: 'UTC',
        options: [
            { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
            { value: 'America/New_York', label: 'Eastern Time (ET)' },
            { value: 'America/Chicago', label: 'Central Time (CT)' },
            { value: 'America/Denver', label: 'Mountain Time (MT)' },
            { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
            { value: 'Europe/London', label: 'London (GMT)' },
            { value: 'Europe/Paris', label: 'Central European (CET)' },
            { value: 'Asia/Tokyo', label: 'Japan Standard (JST)' },
            { value: 'Asia/Dubai', label: 'Gulf Standard (GST)' },
            { value: 'Australia/Sydney', label: 'Australian Eastern (AEST)' },
        ],
    },
    {
        type: 'multiselect',
        key: ESettingKey.ALLOWED_CHANNELS,
        label: 'Allowed Channels',
        description: 'Communication channels this account is permitted to use.',
        defaultValue: ['email'],
        options: [
            { value: 'email', label: 'Email' },
            { value: 'sms', label: 'SMS' },
            { value: 'push', label: 'Push Notifications' },
            { value: 'slack', label: 'Slack' },
            { value: 'webhook', label: 'Webhook' },
            { value: 'whatsapp', label: 'WhatsApp' },
        ],
    },
    {
        type: 'select',
        key: ESettingKey.LANGUAGE,
        label: 'Interface Language',
        description: 'Language used in the dashboard and emails.',
        defaultValue: 'en',
        options: [
            { value: 'en', label: 'English' },
            { value: 'es', label: 'Español' },
            { value: 'fr', label: 'Français' },
            { value: 'de', label: 'Deutsch' },
            { value: 'pt', label: 'Português' },
            { value: 'ja', label: '日本語' },
        ],
    }
];
