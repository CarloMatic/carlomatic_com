import { useState } from 'react';
import { Podcast, ArrowUpRight, Mail, User } from 'lucide-react';
import { ParticleBackground } from './ParticleBackground';
import { useLanguage } from '../hooks/useLanguage';
import { AboutModal } from './AboutModal';
import { profile } from '../data/profile';

interface HeroProps {
    onOpenSnake?: () => void;
}

export function Hero({ onOpenSnake }: HeroProps = {}) {
    const { language } = useLanguage();
    const [isAboutOpen, setIsAboutOpen] = useState(false);

    const content = {
        en: {
            digitalInnovator: 'Digital Innovator',
            designingFuture: "Who said it can't be done?",
            nerdShow: 'Podcast',
            nerdDesc: 'Deep Dives in AI, Crypto, Chips & Global Markets',
            ceoFounder: 'CEO & Founder',
            coFounder: 'Co-Founder',
            initiator: 'Initiator & Chairman',
            angelInvestor: 'Angel Investor',
            experience: '+30 years experience',
            geek: 'Geek',
            efoil: 'e-foiler, LEICAner, Thailand-Fan',
            basedIn: 'BASED IN AACHEN, GERMANY',
            ipSuffix: ' - The award-winning digital brand studio',
            prSuffix: ' Advertising Agency',
            contactCta: 'Contact & Inquiries',
            linkedinCta: 'LinkedIn',
            aboutCta: 'About Carlo',
            openBioLabel: 'Read full biography about Carlo Matic',
        },
        de: {
            digitalInnovator: 'Digitaler Innovator',
            designingFuture: 'Wer hat gesagt, das geht nicht?',
            nerdShow: 'Podcast',
            nerdDesc: 'Deep Dives in KI, Krypto, Chips & Globale Märkte',
            ceoFounder: 'CEO & Gründer',
            coFounder: 'Co-Founder',
            initiator: 'Initiator & Vorstandsvorsitzender',
            angelInvestor: 'Angel Investor',
            experience: '+30 Jahre Erfahrung',
            geek: 'Geek',
            efoil: 'e-foiler, LEICAner, Thailand-Fan',
            basedIn: 'HOMEBASE: AACHEN, DEUTSCHLAND',
            ipSuffix: ' - Das preisgekrönte digitale Brandstudio',
            prSuffix: ' Werbeagentur',
            contactCta: 'Kontakt & Anfragen',
            linkedinCta: 'LinkedIn',
            aboutCta: 'Über Carlo',
            openBioLabel: 'Vollständige Biografie über Carlo Matic öffnen',
        },
    };

    const t = content[language];

    return (
        <section className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-brand-acc">
            <ParticleBackground />
            <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

            <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-6 h-auto z-10">
                {/* 1. Identity Card (Full Width Header) */}
                <div className="md:col-span-2 forma-panel rounded-3xl relative border border-gray-200 overflow-hidden min-h-[420px]">
                    <img
                        src={`${import.meta.env.BASE_URL}carlo-matic-ceo-interactive-pioneers-profile.webp`}
                        alt="Carlo Matic - Digital Innovator, CEO Interactive Pioneers & Angel Investor"
                        className="absolute inset-0 z-0 w-full h-full object-cover object-[center_30%]"
                        fetchPriority="high"
                        loading="eager"
                        width="1870"
                        height="1051"
                    />
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    <div className="relative z-20 p-5 md:p-8 flex flex-col justify-end h-full items-start w-full gap-4">
                        <div className="bg-black/35 backdrop-blur-md p-5 rounded-2xl border border-white/15 w-fit md:max-w-xl">
                            <p className="text-base md:text-lg font-light text-white/95 tracking-wide mb-1 leading-none uppercase">
                                {t.digitalInnovator}
                            </p>
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase whitespace-nowrap leading-none">
                                Carlo <span className="text-brand-neon">Matic</span>
                            </h1>
                            <p className="mt-3 text-white/90 font-mono text-xs uppercase tracking-widest">
                                {t.designingFuture}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition-colors shadow-sm"
                            >
                                <Mail size={15} aria-hidden="true" />
                                {t.contactCta}
                            </a>
                            <a
                                href={profile.socials.linkedin}
                                target="_blank"
                                rel="me noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-wider hover:bg-black/80 transition-colors"
                            >
                                {t.linkedinCta}
                                <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                            <button
                                type="button"
                                onClick={() => setIsAboutOpen(true)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/30 text-white text-xs font-bold uppercase tracking-wider hover:bg-black/80 transition-colors cursor-pointer"
                            >
                                <User size={15} aria-hidden="true" />
                                {t.aboutCta}
                            </button>
                            {onOpenSnake && (
                                <button
                                    type="button"
                                    onClick={onOpenSnake}
                                    aria-label="Play Snake Easter Egg"
                                    title="Snake 3310"
                                    className="px-3 py-2.5 rounded-xl bg-black/45 backdrop-blur-md border border-white/20 text-white/80 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
                                >
                                    3310
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* 2. Bio Card (1/2) */}
                <div className="md:col-span-1 forma-panel rounded-3xl p-8 flex flex-col justify-between items-start group border border-gray-200 bg-white min-h-[300px] relative">
                    <div className="w-full flex items-center justify-between gap-4">
                        <img
                            src={`${import.meta.env.BASE_URL}interactive-pioneers-logo-black.webp`}
                            alt="Interactive Pioneers - Digital Brand Studio Logo"
                            className="h-8 w-auto opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                            width="185"
                            height="48"
                            decoding="async"
                        />
                        <button
                            type="button"
                            onClick={() => setIsAboutOpen(true)}
                            aria-label={t.openBioLabel}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-neon-text hover:underline cursor-pointer"
                        >
                            <span>{t.aboutCta}</span>
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </button>
                    </div>

                    <div className="mt-4">
                        <ul className="text-gray-600 leading-relaxed text-sm space-y-1.5">
                            <li>
                                <span className="text-gray-900 font-bold">{t.ceoFounder}</span>{' '}
                                <a
                                    href="https://interactive-pioneers.de"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline decoration-gray-300 hover:decoration-brand-neon-text hover:text-gray-900"
                                >
                                    Interactive Pioneers
                                </a>
                                {t.ipSuffix}
                            </li>
                            <li>
                                <span className="text-gray-900 font-bold">{t.coFounder}</span>{' '}
                                <a
                                    href="https://power-radach.de"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline decoration-gray-300 hover:decoration-brand-neon-text hover:text-gray-900"
                                >
                                    POWER+RADACH
                                </a>
                                {t.prSuffix}
                            </li>
                            <li>
                                <span className="text-gray-900 font-bold">{t.initiator}</span>{' '}
                                <a
                                    href="https://www.aachenohnelimits.de/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline decoration-gray-300 hover:decoration-brand-neon-text hover:text-gray-900"
                                >
                                    Place Branding Aachen e.V.
                                </a>
                            </li>
                            <li>
                                <span className="text-gray-900 font-bold">{t.angelInvestor}</span> {t.experience}
                            </li>
                            <li>
                                <span className="text-gray-900 font-bold">{t.geek}</span> &amp; {t.efoil}
                            </li>
                        </ul>
                    </div>

                    <div className="mt-auto pt-4 w-full flex justify-between items-center border-t border-gray-100">
                        <span className="text-xs text-gray-600 font-medium tracking-wide">{t.basedIn}</span>
                    </div>
                </div>

                {/* 3. Nerd Show (1/2) */}
                <a
                    href="https://www.dienerdshow.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block md:col-span-1 forma-panel rounded-3xl relative border border-gray-200 cursor-pointer group/nerd overflow-hidden min-h-[300px]"
                >
                    <img
                        src={`${import.meta.env.BASE_URL}die-nerd-show-podcast-cover-carlo-matic.webp`}
                        alt="Die Nerd Show - Podcast Cover with Carlo Matic"
                        className="absolute inset-0 z-0 w-full h-full object-cover transition-transform duration-700 group-hover/nerd:scale-105"
                        loading="eager"
                        decoding="async"
                        width="1982"
                        height="1100"
                    />
                    <div className="absolute inset-0 z-10 bg-white/82 group-hover/nerd:bg-white/75 transition-colors duration-300" />

                    <div className="relative z-20 p-8 flex flex-col justify-between h-full bg-transparent">
                        <div className="flex justify-between items-start">
                            <span className="font-mono text-xs text-brand-neon-text uppercase font-bold tracking-wider">
                                {t.nerdShow}
                            </span>
                            <Podcast
                                className="w-6 h-6 text-gray-600 group-hover/nerd:text-brand-neon-text transition-colors"
                                aria-hidden="true"
                            />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-1 group-hover/nerd:text-brand-neon-text transition-colors leading-none">
                                Die Nerd Show
                            </h2>
                            <p className="text-gray-700 text-sm leading-tight mt-2">{t.nerdDesc}</p>
                        </div>
                    </div>
                </a>
            </div>
        </section>
    );
}
