import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { CookieProvider, useCookieContext } from '../../context/CookieContext';
import { LanguageProvider } from '../../context/LanguageContext';
import { CookieBanner } from '../CookieBanner';
import { YouTubeEmbed } from '../ui/YouTubeEmbed';
import { SpotifyEmbed } from '../ui/SpotifyEmbed';
import { useAnalytics, resetAnalyticsStateForTests } from '../../hooks/useAnalytics';

function TestHarness({ children }: { children: React.ReactNode }) {
    return (
        <MemoryRouter initialEntries={['/']}>
            <LanguageProvider>
                <CookieProvider>{children}</CookieProvider>
            </LanguageProvider>
        </MemoryRouter>
    );
}

function ConsentInspector() {
    const { analyticsAllowed, mediaAllowed, acceptAll, declineAll } = useCookieContext();
    useAnalytics();
    return (
        <div>
            <span data-testid="analytics">{String(analyticsAllowed)}</span>
            <span data-testid="media">{String(mediaAllowed)}</span>
            <button type="button" onClick={acceptAll}>
                ForceAccept
            </button>
            <button type="button" onClick={declineAll}>
                ForceDecline
            </button>
        </div>
    );
}

describe('Consent Gate (SYS-02)', () => {
    beforeEach(() => {
        localStorage.clear();
        resetAnalyticsStateForTests();
        vi.restoreAllMocks();
    });

    it('recovers cleanly from malformed localStorage data and shows banner', () => {
        localStorage.setItem('cookie_consent', '{invalid-json');
        render(
            <TestHarness>
                <CookieBanner />
            </TestHarness>
        );

        expect(screen.getByRole('region', { name: /Cookie and privacy settings/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Privacy Policy/i })).toHaveAttribute('href', '/privacy');
        expect(screen.getByRole('link', { name: /Imprint/i })).toHaveAttribute('href', '/imprint');
    });

    it('handles storage SecurityError without crashing', () => {
        vi.spyOn(window.localStorage, 'getItem').mockImplementation(() => {
            throw new DOMException('Blocked', 'SecurityError');
        });
        render(
            <TestHarness>
                <CookieBanner />
            </TestHarness>
        );
        expect(screen.getByRole('button', { name: /Only Necessary/i })).toBeInTheDocument();
    });

    it('migrates legacy "accepted" value cleanly', () => {
        localStorage.setItem('cookie_consent', 'accepted');
        render(
            <TestHarness>
                <ConsentInspector />
            </TestHarness>
        );
        expect(screen.getByTestId('analytics')).toHaveTextContent('true');
        expect(screen.getByTestId('media')).toHaveTextContent('true');
    });

    it('supports granular category selection in CookieBanner', () => {
        render(
            <TestHarness>
                <ConsentInspector />
                <CookieBanner />
            </TestHarness>
        );

        fireEvent.click(screen.getByRole('button', { name: /Customize/i }));
        fireEvent.click(screen.getByLabelText(/External Media/i));
        fireEvent.click(screen.getByRole('button', { name: /Save Selection/i }));

        expect(screen.getByTestId('analytics')).toHaveTextContent('false');
        expect(screen.getByTestId('media')).toHaveTextContent('true');
    });

    it('activates single YouTube or Spotify embed locally without enabling GA4', () => {
        localStorage.setItem('cookie_consent', JSON.stringify({ analytics: false, media: false }));
        render(
            <TestHarness>
                <ConsentInspector />
                <YouTubeEmbed videoId="abc123" title="Test Talk" thumbnailSrc="/images/yt/test.jpg" />
                <SpotifyEmbed episodeId="ep456" title="Test Pod" thumbnailSrc="/images/spotify/test.jpg" />
            </TestHarness>
        );

        expect(screen.queryByTitle('Test Talk')).not.toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Watch on YouTube/i })).toHaveAttribute(
            'href',
            'https://www.youtube.com/watch?v=abc123'
        );

        fireEvent.click(screen.getByRole('button', { name: /Load Video: Test Talk/i }));
        expect(screen.getByTitle('Test Talk')).toHaveAttribute(
            'src',
            'https://www.youtube-nocookie.com/embed/abc123?rel=0'
        );
        expect(screen.getByTestId('analytics')).toHaveTextContent('false');
    });

    it('disables GA4 via ga-disable flag and gtag consent update on revocation', async () => {
        vi.stubEnv('VITE_GA_MEASUREMENT_ID', 'G-TEST12345');
        const gtagSpy = vi.fn();
        (window as unknown as { gtag?: typeof gtagSpy }).gtag = gtagSpy;

        render(
            <TestHarness>
                <ConsentInspector />
            </TestHarness>
        );

        fireEvent.click(screen.getByRole('button', { name: 'ForceDecline' }));

        await waitFor(() => {
            expect((window as unknown as Record<string, unknown>)['ga-disable-G-TEST12345']).toBe(true);
            expect(gtagSpy).toHaveBeenCalledWith(
                'consent',
                'update',
                expect.objectContaining({ analytics_storage: 'denied' })
            );
        });
        vi.unstubAllEnvs();
    });
});
