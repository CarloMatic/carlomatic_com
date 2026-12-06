import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { useLanguage } from '../hooks/useLanguage';
import { routeMeta } from '../data/profile';

export function NotFound() {
    const { language } = useLanguage();
    const meta = routeMeta.notFound[language];
    const homePath = language === 'de' ? '/de' : '/';

    return (
        <>
            <main className="w-full min-h-[70vh] bg-brand-acc text-gray-900 flex items-center justify-center px-4 py-20">
                <SEO title={meta.title} description={meta.description} ogType="website" noindex />
                <div className="forma-panel rounded-3xl p-10 md:p-14 max-w-xl w-full text-center space-y-5 border border-gray-200">
                    <p className="font-mono text-xs uppercase tracking-widest text-brand-neon-text font-bold">404</p>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                        {language === 'de' ? 'Seite nicht gefunden' : 'Page Not Found'}
                    </h1>
                    <p className="text-gray-600 text-sm">
                        {language === 'de'
                            ? 'Die angeforderte Adresse existiert nicht oder wurde verschoben.'
                            : 'The requested page does not exist or has been moved.'}
                    </p>
                    <div className="pt-2">
                        <Link
                            to={homePath}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                        >
                            <ArrowLeft size={15} aria-hidden="true" />
                            {language === 'de' ? 'Zur Startseite' : 'Back to Home'}
                        </Link>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
