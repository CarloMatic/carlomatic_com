import { YouTubeEmbed } from './ui/YouTubeEmbed';
import { SpotifyEmbed } from './ui/SpotifyEmbed';
import { featuredVideos, featuredPodcasts } from '../data/media';
import { useLanguage } from '../hooks/useLanguage';

export function VideoGrid() {
    const { language } = useLanguage();

    const labels = {
        en: {
            talksTitle: 'Talks & Interviews',
            talksSubtitle: 'Keynotes, panels, and founder conversations (German)',
            podcastsTitle: 'Podcast Appearances',
            podcastsSubtitle: 'Guest episodes on innovation, leadership, and digital transformation (German)',
        },
        de: {
            talksTitle: 'Vorträge & Interviews',
            talksSubtitle: 'Keynotes, Panels und Gespräche über Gründung, UX und Standortmarke',
            podcastsTitle: 'Podcast-Auftritte',
            podcastsSubtitle: 'Gastfolgen zu Innovation, Unternehmertum und digitaler Transformation',
        },
    };

    const t = labels[language];

    return (
        <section id="media" className="pt-20 pb-24 px-4 w-full max-w-7xl mx-auto relative z-10 space-y-14">
            {/* Videos */}
            <div>
                <div className="mb-8">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">{t.talksTitle}</h2>
                    <p className="text-gray-600 text-sm mt-1">{t.talksSubtitle}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {featuredVideos.map((video) => (
                        <YouTubeEmbed
                            key={video.id}
                            videoId={video.id}
                            title={video.title}
                            channel={video.channel}
                            thumbnailSrc={`${import.meta.env.BASE_URL}images/yt/${video.id}.jpg`}
                        />
                    ))}
                </div>
            </div>

            {/* Podcasts */}
            <div>
                <div className="mb-8">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">{t.podcastsTitle}</h2>
                    <p className="text-gray-600 text-sm mt-1">{t.podcastsSubtitle}</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {featuredPodcasts.map((pod) => (
                        <SpotifyEmbed
                            key={pod.id}
                            episodeId={pod.id}
                            title={pod.title}
                            thumbnailSrc={`${import.meta.env.BASE_URL}images/spotify/${pod.id}.jpg`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
