import { useEffect, useState, type ReactNode } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { LanguageContext, type Language } from './LanguageContextDefinition';

function isGermanPath(pathname: string): boolean {
    return pathname === '/de' || pathname.startsWith('/de/');
}

function getLocalizedPath(pathname: string, targetLang: Language): string {
    const clean = pathname.replace(/\/+$/, '') || '/';
    const stripped = isGermanPath(clean) ? clean.replace(/^\/de(?=\/|$)/, '') || '/' : clean;

    if (targetLang === 'de') {
        return stripped === '/' ? '/de' : `/de${stripped}`;
    }
    return stripped;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const pathIsDe = isGermanPath(location.pathname);
    const langParam = searchParams.get('lang');

    const [preferredLanguage, setPreferredLanguage] = useState<Language | null>(null);

    useEffect(() => {
        if (typeof window === 'undefined' || pathIsDe || langParam === 'de' || langParam === 'en') {
            return;
        }
        if (window.location.hostname.endsWith('.de')) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setPreferredLanguage('de');
        }
    }, [pathIsDe, langParam]);

    const language: Language = pathIsDe
        ? 'de'
        : langParam === 'de' || langParam === 'en'
            ? langParam
            : (preferredLanguage ?? 'en');

    const setLanguage = (lang: Language) => {
        setPreferredLanguage(lang);
        const nextPath = getLocalizedPath(location.pathname, lang);
        const nextParams = new URLSearchParams(searchParams);
        nextParams.delete('lang');
        const searchStr = nextParams.toString();
        navigate(`${nextPath}${searchStr ? `?${searchStr}` : ''}`);
    };

    const t = (key: string) => key;

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}
