import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { AboutModal } from '../AboutModal';
import { LanguageProvider } from '../../context/LanguageContext';

const renderWithProvider = (ui: React.ReactNode, initialEntry = '/') => {
    return render(
        <MemoryRouter initialEntries={[initialEntry]}>
            <LanguageProvider>{ui}</LanguageProvider>
        </MemoryRouter>
    );
};

describe('AboutModal', () => {
    it('does not render when closed', () => {
        renderWithProvider(<AboutModal isOpen={false} onClose={vi.fn()} />);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders with accessible labelledby when open', () => {
        renderWithProvider(<AboutModal isOpen={true} onClose={vi.fn()} />);
        const dialog = screen.getByRole('dialog');
        expect(dialog).toHaveAttribute('aria-labelledby', 'about-modal-title');
        expect(screen.getByRole('heading', { name: 'About Carlo Matic' })).toBeInTheDocument();
    });

    it('calls onClose on close button, backdrop click, and Escape key, but not inner click', () => {
        const onClose = vi.fn();
        renderWithProvider(<AboutModal isOpen={true} onClose={onClose} />);

        fireEvent.click(screen.getByRole('dialog'));
        expect(onClose).not.toHaveBeenCalled();

        fireEvent.click(screen.getByTestId('about-modal-backdrop'));
        expect(onClose).toHaveBeenCalledTimes(1);

        fireEvent.keyDown(window, { key: 'Escape' });
        expect(onClose).toHaveBeenCalledTimes(2);

        fireEvent.click(screen.getByRole('button', { name: /Close/i }));
        expect(onClose).toHaveBeenCalledTimes(3);
    });
});
