import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useCookieContext } from '../../context/CookieContext';
import { useLanguage } from '../../hooks/useLanguage';

interface SpotifyEmbedProps {
    episodeId: string;
    title: string;
    className?: string;
    thumbnailSrc: string;
}

export function SpotifyEmbed({ episodeId, title, className = '', thumbnailSrc }: SpotifyEmbedProps) {
    const { mediaAllowed } = useCookieContext();
    const { language } = useLanguage();
    const [enabledLocally, setEnabledLocally] = useState(false);

    const allowed = mediaAllowed || enabledLocally;
    const episodeUrl = `https://open.spotify.com/episode/${episodeId}`;

    const content = {
        en: {
            enable: 'Load Spotify Player',
            openExternal: 'Spotify',
        },
        de: {
            enable: 'Spotify-Player laden',
            openExternal: 'Spotify',
        },
    };

    if (allowed) {
        return (
            <div
                className={`h-[154px] w-full rounded-3xl overflow-hidden border border-gray-200 bg-black ${className}`}
            >
                <iframe
                    title={title}
                    style={{ borderRadius: '12px' }}
                    src={`https://open.spotify.com/embed/episode/${episodeId}?utm_source=generator&theme=0`}
                    width="100%"
                    height="152"
                    allowFullScreen
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="w-full h-full border-0"
                />
            </div>
        );
    }

    return (
        <article
            className={`group relative h-[154px] w-full rounded-3xl overflow-hidden border border-gray-200 bg-black ${className}`}
        >
            <img
                src={thumbnailSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                width="300"
                height="300"
                className="absolute inset-0 w-full h-full object-cover opacity-35 blur-xl scale-110"
            />

            <div className="relative z-10 h-full flex items-center p-4 gap-4">
                <img
                    src={thumbnailSrc}
                    alt={title}
                    className="h-full aspect-square w-auto rounded-xl shadow-lg group-hover:scale-105 grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 object-cover"
                    loading="lazy"
                    decoding="async"
                    width="150"
                    height="150"
                />

                <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-1">
                    <h3 className="text-white font-bold text-sm line-clamp-2 leading-snug">{title}</h3>

                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setEnabledLocally(true)}
                            aria-label={`${content[language].enable}: ${title}`}
                            className="inline-flex items-center gap-2 bg-white/15 hover:bg-brand-neon text-white px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                            <span>{content[language].enable}</span>
                        </button>

                        <a
                            href={episodeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${title} (${content[language].openExternal})`}
                            className="inline-flex items-center gap-1 text-white/85 hover:text-white underline text-[11px]"
                        >
                            {content[language].openExternal}
                            <ExternalLink size={12} aria-hidden="true" />
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
}
