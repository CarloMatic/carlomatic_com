import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { SITE_ORIGIN } from '../data/profile';

interface SEOProps {
    title: string;
    description?: string;
    ogType?: 'profile' | 'website';
    noindex?: boolean;
}

function getCanonicalAndAlternates(pathname: string): {
    canonical: string;
    enUrl: string;
    deUrl: string;
} {
    const clean = pathname.replace(/\/+$/, '') || '/';
    const isDe = clean === '/de' || clean.startsWith('/de/');
    const base = isDe ? clean.replace(/^\/de(?=\/|$)/, '') || '/' : clean;

    const enUrl = base === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${base}`;
    const deUrl = base === '/' ? `${SITE_ORIGIN}/de` : `${SITE_ORIGIN}/de${base}`;
    const canonical = isDe ? deUrl : enUrl;

    return { canonical, enUrl, deUrl };
}

export function SEO({ title, description, ogType = 'profile', noindex = false }: SEOProps) {
    const { language } = useLanguage();
    const { pathname } = useLocation();

    useEffect(() => {
        document.title = title;
        document.documentElement.lang = language;

        const robotsMeta = document.querySelector('meta[name="robots"]');
        if (robotsMeta) {
            robotsMeta.setAttribute(
                'content',
                noindex
                    ? 'noindex, follow'
                    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
            );
        }

        if (description) {
            document.querySelector('meta[name="description"]')?.setAttribute('content', description);
            document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
            document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
        }

        document.querySelector('meta[property="og:type"]')?.setAttribute('content', ogType);
        document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
        document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);

        document
            .querySelector('meta[property="og:locale"]')
            ?.setAttribute('content', language === 'de' ? 'de_DE' : 'en_US');
        document
            .querySelector('meta[property="og:locale:alternate"]')
            ?.setAttribute('content', language === 'de' ? 'en_US' : 'de_DE');

        if (!noindex) {
            const { canonical, enUrl, deUrl } = getCanonicalAndAlternates(pathname);
            document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
            document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonical);
            document.querySelector('meta[name="twitter:url"]')?.setAttribute('content', canonical);
            document.querySelector('link[rel="alternate"][hreflang="en"]')?.setAttribute('href', enUrl);
            document.querySelector('link[rel="alternate"][hreflang="de"]')?.setAttribute('href', deUrl);
            document.querySelector('link[rel="alternate"][hreflang="x-default"]')?.setAttribute('href', enUrl);
        }
    }, [title, description, ogType, noindex, language, pathname]);

    return null;
}
