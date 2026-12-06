import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ParticleBackground } from '../components/ParticleBackground';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { useLanguage } from '../hooks/useLanguage';
import { profile, routeMeta } from '../data/profile';

export function Privacy() {
    const { language } = useLanguage();
    const homePath = language === 'de' ? '/de' : '/';
    const meta = routeMeta.privacy[language];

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
                        <ArrowLeft size={16} aria-hidden="true" />{' '}
                        {language === 'de' ? 'Zurück zur Startseite' : 'Back to Home'}
                    </Link>

                    <div className="forma-panel p-8 md:p-16 rounded-3xl border border-gray-200">
                        <h1 className="text-4xl font-bold mb-2 uppercase">
                            {language === 'de' ? 'Datenschutzerklärung' : 'Privacy Policy'}
                        </h1>
                        <p className="text-xs text-gray-500 mb-8 font-mono">
                            {language === 'de' ? 'Stand: Dezember 2026' : 'Last updated: December 2026'}
                        </p>

                        {language === 'de' ? <GermanPrivacyContent /> : <EnglishPrivacyContent />}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

function GermanPrivacyContent() {
    return (
        <div className="space-y-8 text-gray-700 leading-relaxed">
            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">1. Verantwortlicher</h2>
                <p>
                    Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung
                    (DSGVO) ist:
                </p>
                <p className="mt-2">
                    <strong>{profile.name}</strong>
                    <br />
                    {profile.address.company}
                    <br />
                    {profile.address.street}
                    <br />
                    {profile.address.postalCode} {profile.address.city}, Deutschland
                    <br />
                    Telefon:{' '}
                    <a
                        href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                        className="text-brand-neon-text underline"
                    >
                        {profile.phone}
                    </a>
                    <br />
                    E-Mail:{' '}
                    <a href={`mailto:${profile.email}`} className="text-brand-neon-text underline">
                        {profile.email}
                    </a>
                </p>
                <p className="mt-2 text-sm text-gray-600">
                    Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte
                    eine SSL- bzw. TLS-Verschlüsselung. Schriftarten (Inter, Space Grotesk) werden lokal von dieser
                    Domain ausgeliefert; es erfolgt keine Verbindung zu Google Fonts Servern.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">2. Hosting, CDN &amp; DNS</h2>
                <p>
                    <strong>GitHub Pages (Hosting):</strong> Diese Website wird bei GitHub Inc., 88 Colin P Kelly Jr
                    St, San Francisco, CA 94107, USA gehostet. Beim Aufruf der Website erfasst GitHub technisch
                    erforderliche Server-Logfiles (z. B. IP-Adresse, Zeitpunkt, aufgerufene URL, User-Agent).
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und
                    zuverlässigen Bereitstellung). GitHub ist nach dem EU-US Data Privacy Framework (DPF) zertifiziert;
                    ergänzend gelten Standardvertragsklauseln (SCC). Weitere Informationen:{' '}
                    <a
                        href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        GitHub Privacy Statement
                    </a>
                    .
                </p>
                <p className="mt-3">
                    <strong>Cloudflare (CDN, Reverse Proxy &amp; DNS):</strong> Zur sicheren und schnellen Auslieferung
                    (Content Delivery Network, DDoS-Schutz, TLS-Verschlüsselung, Caching und DNS) wird der Datenverkehr
                    über die Infrastruktur von Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA geleitet.
                    Dabei verarbeitet Cloudflare technisch erforderliche Verbindungsdaten (z. B. IP-Adresse,
                    Zeitstempel, HTTP-Header, Sicherheitssignale) auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO
                    (berechtigtes Interesse an Sicherheit, Verfügbarkeit und Performance). Cloudflare ist nach dem
                    EU-US Data Privacy Framework (DPF) zertifiziert; ergänzend gelten Standardvertragsklauseln (SCC).
                    Weitere Informationen:{' '}
                    <a
                        href="https://www.cloudflare.com/privacypolicy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        Cloudflare Privacy Policy
                    </a>
                    .
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">3. Einwilligungsverwaltung &amp; Local Storage</h2>
                <p>
                    Zur Speicherung Ihrer Datenschutz-Auswahl speichern wir den gewählten Einwilligungsstatus lokal im{' '}
                    <code>localStorage</code> Ihres Browsers (Schlüssel: <code>cookie_consent</code>). Dies ist gemäß
                    § 25 Abs. 2 Nr. 2 TDDDG sowie Art. 6 Abs. 1 lit. c und f DSGVO erforderlich, um Ihre Entscheidung
                    nachzuweisen und zu respektieren. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
                    über den Link „Cookies“ im Footer ändern oder widerrufen.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">4. Analyse &amp; Tracking (Google Analytics 4)</h2>
                <p>
                    Sofern Sie im Cookie-Banner ausdrücklich in die Kategorie „Analyse“ einwilligen (Art. 6 Abs. 1
                    lit. a DSGVO, § 25 Abs. 1 TDDDG), nutzt diese Website Google Analytics 4 der Google Ireland
                    Limited, Gordon House, Barrow Street, Dublin 4, Irland. Google Analytics 4 protokolliert und
                    speichert bei Zugriffen aus der EU keine vollständigen IP-Adressen; die Verarbeitung findet zunächst
                    auf EU-Servern statt. Eine Datenübermittlung an die Google LLC in den USA kann erfolgen (EU-US Data
                    Privacy Framework). Die Daten werden entsprechend den GA4-Standardfristen (bis zu 14 Monate)
                    gespeichert. Bei einem Widerruf Ihrer Einwilligung wird Google Analytics sofort deaktiviert und
                    gesetzte Analyse-Cookies (<code>_ga*</code>) werden gelöscht. Weitere Informationen:{' '}
                    <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        Google Datenschutzerklärung
                    </a>
                    .
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">5. Eingebettete Medien (YouTube &amp; Spotify)</h2>
                <p>
                    Externe Medien sind standardmäßig blockiert und werden erst geladen, nachdem Sie ausdrücklich in
                    externe Medien einwilligen oder ein einzelnes Element per Klick aktivieren (Art. 6 Abs. 1 lit. a
                    DSGVO, § 25 Abs. 1 TDDDG). Vorschaubilder werden lokal ausgeliefert.
                </p>
                <p className="mt-3">
                    <strong>YouTube:</strong> Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street,
                    Dublin 4, Irland. Wir nutzen YouTube im erweiterten Datenschutzmodus (
                    <code>youtube-nocookie.com</code>). Erst nach Aktivierung werden IP-Adresse und Nutzungsdaten an
                    YouTube/Google übertragen (EU-US DPF).
                </p>
                <p className="mt-3">
                    <strong>Spotify:</strong> Anbieter ist die Spotify AB, Regeringsgatan 19, SE-111 53 Stockholm,
                    Schweden. Erst nach Aktivierung baut Ihr Browser eine Verbindung zu <code>open.spotify.com</code>{' '}
                    auf, wobei IP-Adresse, Gerätedaten und ggf. bestehende Spotify-Login-Cookies verarbeitet werden.
                    Weitere Informationen:{' '}
                    <a
                        href="https://www.spotify.com/de/legal/privacy-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        Spotify Datenschutzrichtlinie
                    </a>
                    .
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">6. Kontaktaufnahme &amp; Social-Media-Links</h2>
                <p>
                    Wenn Sie uns per E-Mail oder Telefon kontaktieren, werden Ihre Angaben zur Bearbeitung der Anfrage
                    gespeichert (Art. 6 Abs. 1 lit. b oder lit. f DSGVO) und gelöscht, sobald sie nicht mehr
                    erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Die Social-Media-Icons
                    (LinkedIn, X, Instagram, Facebook) sind reine externe Links; ohne Klick werden keine Daten an diese
                    Plattformen übertragen.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">7. Ihre Rechte als betroffene Person</h2>
                <p>Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                    <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                    <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                    <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                    <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                    <li>
                        <strong>Recht auf Widerspruch (Art. 21 DSGVO)</strong> gegen Verarbeitungen auf Grundlage von
                        Art. 6 Abs. 1 lit. f DSGVO aus Gründen, die sich aus Ihrer besonderen Situation ergeben
                    </li>
                    <li>
                        Recht auf jederzeitigen Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO) mit Wirkung
                        für die Zukunft
                    </li>
                </ul>
                <p className="mt-3">
                    <strong>Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO):</strong> Sie haben das Recht,
                    sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig am Sitz des Verantwortlichen
                    ist die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW),
                    Kavalleriestraße 2-4, 40213 Düsseldorf (
                    <a
                        href="https://www.ldi.nrw.de/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        www.ldi.nrw.de
                    </a>
                    ).
                </p>
            </section>
        </div>
    );
}

