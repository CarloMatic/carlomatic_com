import type { Language } from '../context/LanguageContextDefinition';

export const SITE_ORIGIN = 'https://carlomatic.com';

export const profile = {
    name: 'Carlo Matic',
    givenName: 'Carlo',
    familyName: 'Matic',
    email: 'cm@interactive-pioneers.de',
    phone: '+49 241 918801',
    address: {
        company: 'c/o Interactive Pioneers GmbH',
        street: 'Belvedereallee 5',
        postalCode: '52070',
        city: 'Aachen',
        countryCode: 'DE',
        country: {
            en: 'Germany',
            de: 'Deutschland',
        },
    },
    socials: {
        linkedin: 'https://www.linkedin.com/in/carlomatic/',
        x: 'https://x.com/carlo_matic',
        instagram: 'https://www.instagram.com/carlomatic/',
        facebook: 'https://www.facebook.com/carlo.matic78',
    },
    about: {
        en: {
            title: 'About Carlo Matic',
            paragraphs: [
                'Geek at heart, networker by passion.',
                "For three decades, I have been turning 'crazy ideas' into Red Dot award-winning realities. I live at the intersection of bits, branding, and business strategy. As CEO of Interactive Pioneers, I help ambitious brands stand out through innovation.",
                "When I'm not deep-diving into AI or crypto on the Nerd Show, you'll find me e-foiling or traveling the world with my Leica.",
                "Let's make waves together.",
            ],
        },
        de: {
            title: 'Über Carlo Matic',
            paragraphs: [
                'Geek im Herzen, Networker aus Leidenschaft.',
                "Seit drei Jahrzehnten verwandle ich 'verrückte Ideen' in Red-Dot-prämierte Realitäten. Ich lebe an der Schnittstelle von Bits, Branding und Business-Strategie. Als CEO von Interactive Pioneers helfe ich ambitionierten Marken, mit Innovationen herauszustechen.",
                'Wenn ich nicht gerade in der Nerd Show in KI oder Krypto eintauche, findest du mich beim E-Foilen oder in der Welt unterwegs mit meiner Leica.',
                'Lass uns gemeinsam Wellen schlagen.',
            ],
        },
    },
} as const;

export type RouteKey = 'home' | 'imprint' | 'privacy' | 'notFound';

export const routeMeta: Record<RouteKey, Record<Language, { title: string; description: string }>> = {
    home: {
        en: {
            title: 'Carlo Matic | Digital Innovator & Future Tech Strategist',
            description:
                'Digital Innovator, CEO of Interactive Pioneers & Angel Investor. Shaping the future of Interaction, AI & Brands. Host of Die Nerd Show.',
        },
        de: {
            title: 'Carlo Matic | Digitaler Innovator & Future Tech Strategist',
            description:
                'Digitaler Innovator, CEO von Interactive Pioneers & Angel Investor. Die Zukunft von Interaktion, KI & Marken gestalten. Host von Die Nerd Show.',
        },
    },
    imprint: {
        en: {
            title: 'Imprint | Carlo Matic',
            description:
                'Legal notice (Impressum) and contact details for Carlo Matic, Belvedereallee 5, 52070 Aachen, Germany.',
        },
        de: {
            title: 'Impressum | Carlo Matic',
            description:
                'Impressum und Kontaktdaten von Carlo Matic, Belvedereallee 5, 52070 Aachen, Deutschland.',
        },
    },
    privacy: {
        en: {
            title: 'Privacy Policy | Carlo Matic',
            description:
                'Privacy Policy (Datenschutzerklärung) for carlomatic.com regarding hosting, analytics, external media, and GDPR rights.',
        },
        de: {
            title: 'Datenschutzerklärung | Carlo Matic',
            description:
                'Datenschutzerklärung für carlomatic.com zu Hosting, Analyse, externen Medien und Betroffenenrechten nach DSGVO.',
        },
    },
    notFound: {
        en: {
            title: 'Page Not Found | Carlo Matic',
            description: 'The requested page on carlomatic.com could not be found.',
        },
        de: {
            title: 'Seite nicht gefunden | Carlo Matic',
            description: 'Die angeforderte Seite auf carlomatic.com wurde nicht gefunden.',
        },
    },
};
