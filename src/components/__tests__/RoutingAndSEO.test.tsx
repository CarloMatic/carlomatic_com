import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { AppShell } from '../../AppShell';

vi.mock('../ParticleBackground', () => ({
    ParticleBackground: () => <div data-testid="particle-bg" />,
}));

describe('Routing, Legal Pages & SEO', () => {
    beforeEach(() => {
        localStorage.setItem('cookie_consent', JSON.stringify({ analytics: false, media: false }));
    });

    it('renders Imprint with DDG, MStV, email address, and Back to Home link', () => {
        render(
            <MemoryRouter initialEntries={['/imprint']}>
                <AppShell />
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', { level: 1, name: /Imprint/i })).toBeInTheDocument();
        expect(screen.getByText(/§ 5 DDG/i)).toBeInTheDocument();
        expect(screen.getByText(/§ 18 Abs. 2 MStV/i)).toBeInTheDocument();
        expect(screen.getAllByRole('link', { name: 'cm@interactive-pioneers.de' }).length).toBeGreaterThan(0);
        expect(screen.getByRole('link', { name: /Back to Home/i })).toHaveAttribute('href', '/');
    });

    it('renders German Privacy Policy with Controller, Spotify, and LDI NRW', () => {
        render(
            <MemoryRouter initialEntries={['/de/privacy']}>
                <AppShell />
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', { level: 1, name: /Datenschutzerklärung/i })).toBeInTheDocument();
        expect(screen.getByText(/Spotify AB/i)).toBeInTheDocument();
        expect(screen.getByText(/LDI NRW/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Zurück zur Startseite/i })).toHaveAttribute('href', '/de');
    });

    it('redirects legacy hash #/privacy?lang=de to /de/privacy', async () => {
        render(
            <MemoryRouter initialEntries={['/#/privacy?lang=de']}>
                <AppShell />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(screen.getByRole('heading', { level: 1, name: /Datenschutzerklärung/i })).toBeInTheDocument();
        });
    });

    it('renders NotFound page for unknown routes instead of Home', () => {
        render(
            <MemoryRouter initialEntries={['/non-existent-route']}>
                <AppShell />
            </MemoryRouter>
        );

        expect(screen.getByRole('heading', { level: 1, name: /Page Not Found/i })).toBeInTheDocument();
        expect(screen.queryByRole('heading', { name: /Carlo Matic/i })).not.toBeInTheDocument();
    });
});
