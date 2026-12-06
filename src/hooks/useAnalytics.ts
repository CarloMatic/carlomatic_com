import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useCookieContext } from '../context/CookieContext';

let gaInitialized = false;

interface GtagWindow extends Window {
    gtag?: (...args: unknown[]) => void;
    [key: string]: unknown;
}

function expireAnalyticsCookies(): void {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const names = document.cookie
        .split(';')
        .map((c) => c.trim().split('=')[0])
        .filter((name) => name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat');

    if (names.length === 0) return;

    const hostParts = window.location.hostname.split('.');
    const domains = ['', window.location.hostname];
    if (hostParts.length >= 2) {
        domains.push(`.${hostParts.slice(-2).join('.')}`);
    }

    for (const name of names) {
        for (const domain of domains) {
            const domainAttr = domain ? `; domain=${domain}` : '';
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
        }
    }
}

export function resetAnalyticsStateForTests(): void {
    gaInitialized = false;
}

export function useAnalytics() {
    const location = useLocation();
    const { analyticsAllowed, mounted } = useCookieContext();

    useEffect(() => {
        if (!mounted || typeof window === 'undefined') return;

        const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
        if (!measurementId) return;

        const win = window as unknown as GtagWindow;
        const disableFlag = `ga-disable-${measurementId}`;

        if (!analyticsAllowed) {
            win[disableFlag] = true;
            if (typeof win.gtag === 'function') {
                win.gtag('consent', 'update', {
                    analytics_storage: 'denied',
                    ad_storage: 'denied',
                    ad_user_data: 'denied',
                    ad_personalization: 'denied',
                });
            }
            expireAnalyticsCookies();
            return;
        }

        win[disableFlag] = false;
        let cancelled = false;

        import('react-ga4')
            .then((mod) => {
                if (cancelled) return;
                const ReactGA = mod.default;

                if (!gaInitialized) {
                    ReactGA.initialize(measurementId);
                    gaInitialized = true;
                }

                if (typeof win.gtag === 'function') {
                    win.gtag('consent', 'update', {
                        analytics_storage: 'granted',
                    });
                }

                const pagePath = location.pathname + location.search;
                ReactGA.send({ hitType: 'pageview', page: pagePath });
            })
            .catch(() => {
                // Fail silently if analytics chunk cannot load (e.g. ad blocker).
            });

        return () => {
            cancelled = true;
        };
    }, [analyticsAllowed, mounted, location.pathname, location.search]);
}
