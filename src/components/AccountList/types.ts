import {IAccount} from "../../types/settings.ts";

export interface IAccountListProps {
    accounts: IAccount[];
    selectedId: string | null;
    onSelect:  React.Dispatch<React.SetStateAction<string | null>>
}