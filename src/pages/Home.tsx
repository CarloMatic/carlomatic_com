import { Suspense, lazy, useState } from 'react';
import { Hero } from '../components/Hero';
import { BentoGrid } from '../components/BentoGrid';
import { VideoGrid } from '../components/VideoGrid';
import { Footer } from '../components/Footer';
import { SEO } from '../components/SEO';
import { useLanguage } from '../hooks/useLanguage';
import { profile, routeMeta } from '../data/profile';

const SnakeGame = lazy(() =>
    import('../components/games/SnakeGame').then((module) => ({ default: module.SnakeGame }))
);

export function Home() {
    const { language } = useLanguage();
    const [isSnakeOpen, setIsSnakeOpen] = useState(false);

    const meta = routeMeta.home[language];
    const about = profile.about[language];

    return (
        <>
            <SEO title={meta.title} description={meta.description} ogType="profile" />

            {isSnakeOpen && (
                <Suspense
                    fallback={
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm text-white">
                            Loading...
                        </div>
                    }
                >
                    <SnakeGame onClose={() => setIsSnakeOpen(false)} />
                </Suspense>
            )}

            <main className="w-full min-h-screen bg-brand-dark text-gray-900 selection:bg-brand-neon selection:text-white">
                <Hero onOpenSnake={() => setIsSnakeOpen(true)} />

                {/* Visible semantic biography shared identically between SSR and client */}
                <section id="about" className="pt-16 px-4 w-full max-w-7xl mx-auto relative z-10">
                    <div className="forma-panel rounded-3xl p-8 md:p-10 border border-gray-200 bg-white">
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 mb-4">
                            {about.title}
                        </h2>
                        <div className="space-y-3 text-gray-700 leading-relaxed max-w-4xl">
                            {about.paragraphs.map((paragraph, index) => (
                                <p key={index} className={index === 0 ? 'font-semibold text-gray-900 text-lg' : ''}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </div>
                </section>

                <BentoGrid />
                <VideoGrid />
            </main>
            <Footer onOpenSnake={() => setIsSnakeOpen(true)} />
        </>
    );
}
