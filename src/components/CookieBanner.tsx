import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCookieContext } from '../context/CookieContext';
import { useLanguage } from '../hooks/useLanguage';

export function CookieBanner() {
    const { consent, isBannerOpen, saveConsent, acceptAll, declineAll } = useCookieContext();
    const { language } = useLanguage();

    const [analyticsChecked, setAnalyticsChecked] = useState(false);
    const [mediaChecked, setMediaChecked] = useState(false);
    const [showCustomize, setShowCustomize] = useState(false);

    useEffect(() => {
        if (isBannerOpen) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setAnalyticsChecked(consent?.analytics ?? false);
            setMediaChecked(consent?.media ?? false);
        }
    }, [isBannerOpen, consent]);

    const privacyPath = language === 'de' ? '/de/privacy' : '/privacy';
    const imprintPath = language === 'de' ? '/de/imprint' : '/imprint';

    const content = {
        en: {
            regionLabel: 'Cookie and privacy settings',
            title: 'Privacy Settings',
            text: 'We use optional services for web analytics (Google Analytics 4) and external media (YouTube, Spotify). You can accept all, decline optional services, or choose per category.',
            acceptAll: 'Accept All',
            declineAll: 'Only Necessary',
            customize: 'Customize',
            saveSelection: 'Save Selection',
            analyticsLabel: 'Analytics (Google Analytics 4)',
            mediaLabel: 'External Media (YouTube, Spotify)',
            privacy: 'Privacy Policy',
            imprint: 'Imprint',
        },
        de: {
            regionLabel: 'Cookie- und Datenschutzeinstellungen',
            title: 'Datenschutzeinstellungen',
            text: 'Wir nutzen optionale Dienste für Webanalyse (Google Analytics 4) und externe Medien (YouTube, Spotify). Sie können alle akzeptieren, optionale Dienste ablehnen oder einzeln auswählen.',
            acceptAll: 'Alle akzeptieren',
            declineAll: 'Nur notwendige',
            customize: 'Anpassen',
            saveSelection: 'Auswahl speichern',
            analyticsLabel: 'Analyse (Google Analytics 4)',
            mediaLabel: 'Externe Medien (YouTube, Spotify)',
            privacy: 'Datenschutz',
            imprint: 'Impressum',
        },
    };

    const t = content[language];

    return (
        <AnimatePresence>
            {isBannerOpen && (
                <motion.div
                    key="cookie-banner"
                    role="region"
                    aria-label={t.regionLabel}
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 80, opacity: 0 }}
                    className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-8 z-50 max-w-lg"
                >
                    <div className="bg-white/95 backdrop-blur-md border border-gray-300 p-6 rounded-2xl shadow-2xl">
                        <h2 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-2">
                            {t.title}
                        </h2>
                        <p className="text-gray-700 text-xs leading-relaxed mb-3">{t.text}</p>

                        <div className="flex gap-4 text-xs mb-4">
                            <Link to={privacyPath} className="text-brand-neon-text underline font-medium">
                                {t.privacy}
                            </Link>
                            <Link to={imprintPath} className="text-brand-neon-text underline font-medium">
                                {t.imprint}
                            </Link>
                        </div>

                        {showCustomize && (
                            <div className="mb-4 p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-2 text-xs text-gray-800">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={analyticsChecked}
                                        onChange={(e) => setAnalyticsChecked(e.target.checked)}
                                        className="rounded border-gray-400"
                                    />
                                    <span>{t.analyticsLabel}</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={mediaChecked}
                                        onChange={(e) => setMediaChecked(e.target.checked)}
                                        className="rounded border-gray-400"
                                    />
                                    <span>{t.mediaLabel}</span>
                                </label>
                            </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                onClick={declineAll}
                                className="flex-1 min-w-[130px] px-4 py-2.5 rounded-xl border-2 border-gray-900 bg-white text-gray-900 text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors cursor-pointer"
                            >
                                {t.declineAll}
                            </button>
                            <button
                                type="button"
                                onClick={acceptAll}
                                className="flex-1 min-w-[130px] px-4 py-2.5 rounded-xl border-2 border-gray-900 bg-gray-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors cursor-pointer"
                            >
                                {t.acceptAll}
                            </button>
                            {showCustomize ? (
                                <button
                                    type="button"
                                    onClick={() =>
                                        saveConsent({ analytics: analyticsChecked, media: mediaChecked })
                                    }
                                    className="w-full px-4 py-2 rounded-xl border border-gray-300 bg-gray-100 text-gray-900 text-xs font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors cursor-pointer"
                                >
                                    {t.saveSelection}
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setShowCustomize(true)}
                                    className="w-full px-4 py-2 rounded-xl text-gray-700 text-xs font-semibold underline hover:text-gray-900 transition-colors cursor-pointer"
                                >
                                    {t.customize}
                                </button>
                            )}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
