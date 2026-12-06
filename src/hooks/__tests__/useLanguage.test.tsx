import { renderHook, act } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { useLanguage } from '../useLanguage';
import { LanguageProvider } from '../../context/LanguageContext';

describe('useLanguage', () => {
    it('defaults to en on / and de on /de', () => {
        const enWrapper = ({ children }: { children: React.ReactNode }) => (
            <MemoryRouter initialEntries={['/']}>
                <LanguageProvider>{children}</LanguageProvider>
            </MemoryRouter>
        );
        const deWrapper = ({ children }: { children: React.ReactNode }) => (
            <MemoryRouter initialEntries={['/de']}>
                <LanguageProvider>{children}</LanguageProvider>
            </MemoryRouter>
        );

        const { result: enRes } = renderHook(() => useLanguage(), { wrapper: enWrapper });
        const { result: deRes } = renderHook(() => useLanguage(), { wrapper: deWrapper });

        expect(enRes.current.language).toBe('en');
        expect(deRes.current.language).toBe('de');
    });

    it('falls back to en for invalid ?lang= values', () => {
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <MemoryRouter initialEntries={['/?lang=fr']}>
                <LanguageProvider>{children}</LanguageProvider>
            </MemoryRouter>
        );

        const { result } = renderHook(() => useLanguage(), { wrapper });
        expect(result.current.language).toBe('en');
    });

    it('switches language paths while preserving unrelated query parameters', () => {
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <MemoryRouter initialEntries={['/?utm_source=newsletter']}>
                <LanguageProvider>{children}</LanguageProvider>
            </MemoryRouter>
        );

        const { result } = renderHook(
            () => ({ lang: useLanguage(), location: useLocation() }),
            { wrapper }
        );

        act(() => {
            result.current.lang.setLanguage('de');
        });

        expect(result.current.lang.language).toBe('de');
        expect(result.current.location.pathname).toBe('/de');
        expect(result.current.location.search).toBe('?utm_source=newsletter');

        act(() => {
            result.current.lang.setLanguage('en');
        });

        expect(result.current.lang.language).toBe('en');
        expect(result.current.location.pathname).toBe('/');
        expect(result.current.location.search).toBe('?utm_source=newsletter');
    });
});
