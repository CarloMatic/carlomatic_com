import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useCookieContext } from '../context/CookieContext';
import { profile } from '../data/profile';

const XLogo = ({ size = 20 }: { size?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
);

function buildLangPath(pathname: string, target: 'en' | 'de'): string {
    const clean = pathname.replace(/\/+$/, '') || '/';
    const stripped = clean === '/de' || clean.startsWith('/de/') ? clean.replace(/^\/de(?=\/|$)/, '') || '/' : clean;
    if (target === 'de') {
        return stripped === '/' ? '/de' : `/de${stripped}`;
    }
    return stripped;
}

export function Footer({ onOpenSnake }: { onOpenSnake?: () => void }) {
    const currentYear = 2026;
    const { language } = useLanguage();
    const { openSettings } = useCookieContext();
    const { pathname } = useLocation();

    const imprintPath = language === 'de' ? '/de/imprint' : '/imprint';
    const privacyPath = language === 'de' ? '/de/privacy' : '/privacy';
    const enPath = buildLangPath(pathname, 'en');
    const dePath = buildLangPath(pathname, 'de');

    const labels = {
        en: {
            imprint: 'Imprint',
            privacy: 'Privacy',
            cookies: 'Cookies',
            rights: 'All rights reserved.',
            madeWith: 'Built with',
            emailLabel: 'Send email to Carlo Matic',
            contactLead: 'Speaking, angel investing, or Interactive Pioneers:',
        },
        de: {
            imprint: 'Impressum',
            privacy: 'Datenschutz',
            cookies: 'Cookies',
            rights: 'Alle Rechte vorbehalten.',
            madeWith: 'Entwickelt mit',
            emailLabel: 'E-Mail an Carlo Matic senden',
            contactLead: 'Keynotes, Angel-Investments oder Interactive Pioneers:',
        },
    };

    const t = labels[language];

    return (
        <footer id="contact" className="w-full border-t border-gray-200 relative overflow-hidden bg-brand-acc">
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    {/* Brand & Direct Contact */}
                    <div className="text-center md:text-left space-y-2">
                        {onOpenSnake ? (
                            <button
                                type="button"
                                onClick={onOpenSnake}
                                aria-label="Carlo Matic (Play Snake)"
                                className="cursor-pointer hover:opacity-80 transition-opacity text-left"
                            >
                                <p className="text-2xl font-bold tracking-tight text-gray-900">
                                    CARLO <span className="text-brand-neon-text">MATIC</span>
                                </p>
                            </button>
                        ) : (
                            <p className="text-2xl font-bold tracking-tight text-gray-900">
                                CARLO <span className="text-brand-neon-text">MATIC</span>
                            </p>
                        )}
                        <p className="text-xs text-gray-600">
                            {t.contactLead}{' '}
                            <a
                                href={`mailto:${profile.email}`}
                                className="text-brand-neon-text font-semibold underline hover:opacity-80"
                            >
                                {profile.email}
                            </a>
                        </p>
                    </div>

                    {/* Social Links */}
                    <nav aria-label="Social profiles" className="flex gap-3">
                        <SocialLink href={profile.socials.linkedin} icon={Linkedin} label="LinkedIn" />
                        <SocialLink href={profile.socials.instagram} icon={Instagram} label="Instagram" />
                        <SocialLink href={profile.socials.facebook} icon={Facebook} label="Facebook" />
                        <SocialLink href={profile.socials.x} icon={XLogo} label="X (Twitter)" />
                        <SocialLink href={`mailto:${profile.email}`} icon={Mail} label={t.emailLabel} isExternal={false} />
                    </nav>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-sans">
                    <p className="flex flex-wrap items-center justify-center md:justify-start gap-y-1">
                        <span>
                            &copy; {currentYear} {profile.name}. {t.rights}
                        </span>
                        <span className="mx-2" aria-hidden="true">
                            |
                        </span>
                        <Link to={imprintPath} className="hover:text-brand-neon-text transition-colors underline">
                            {t.imprint}
                        </Link>
                        <span className="mx-2" aria-hidden="true">
                            |
                        </span>
                        <Link to={privacyPath} className="hover:text-brand-neon-text transition-colors underline">
                            {t.privacy}
                        </Link>
                        <span className="mx-2" aria-hidden="true">
                            |
                        </span>
                        <button
                            type="button"
                            onClick={openSettings}
                            className="hover:text-brand-neon-text transition-colors underline cursor-pointer"
                        >
                            {t.cookies}
                        </button>
                    </p>

                    {/* Crawlable Language Switch */}
                    <nav aria-label="Language" className="flex gap-2 font-bold text-gray-600">
                        <Link
                            to={enPath}
                            hrefLang="en"
                            className={`transition-colors hover:text-brand-neon-text ${
                                language === 'en' ? 'text-gray-900 underline' : ''
                            }`}
                        >
                            EN
                        </Link>
                        <span aria-hidden="true">|</span>
                        <Link
                            to={dePath}
                            hrefLang="de"
                            className={`transition-colors hover:text-brand-neon-text ${
                                language === 'de' ? 'text-gray-900 underline' : ''
                            }`}
                        >
                            DE
                        </Link>
                    </nav>

                    <p>
                        {t.madeWith}{' '}
                        <a
                            href="https://github.com/manusco/resonance"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-brand-neon-text transition-colors font-medium underline"
                        >
                            Resonance
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({
    href,
    icon: Icon,
    label,
    isExternal = true,
}: {
    href: string;
    icon: React.ElementType;
    label: string;
    isExternal?: boolean;
}) {
    return (
        <a
            href={href}
            {...(isExternal ? { target: '_blank', rel: 'me noopener noreferrer' } : {})}
            className="p-3 rounded-full bg-white border border-gray-300 text-gray-800 hover:text-brand-neon-text hover:border-brand-neon-text transition-colors shadow-xs"
            aria-label={label}
        >
            <Icon size={20} aria-hidden="true" />
        </a>
    );
}
