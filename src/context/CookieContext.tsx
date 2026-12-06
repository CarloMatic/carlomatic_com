import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface ConsentPreferences {
    analytics: boolean;
    media: boolean;
}

interface CookieContextType {
    consent: ConsentPreferences | null;
    mounted: boolean;
    isBannerOpen: boolean;
    analyticsAllowed: boolean;
    mediaAllowed: boolean;
    saveConsent: (prefs: ConsentPreferences) => void;
    acceptAll: () => void;
    declineAll: () => void;
    openSettings: () => void;
    closeSettings: () => void;
}

const STORAGE_KEY = 'cookie_consent';

const CookieContext = createContext<CookieContextType | undefined>(undefined);

function readStoredConsent(): ConsentPreferences | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        if (raw === 'accepted') return { analytics: true, media: true };
        if (raw === 'declined') return { analytics: false, media: false };

        const parsed: unknown = JSON.parse(raw);
        if (
            typeof parsed === 'object' &&
            parsed !== null &&
            'analytics' in parsed &&
            'media' in parsed &&
            typeof (parsed as ConsentPreferences).analytics === 'boolean' &&
            typeof (parsed as ConsentPreferences).media === 'boolean'
        ) {
            return {
                analytics: (parsed as ConsentPreferences).analytics,
                media: (parsed as ConsentPreferences).media,
            };
        }
        return null;
    } catch {
        return null;
    }
}

function writeStoredConsent(prefs: ConsentPreferences): void {
    if (typeof window === 'undefined') return;
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
        // Storage unavailable (private browsing / restricted storage); keep in-memory state.
    }
}

export function CookieProvider({ children }: { children: ReactNode }) {
    const [consent, setConsent] = useState<ConsentPreferences | null>(null);
    const [mounted, setMounted] = useState(false);
    const [settingsOpen, setSettingsOpen] = useState(false);

    useEffect(() => {
        const stored = readStoredConsent();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setConsent(stored);
        setMounted(true);
    }, []);

    const saveConsent = (prefs: ConsentPreferences) => {
        setConsent(prefs);
        setSettingsOpen(false);
        writeStoredConsent(prefs);
    };

    const acceptAll = () => saveConsent({ analytics: true, media: true });
    const declineAll = () => saveConsent({ analytics: false, media: false });
    const openSettings = () => setSettingsOpen(true);
    const closeSettings = () => setSettingsOpen(false);

    const isBannerOpen = mounted && (consent === null || settingsOpen);

    return (
        <CookieContext.Provider
            value={{
                consent,
                mounted,
                isBannerOpen,
                analyticsAllowed: consent?.analytics === true,
                mediaAllowed: consent?.media === true,
                saveConsent,
                acceptAll,
                declineAll,
                openSettings,
                closeSettings,
            }}
        >
            {children}
        </CookieContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCookieContext() {
    const context = useContext(CookieContext);
    if (!context) {
        throw new Error('useCookieContext must be used within a CookieProvider');
    }
    return context;
}
