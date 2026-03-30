import { render, screen, fireEvent } from '@testing-library/react';
import { AccountList } from './AccountList';
import {IAccount} from "../../types/settings";

const mockAccounts: IAccount[] = [
    { id: 'acc_1', name: 'Alpha Corp', avatarColor: '#E91E63' },
    { id: 'acc_2', name: 'Beta Inc',   avatarColor: '#2196F3' },
];

describe('AccountList', () => {
    it('renders all accounts', () => {
        render(<AccountList accounts={mockAccounts} selectedId={null} onSelect={jest.fn()} />);
        expect(screen.getByText('Alpha Corp')).toBeInTheDocument();
        expect(screen.getByText('Beta Inc')).toBeInTheDocument();
    });

    it('calls onSelect with the correct account id on click', () => {
        const onSelect = jest.fn();
        render(<AccountList accounts={mockAccounts} selectedId={null} onSelect={onSelect} />);
        fireEvent.click(screen.getByText('Alpha Corp'));
        expect(onSelect).toHaveBeenCalledWith('acc_1');
    });

    it('renders avatar with initials', () => {
        render(<AccountList accounts={mockAccounts} selectedId={null} onSelect={jest.fn()} />);
        expect(screen.getByText('AL')).toBeInTheDocument();
        expect(screen.getByText('BE')).toBeInTheDocument();
    });
});
