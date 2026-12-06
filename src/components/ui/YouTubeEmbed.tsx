import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useCookieContext } from '../../context/CookieContext';
import { useLanguage } from '../../hooks/useLanguage';

interface YouTubeEmbedProps {
    videoId: string;
    title: string;
    channel?: string;
    className?: string;
    thumbnailSrc: string;
}

export function YouTubeEmbed({ videoId, title, channel, className = '', thumbnailSrc }: YouTubeEmbedProps) {
    const { mediaAllowed } = useCookieContext();
    const { language } = useLanguage();
    const [enabledLocally, setEnabledLocally] = useState(false);

    const allowed = mediaAllowed || enabledLocally;
    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

    const content = {
        en: {
            notice: 'External YouTube video. Clicking loads content from youtube-nocookie.com.',
            enable: 'Load Video',
            watchExternal: 'Watch on YouTube',
        },
        de: {
            notice: 'Externes YouTube-Video. Per Klick wird Inhalt von youtube-nocookie.com geladen.',
            enable: 'Video laden',
            watchExternal: 'Auf YouTube ansehen',
        },
    };

    if (allowed) {
        return (
            <div
                className={`aspect-video w-full rounded-3xl overflow-hidden border border-gray-200 bg-black ${className}`}
            >
                <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
                    title={title}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                />
            </div>
        );
    }

    return (
        <article
            className={`group relative aspect-video w-full rounded-3xl overflow-hidden border border-gray-200 bg-black ${className}`}
        >
            <img
                src={thumbnailSrc}
                alt={title}
                className="w-full h-full object-cover opacity-55 grayscale group-hover:grayscale-0 group-hover:opacity-75 transition-all duration-500"
                loading="lazy"
                decoding="async"
                width="1280"
                height="720"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />

            <div className="absolute inset-0 flex flex-col items-center justify-between p-5 text-center">
                <div className="w-full text-left">
                    {channel && (
                        <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-white/80 bg-black/50 px-2 py-0.5 rounded">
                            {channel}
                        </span>
                    )}
                    <h3 className="text-white font-bold text-sm md:text-base mt-1 line-clamp-2 drop-shadow">
                        {title}
                    </h3>
                </div>

                <button
                    type="button"
                    onClick={() => setEnabledLocally(true)}
                    aria-label={`${content[language].enable}: ${title}`}
                    className="flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-2xl p-2"
                >
                    <span className="w-14 h-14 bg-white/15 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:bg-brand-neon group-hover:border-brand-neon transition-all duration-300">
                        <Play className="w-6 h-6 text-white fill-current ml-0.5" aria-hidden="true" />
                    </span>
                    <span className="text-white text-xs font-bold uppercase tracking-widest bg-black/60 px-3 py-1 rounded-full">
                        {content[language].enable}
                    </span>
                </button>

                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/85">
                    <span className="line-clamp-1">{content[language].notice}</span>
                    <a
                        href={watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline text-white hover:text-brand-neon shrink-0"
                    >
                        {content[language].watchExternal}
                        <ExternalLink size={12} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </article>
    );
}
