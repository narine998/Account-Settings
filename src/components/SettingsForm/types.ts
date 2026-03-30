import {AccountSettingsMap} from "../../types/settings.ts";

export interface ISettingsFormProps {
    accountId: string;
    accountName: string;
    initialValues: AccountSettingsMap;
    isSaving: boolean;
    onSave: (values: AccountSettingsMap) => void;
    onReset: () => void;
}