import { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Home } from './pages/Home';
import { Imprint } from './pages/Imprint';
import { Privacy } from './pages/Privacy';
import { NotFound } from './pages/NotFound';
import { LanguageProvider } from './context/LanguageContext';
import { CookieProvider } from './context/CookieContext';
import { CookieBanner } from './components/CookieBanner';
import { useAnalytics } from './hooks/useAnalytics';

function AnalyticsTracker() {
    useAnalytics();
    return null;
}

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.scrollTo(0, 0);
        }
    }, [pathname]);

    return null;
}

function LegacyHashRedirect() {
    const navigate = useNavigate();
    const { hash, search } = useLocation();

    useEffect(() => {
        if (!hash.startsWith('#/')) return;

        const [rawPath, hashQuery] = hash.slice(1).split('?');
        const cleanPath = rawPath.replace(/\/+$/, '');
        const mergedParams = new URLSearchParams(search);
        if (hashQuery) {
            const extra = new URLSearchParams(hashQuery);
            extra.forEach((value, key) => mergedParams.set(key, value));
        }

        const isDe = mergedParams.get('lang') === 'de';
        if (isDe) mergedParams.delete('lang');
        const nextSearch = mergedParams.toString();
        const suffix = nextSearch ? `?${nextSearch}` : '';

        if (cleanPath === '/imprint') {
            navigate(`${isDe ? '/de/imprint' : '/imprint'}${suffix}`, { replace: true });
        } else if (cleanPath === '/privacy') {
            navigate(`${isDe ? '/de/privacy' : '/privacy'}${suffix}`, { replace: true });
        }
    }, [hash, search, navigate]);

    return null;
}

export function AppShell() {
    return (
        <MotionConfig reducedMotion="user">
            <LanguageProvider>
                <CookieProvider>
                    <ScrollToTop />
                    <LegacyHashRedirect />
                    <AnalyticsTracker />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/imprint" element={<Imprint />} />
                        <Route path="/privacy" element={<Privacy />} />
                        <Route path="/de" element={<Home />} />
                        <Route path="/de/imprint" element={<Imprint />} />
                        <Route path="/de/privacy" element={<Privacy />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                    <CookieBanner />
                </CookieProvider>
            </LanguageProvider>
        </MotionConfig>
    );
}
