import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { Hero } from '../Hero';
import { LanguageProvider } from '../../context/LanguageContext';

vi.mock('../ParticleBackground', () => ({
    ParticleBackground: () => <div data-testid="particle-bg" />,
}));

function renderHero(initialEntry = '/') {
    return render(
        <MemoryRouter initialEntries={[initialEntry]}>
            <LanguageProvider>
                <Hero />
            </LanguageProvider>
        </MemoryRouter>
    );
}

describe('Hero Component', () => {
    it('renders English identity, CTAs, and venture links on /', () => {
        renderHero('/');

        expect(screen.getByRole('heading', { level: 1, name: /Carlo Matic/i })).toBeInTheDocument();
        expect(screen.getByText('Digital Innovator')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Contact & Inquiries/i })).toHaveAttribute('href', '#contact');
        expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute(
            'rel',
            'me noopener noreferrer'
        );
        expect(screen.getByRole('link', { name: 'POWER+RADACH' })).toHaveAttribute(
            'href',
            'https://power-radach.de'
        );
        expect(screen.getByText('Die Nerd Show')).toBeInTheDocument();
    });

    it('renders German copy on /de', () => {
        renderHero('/de');

        expect(screen.getByText('Digitaler Innovator')).toBeInTheDocument();
        expect(screen.getByText('Wer hat gesagt, das geht nicht?')).toBeInTheDocument();
    });

    it('opens and closes AboutModal from accessible button', async () => {
        renderHero('/');

        fireEvent.click(screen.getByRole('button', { name: /Read full biography/i }));
        expect(screen.getByRole('dialog')).toBeInTheDocument();

        fireEvent.keyDown(window, { key: 'Escape' });
        await waitFor(() => {
            expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        });
    });
});
