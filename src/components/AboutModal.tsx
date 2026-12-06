import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { profile } from '../data/profile';

interface AboutModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
    const { language } = useLanguage();
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    const aboutContent = profile.about[language];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        aria-hidden="true"
                        className="fixed inset-0 bg-black/45 backdrop-blur-sm z-40"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 16 }}
                        data-testid="about-modal-backdrop"
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        onClick={onClose}
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="about-modal-title"
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-[32px] max-w-2xl w-full p-8 md:p-12 shadow-2xl relative overflow-hidden border border-gray-200"
                        >
                            <button
                                ref={closeButtonRef}
                                type="button"
                                aria-label={language === 'de' ? 'Schließen' : 'Close'}
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-900 cursor-pointer"
                            >
                                <X size={24} aria-hidden="true" />
                            </button>

                            <div className="space-y-6">
                                <h2
                                    id="about-modal-title"
                                    className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight pr-8"
                                >
                                    {aboutContent.title}
                                </h2>

                                <div className="space-y-4 text-lg text-gray-700 leading-relaxed font-light">
                                    {aboutContent.paragraphs.map((paragraph, index) => (
                                        <p
                                            key={index}
                                            className={index === 0 ? 'font-medium text-gray-900 text-xl' : ''}
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
