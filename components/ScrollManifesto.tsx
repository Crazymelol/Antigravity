'use client';

import { useEffect, useRef, useState } from 'react';

const STATEMENT_WORDS = [
    'Σχεδιάζουμε',
    'και',
    'εκτυπώνουμε',
    '3D',
    'αντικείμενα',
    'που',
    'δεν',
    'υπάρχουν',
    'στα',
    'ράφια',
    '—',
    'με',
    'ακρίβεια',
    '0.16mm',
    'στον',
    'Bambu',
    'Lab',
    'P1S,',
    'απευθείας',
    'από',
    'την',
    'Αθήνα',
    'στα',
    'χέρια',
    'σου.',
];

export function ScrollManifesto() {
    const sectionRef = useRef<HTMLElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduced) {
            setProgress(1);
            return;
        }

        let raf = 0;
        const update = () => {
            const el = sectionRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight;
            // Progress 0 when section enters lower viewport, 1 when centered/upper
            const raw = (vh * 0.82 - rect.top) / (vh * 0.65);
            setProgress(Math.max(0, Math.min(1, raw)));
        };

        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    const total = STATEMENT_WORDS.length;

    return (
        <section
            ref={sectionRef}
            className="relative z-10 -mt-8 rounded-t-[36px] md:rounded-t-[48px] bg-[#111113] text-white px-5 py-20 md:py-28"
        >
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 pb-6 mb-10 border-b border-white/10">
                    <span>EST. ATHENS</span>
                    <span>3DAXIS ORIGINALS</span>
                    <span>24–48H GREECE</span>
                </div>

                <p className="text-2xl sm:text-4xl md:text-[2.75rem] font-medium leading-[1.28] tracking-[-0.028em]">
                    {STATEMENT_WORDS.map((word, idx) => {
                        // Soft 3-word reveal edge (Orvante scroll-fill mechanic)
                        const wordPos = idx / total;
                        const alpha = Math.max(0.28, Math.min(1, (progress * 1.15 - wordPos) * 5.5));
                        return (
                            <span
                                key={idx}
                                style={{ color: `rgba(255, 255, 255, ${alpha.toFixed(2)})` }}
                                className="inline-block mr-[0.26em] transition-colors duration-150"
                            >
                                {word}
                            </span>
                        );
                    })}
                </p>
            </div>
        </section>
    );
}
