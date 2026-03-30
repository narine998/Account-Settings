import { render, screen, waitFor, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsForm } from './SettingsForm';
import { buildDefaultSettings } from '../../utils/settings';

const defaultValues = buildDefaultSettings();

const renderForm = (overrides = {}) => {
    const onSave = jest.fn().mockResolvedValue(undefined);
    const onReset = jest.fn();

    render(
        <SettingsForm
            accountId="acc_test"
            accountName="Test Corp"
            initialValues={defaultValues}
            isSaving={false}
            onSave={onSave}
            onReset={onReset}
            {...overrides}
        />
    );

    return { onSave, onReset };
};

describe('SettingsForm', () => {
    it('renders all settings from config', async () => {
        renderForm();
        await waitFor(() => {
            expect(screen.getByLabelText('Enable Notifications')).toBeInTheDocument();
            expect(screen.getByLabelText(/support email/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/daily email limit/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/timezone/i)).toBeInTheDocument();
            expect(screen.getByLabelText('Allowed Channels')).toBeInTheDocument();
        });
    });

    it('submit button is disabled when form is not dirty', () => {
        renderForm();
        expect(screen.getByRole('button', { name: /save settings/i })).toBeDisabled();
    });

    it('enables save button after changing a value', async () => {
        const user = userEvent.setup();
        renderForm();

        const emailInput = await screen.findByLabelText(/support email/i);

        await user.clear(emailInput);
        await user.type(emailInput, 'new@example.com');
        await user.tab();

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /save settings/i })).toBeEnabled();
        });
    });

    it('shows validation error for invalid email', async () => {
        const user = userEvent.setup();
        renderForm();
        const emailInput = await screen.findByLabelText(/support email/i);

        await user.clear(emailInput);
        await user.type(emailInput, 'not-valid');
        await act(async () => {
            fireEvent.blur(emailInput);
        });

        await waitFor(() => {
            expect(screen.getByText(/Please enter a valid email address./i)).toBeInTheDocument();
        });
    });

    it('calls onSave with form values on submit', async () => {
        const user = userEvent.setup();
        const { onSave } = renderForm();

        const emailInput = await screen.findByLabelText(/support email/i);
        await user.clear(emailInput);
        await user.type(emailInput, 'valid@example.com');
        await user.tab();

        const saveButton = await screen.findByRole('button', { name: /save settings/i });

        await act(async () => {
            await user.click(saveButton);
        });

        await waitFor(() => {
            expect(onSave).toHaveBeenCalledWith(
                expect.objectContaining({ support_email: 'valid@example.com' })
            );
        });
    });

    it('calls onReset when reset button is clicked', async () => {
        const { onReset } = renderForm();
        const resetButton = screen.getByRole('button', { name: /reset to defaults/i });

        await act(async () => {
            fireEvent.click(resetButton);
        });

        expect(onReset).toHaveBeenCalledTimes(1);
    });

    it('shows saving state when isSaving is true', () => {
        renderForm({ isSaving: true });
        expect(screen.getByText(/saving/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /saving/i })).toBeDisabled();
    });
});