function EnglishPrivacyContent() {
    return (
        <div className="space-y-8 text-gray-700 leading-relaxed">
            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">1. Controller</h2>
                <p>The controller responsible for data processing on this website under the GDPR is:</p>
                <p className="mt-2">
                    <strong>{profile.name}</strong>
                    <br />
                    {profile.address.company}
                    <br />
                    {profile.address.street}
                    <br />
                    {profile.address.postalCode} {profile.address.city}, Germany
                    <br />
                    Phone:{' '}
                    <a
                        href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                        className="text-brand-neon-text underline"
                    >
                        {profile.phone}
                    </a>
                    <br />
                    Email:{' '}
                    <a href={`mailto:${profile.email}`} className="text-brand-neon-text underline">
                        {profile.email}
                    </a>
                </p>
                <p className="mt-2 text-sm text-gray-600">
                    This site uses SSL/TLS encryption for all connections. Web fonts (Inter, Space Grotesk) are
                    self-hosted directly from this domain; no connection is made to Google Fonts servers.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">2. Hosting, CDN &amp; DNS</h2>
                <p>
                    <strong>GitHub Pages (Hosting):</strong> This website is hosted by GitHub Inc., 88 Colin P Kelly Jr
                    St, San Francisco, CA 94107, USA. GitHub collects technically necessary server log data (such as IP
                    address, timestamp, requested URL, user agent) based on Art. 6(1)(f) GDPR (legitimate interest in
                    secure and reliable operation). GitHub is certified under the EU-US Data Privacy Framework (DPF),
                    supplemented by Standard Contractual Clauses (SCCs). Details:{' '}
                    <a
                        href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        GitHub Privacy Statement
                    </a>
                    .
                </p>
                <p className="mt-3">
                    <strong>Cloudflare (CDN, Reverse Proxy &amp; DNS):</strong> For fast and secure delivery (Content
                    Delivery Network, DDoS protection, TLS encryption, caching, and DNS), web traffic is routed through
                    Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Cloudflare processes technically
                    necessary connection metadata (such as IP address, timestamp, HTTP headers, security signals) under
                    Art. 6(1)(f) GDPR (legitimate interest in security, availability, and performance). Cloudflare
                    participates in the EU-US Data Privacy Framework (DPF), supplemented by Standard Contractual Clauses
                    (SCCs). Details:{' '}
                    <a
                        href="https://www.cloudflare.com/privacypolicy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        Cloudflare Privacy Policy
                    </a>
                    .
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">3. Consent Management &amp; Local Storage</h2>
                <p>
                    To remember your privacy preferences, we store your consent selection locally in your browser&apos;s{' '}
                    <code>localStorage</code> (key: <code>cookie_consent</code>). This is technically necessary under §
                    25(2) Nr. 2 TDDDG and Art. 6(1)(c) and (f) GDPR to document and respect your choice. You can change
                    or withdraw your consent at any time via the &ldquo;Cookies&rdquo; link in the footer.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">4. Analytics (Google Analytics 4)</h2>
                <p>
                    Only if you explicitly consent to the &ldquo;Analytics&rdquo; category (Art. 6(1)(a) GDPR, § 25(1)
                    TDDDG), this website uses Google Analytics 4 provided by Google Ireland Limited, Gordon House,
                    Barrow Street, Dublin 4, Ireland. For EU visitors, GA4 drops full IP addresses on EU servers before
                    logging. Data may be transferred to Google LLC in the USA under the EU-US Data Privacy Framework
                    and retained per GA4 defaults (up to 14 months). Withdrawing consent immediately disables GA4 and
                    clears analytics cookies (<code>_ga*</code>). Details:{' '}
                    <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        Google Privacy Policy
                    </a>
                    .
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">5. Embedded Media (YouTube &amp; Spotify)</h2>
                <p>
                    External media embeds are blocked by default and load only after you consent to external media or
                    activate an individual item by clicking it (Art. 6(1)(a) GDPR, § 25(1) TDDDG). Preview thumbnails
                    are served locally from this domain.
                </p>
                <p className="mt-3">
                    <strong>YouTube:</strong> Operated by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
                    Ireland. We use YouTube&apos;s privacy-enhanced mode (<code>youtube-nocookie.com</code>). Only upon
                    activation are IP address and usage data transmitted to YouTube/Google (EU-US DPF).
                </p>
                <p className="mt-3">
                    <strong>Spotify:</strong> Operated by Spotify AB, Regeringsgatan 19, SE-111 53 Stockholm, Sweden.
                    Only upon activation does your browser connect to <code>open.spotify.com</code>, processing your IP
                    address, device metadata, and any active Spotify session cookies. Details:{' '}
                    <a
                        href="https://www.spotify.com/legal/privacy-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        Spotify Privacy Policy
                    </a>
                    .
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">6. Direct Inquiries &amp; Social Links</h2>
                <p>
                    If you contact us by email or phone, we process your message to handle your inquiry (Art. 6(1)(b) or
                    (f) GDPR) and delete it once resolved unless statutory retention obligations apply. Social media
                    icons (LinkedIn, X, Instagram, Facebook) are plain outbound links; no data is sent to those
                    platforms unless you click them.
                </p>
            </section>

            <section>
                <h2 className="text-xl font-bold text-gray-900 mb-2">7. Your GDPR Rights</h2>
                <p>Under the GDPR, you have the following rights regarding your personal data:</p>
                <ul className="list-disc pl-6 mt-2 space-y-1">
                    <li>Right of access (Art. 15 GDPR)</li>
                    <li>Right to rectification (Art. 16 GDPR)</li>
                    <li>Right to erasure (Art. 17 GDPR)</li>
                    <li>Right to restriction of processing (Art. 18 GDPR)</li>
                    <li>Right to data portability (Art. 20 GDPR)</li>
                    <li>
                        <strong>Right to object (Art. 21 GDPR)</strong> to processing based on Art. 6(1)(f) GDPR on
                        grounds relating to your particular situation
                    </li>
                    <li>Right to withdraw consent at any time (Art. 7(3) GDPR) with effect for the future</li>
                </ul>
                <p className="mt-3">
                    <strong>Right to lodge a complaint (Art. 77 GDPR):</strong> You may lodge a complaint with a
                    supervisory authority. The competent authority for Aachen is the State Commissioner for Data
                    Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW), Kavalleriestraße 2-4,
                    40213 Düsseldorf, Germany (
                    <a
                        href="https://www.ldi.nrw.de/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-neon-text underline"
                    >
                        www.ldi.nrw.de
                    </a>
                    ).
                </p>
            </section>
        </div>
    );
}
