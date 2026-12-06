import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ParticleBackground } from '../components/ParticleBackground';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { useLanguage } from '../hooks/useLanguage';
import { profile, routeMeta } from '../data/profile';

export function Imprint() {
    const { language } = useLanguage();
    const homePath = language === 'de' ? '/de' : '/';

    const content = {
        en: {
            title: 'Imprint',
            backLabel: 'Back to Home',
            ddgTitle: 'Information according to § 5 DDG',
            contactTitle: 'Contact',
            phoneLabel: 'Phone',
            emailLabel: 'Email',
            mstvTitle: 'Responsible for content according to § 18 Abs. 2 MStV',
            disclaimerTitle: 'Liability for External Links',
            disclaimerText:
                'Despite careful content control, we assume no liability for the content of external links. The operators of the linked pages are solely responsible for their content.',
        },
        de: {
            title: 'Impressum',
            backLabel: 'Zurück zur Startseite',
            ddgTitle: 'Angaben gemäß § 5 DDG',
            contactTitle: 'Kontakt',
            phoneLabel: 'Telefon',
            emailLabel: 'E-Mail',
            mstvTitle: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
            disclaimerTitle: 'Haftung für externe Links',
            disclaimerText:
                'Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.',
        },
    };

    const t = content[language];
    const meta = routeMeta.imprint[language];

    return (
        <>
            <main className="w-full min-h-screen bg-brand-acc text-gray-900 relative">
                <SEO title={meta.title} description={meta.description} ogType="website" />
                <ParticleBackground />

                <div className="max-w-4xl mx-auto px-4 py-16 relative z-10">
                    <Link
                        to={homePath}
                        className="inline-flex items-center gap-2 text-gray-600 hover:text-brand-neon-text transition-colors mb-12 uppercase tracking-widest text-xs font-bold"
                    >
                        <ArrowLeft size={16} aria-hidden="true" /> {t.backLabel}
                    </Link>

                    <div className="forma-panel p-8 md:p-16 rounded-3xl border border-gray-200">
                        <h1 className="text-4xl font-bold mb-8 uppercase">{t.title}</h1>

                        <div className="space-y-8 text-gray-700 leading-relaxed">
                            <section>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{t.ddgTitle}</h2>
                                <p>
                                    {profile.name}
                                    <br />
                                    {profile.address.company}
                                    <br />
                                    {profile.address.street}
                                    <br />
                                    {profile.address.postalCode} {profile.address.city}
                                    <br />
                                    {profile.address.country[language]}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{t.contactTitle}</h2>
                                <p>
                                    {t.phoneLabel}:{' '}
                                    <a
                                        href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                                        className="text-brand-neon-text underline hover:opacity-80"
                                    >
                                        {profile.phone}
                                    </a>
                                    <br />
                                    {t.emailLabel}:{' '}
                                    <a
                                        href={`mailto:${profile.email}`}
                                        className="text-brand-neon-text underline hover:opacity-80"
                                    >
                                        {profile.email}
                                    </a>
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{t.mstvTitle}</h2>
                                <p>
                                    {profile.name}
                                    <br />
                                    {profile.address.street}
                                    <br />
                                    {profile.address.postalCode} {profile.address.city}
                                    <br />
                                    {profile.address.country[language]}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">{t.disclaimerTitle}</h2>
                                <p className="text-sm text-gray-600">{t.disclaimerText}</p>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
