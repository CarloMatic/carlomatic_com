import { ArrowUpRight } from 'lucide-react';
import { ventures } from '../data/ventures';
import { useLanguage } from '../hooks/useLanguage';

export function BentoGrid() {
    const { language } = useLanguage();
    return (
        <section id="ventures" className="pt-20 pb-0 px-4 w-full max-w-7xl mx-auto relative z-10">
            <div className="mb-12">
                <h2 className="text-4xl font-bold tracking-tight mb-2 text-gray-900">
                    {language === 'en' ? 'Ventures &' : 'Projekte &'}{' '}
                    <span className="text-brand-neon-text">Insights</span>
                </h2>
                <p className="text-gray-600 font-sans text-sm tracking-wide">
                    {language === 'en'
                        ? 'Curated Projects & Thought Leadership'
                        : 'Kuratierte Projekte & Thought Leadership'}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ventures.map((venture) => (
                    <a
                        key={venture.id}
                        href={venture.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`
                            group relative overflow-hidden forma-panel rounded-3xl p-8 md:p-10
                            flex flex-col justify-between transition-all duration-300
                            ${venture.size === 'large' ? 'md:col-span-2' : 'md:col-span-1'}
                        `}
                    >
                        {'image' in venture && (
                            <>
                                <img
                                    src={`${import.meta.env.BASE_URL}${venture.image}`}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    decoding="async"
                                    className={`absolute inset-0 z-0 w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                                        'bgContain' in venture && venture.bgContain
                                            ? 'object-contain'
                                            : 'object-cover'
                                    }`}
                                />
                                <div className="absolute inset-0 z-10 bg-white/85 group-hover:bg-white/75 transition-colors duration-300" />
                            </>
                        )}

                        <div className="relative z-20 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-8">
                                <div className="text-gray-700 group-hover:text-brand-neon-text transition-colors">
                                    {'iconImage' in venture ? (
                                        <img
                                            src={`${import.meta.env.BASE_URL}${venture.iconImage}`}
                                            alt={`${venture.title} Logo`}
                                            className="h-8 w-auto opacity-90 group-hover:opacity-100 transition-opacity"
                                            loading="lazy"
                                            decoding="async"
                                            width={venture.iconWidth}
                                            height={venture.iconHeight}
                                        />
                                    ) : (
                                        <venture.icon size={32} strokeWidth={1.5} aria-hidden="true" />
                                    )}
                                </div>
                                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-gray-600 group-hover:text-brand-neon-text transition-colors">
                                    <span>{venture.linkHost}</span>
                                    <ArrowUpRight size={18} aria-hidden="true" />
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-2 text-gray-900">{venture.title}</h3>
                            <p className="text-xs font-bold text-brand-neon-text mb-4 uppercase tracking-wider">
                                {venture.role[language]}
                            </p>
                            <p className="text-gray-700 leading-relaxed">{venture.description[language]}</p>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}
