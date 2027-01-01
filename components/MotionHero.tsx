'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Pause, Play, RotateCcw, ArrowDown } from 'lucide-react';

export function MotionHero() {
    const heroRef = useRef<HTMLElement>(null);
    const pillRef = useRef<HTMLDivElement>(null);
    const hairlineRef = useRef<HTMLDivElement>(null);
    const rowRef = useRef<HTMLDivElement>(null);
    const paperRef = useRef<HTMLDivElement>(null);
    const footerRef = useRef<HTMLDivElement>(null);
    const ruleRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    const [isPlaying, setIsPlaying] = useState(true);
    const [revealed, setRevealed] = useState(false);

    const runReveal = useCallback((reverseFirst = false) => {
        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const pill = pillRef.current;
        const hairline = hairlineRef.current;
        const row = rowRef.current;
        const paper = paperRef.current;
        const footer = footerRef.current;
        const rule = ruleRef.current;

        if (!pill || !hairline || !row || !paper || !footer || !rule) return;

        if (prefersReduced) {
            setRevealed(true);
            if (videoRef.current) videoRef.current.pause();
            setIsPlaying(false);
            return;
        }

        const isMobile = window.innerWidth <= 720;
        const fs = isMobile
            ? Math.min(window.innerWidth * 0.24, window.innerHeight * 0.14)
            : Math.min(window.innerHeight * 0.185, window.innerWidth * 0.112);

        const finalW = isMobile ? Math.min(window.innerWidth - 40, 480) : fs * 3.45;
        const finalH = isMobile ? finalW / 1.85 : fs * 1.72;

        // Cancel any running animations
        [pill, hairline, row, paper, footer, rule].forEach((el) =>
            el.getAnimations().forEach((a) => a.cancel())
        );

        const playForward = () => {
            setRevealed(true);
            if (isMobile) {
                pill.animate(
                    [
                        { height: '2px', width: `${finalW}px`, clipPath: 'inset(0 50%)' },
                        { height: '2px', width: `${finalW}px`, clipPath: 'inset(0 0%)', offset: 0.14 },
                        { height: `${finalH * 0.15}px`, width: `${finalW}px`, clipPath: 'inset(0 0%)', offset: 0.30 },
                        { height: `${finalH * 0.62}px`, width: `${finalW}px`, clipPath: 'inset(0 0%)', offset: 0.58 },
                        { height: `${finalH}px`, width: `${finalW}px`, clipPath: 'inset(0 0%)' },
                    ],
                    { duration: 2000, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
                );
            } else {
                pill.animate(
                    [
                        { width: `${Math.max(2, fs * 0.015)}px`, height: `${finalH}px`, clipPath: 'inset(50% 0)' },
                        { width: `${Math.max(2, fs * 0.015)}px`, height: `${finalH}px`, clipPath: 'inset(0% 0)', offset: 0.14 },
                        { width: `${fs * 0.18}px`, height: `${finalH}px`, clipPath: 'inset(0% 0)', offset: 0.30 },
                        { width: `${finalH}px`, height: `${finalH}px`, clipPath: 'inset(0% 0)', offset: 0.58 },
                        { width: `${finalW}px`, height: `${finalH}px`, clipPath: 'inset(0% 0)' },
                    ],
                    { duration: 2100, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
                );

                row.animate(
                    [
                        { gap: `${fs * 0.03}px` },
                        { gap: `${fs * 0.03}px`, offset: 0.14 },
                        { gap: `${fs * 0.055}px`, offset: 0.58 },
                        { gap: `${fs * 0.095}px` },
                    ],
                    { duration: 2100, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
                );
            }

            hairline.animate(
                [
                    { opacity: 1 },
                    { opacity: 1, offset: 0.14 },
                    { opacity: 0, offset: 0.34 },
                    { opacity: 0 },
                ],
                { duration: 2100, fill: 'forwards' }
            );

            paper.animate(
                [
                    { opacity: 0 },
                    { opacity: 0, offset: 0.42 },
                    { opacity: 1, offset: 0.78 },
                    { opacity: 1 },
                ],
                { duration: 2100, fill: 'forwards' }
            );

            footer.animate(
                [
                    { opacity: 0, transform: 'translateY(36px)' },
                    { opacity: 0, transform: 'translateY(36px)', offset: 0.50 },
                    { opacity: 1, transform: 'translateY(0px)', offset: 0.90 },
                    { opacity: 1, transform: 'translateY(0px)' },
                ],
                { duration: 2100, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
            );

            rule.animate(
                [
                    { transform: 'scaleX(0)' },
                    { transform: 'scaleX(0)', offset: 0.40 },
                    { transform: 'scaleX(1)', offset: 0.95 },
                    { transform: 'scaleX(1)' },
                ],
                { duration: 2100, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
            );
        };

        if (reverseFirst) {
            const collapse = pill.animate(
                isMobile
                    ? [{ height: `${finalH}px` }, { height: '2px' }]
                    : [{ width: `${finalW}px` }, { width: '2px' }],
                { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
            );
            collapse.onfinish = () => playForward();
        } else {
            playForward();
        }
    }, []);

    useEffect(() => {
        const timer = window.setTimeout(() => runReveal(false), 60);
        let resizeTimer: number | undefined;
        const onResize = () => {
            window.clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(() => runReveal(false), 180);
        };
        window.addEventListener('resize', onResize);
        return () => {
            window.clearTimeout(timer);
            window.clearTimeout(resizeTimer);
            window.removeEventListener('resize', onResize);
        };
    }, [runReveal]);

    const toggleVideo = () => {
        const v = videoRef.current;
        if (!v) return;
        if (v.paused) {
            v.play().catch(() => {});
            setIsPlaying(true);
        } else {
            v.pause();
            setIsPlaying(false);
        }
    };

    return (
        <section
            ref={heroRef}
            className="relative w-full min-h-[calc(100dvh-4rem)] bg-white text-[#1d1d1d] overflow-hidden flex flex-col justify-between select-none"
        >
            {/* Paper background with subtle flowing white S-curve architectural lines */}
            <div
                ref={paperRef}
                className="absolute inset-0 bg-[#f2f2f1] pointer-events-none"
                style={{ opacity: revealed ? 1 : 0 }}
                aria-hidden="true"
            >
                <svg
                    className="w-full h-full"
                    viewBox="0 0 1440 900"
                    preserveAspectRatio="none"
                    fill="none"
                >
                    {[
                        'M-100 820 C 260 660, 540 520, 1540 120',
                        'M-100 760 C 290 610, 620 460, 1540 70',
                        'M-80 900 C 340 710, 690 540, 1540 190',
                        'M40 920 C 440 740, 820 560, 1560 260',
                        'M180 940 C 560 760, 920 600, 1580 340',
                        'M-120 640 C 220 500, 520 340, 1480 -40',
                        'M-120 540 C 200 410, 480 250, 1340 -60',
                        'M360 950 C 740 780, 1080 640, 1600 440',
                        'M560 960 C 900 810, 1200 700, 1600 540',
                        'M-120 420 C 160 310, 420 180, 1120 -80',
                    ].map((d, i) => (
                        <path
                            key={i}
                            d={d}
                            stroke="#ffffff"
                            strokeWidth={i % 3 === 0 ? 3.2 : 1.8}
                            strokeOpacity={i % 2 === 0 ? 0.78 : 0.55}
                        />
                    ))}
                </svg>
            </div>

            {/* Subtle top micro-eyebrow */}
            <div className="relative z-10 max-w-6xl w-full mx-auto px-5 md:px-10 pt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6e6e73]">
                <span>ATHENS • 3D STUDIO</span>
                <span>BAMBU LAB P1S • 0.16MM</span>
            </div>

            {/* CENTER SIGNATURE: 3D · [VIDEO PILL] · AXIS */}
            <div className="relative z-10 flex-1 flex items-center justify-center px-5 py-8">
                <div
                    ref={rowRef}
                    className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-2"
                    style={{
                        fontSize: 'clamp(4.2rem, min(18.5vh, 11.2vw), 11.5rem)',
                        lineHeight: 0.82,
                        letterSpacing: '-0.048em',
                    }}
                >
                    <span className="font-extrabold text-[#1d1d1d] whitespace-nowrap">3D</span>

                    {/* Opening Stadium Pill Window with real 3DAXIS 3D studio video */}
                    <div
                        ref={pillRef}
                        className="relative rounded-full overflow-hidden bg-[#d8d8d6] shrink-0 shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
                        style={{
                            width: 'min(calc(100vw - 40px), 3.45em)',
                            height: '1.72em',
                        }}
                    >
                        <video
                            ref={videoRef}
                            src="/hero_3daxis_loop.mp4"
                            poster="/hero_3daxis_poster.jpg"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover object-center"
                        />

                        {/* Hairline grey curtain that fades out as the pill opens */}
                        <div
                            ref={hairlineRef}
                            className="absolute inset-0 bg-[#b9b9b9] pointer-events-none"
                            style={{ opacity: revealed ? 0 : 1 }}
                            aria-hidden="true"
                        />

                        {/* Quiet in-pill controls (WCAG 2.2.2 pause/play + replay) */}
                        <button
                            type="button"
                            onClick={toggleVideo}
                            aria-label={isPlaying ? 'Παύση βίντεο' : 'Αναπαραγωγή βίντεο'}
                            className="absolute bottom-3 right-3.5 z-10 w-8 h-8 rounded-full bg-black/35 hover:bg-black/60 text-white/90 backdrop-blur-md flex items-center justify-center transition-colors cursor-pointer"
                        >
                            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        </button>
                    </div>

                    <span className="font-extrabold text-[#1d1d1d] whitespace-nowrap">AXIS</span>
                </div>
            </div>

            {/* BOTTOM EDITORIAL BAR (Drop-cap copy · Drawing Hairline Rule · Black Pill CTA) */}
            <div
                ref={footerRef}
                className="relative z-10 max-w-6xl w-full mx-auto px-5 md:px-10 pb-8 md:pb-12 flex flex-col md:flex-row md:items-end gap-5 md:gap-8"
            >
                <p className="text-xs sm:text-sm text-[#3a3a3a] leading-relaxed max-w-xs">
                    <span className="float-left text-3xl font-bold leading-none mr-1.5 mt-0.5 text-[#1d1d1d]">
                        Α
                    </span>
                    υθεντικές 3D εκτυπώσεις υψηλής ακρίβειας στην Αθήνα. Βάσεις PS5, PlayStation Portal, PSVR2 &amp; custom σχέδια σε 24–48 ώρες.
                </p>

                <div
                    ref={ruleRef}
                    className="hidden md:block flex-1 h-px bg-[#a9a9a6] origin-center mb-4"
                    aria-hidden="true"
                />

                <div className="flex items-center gap-2.5 shrink-0">
                    <button
                        type="button"
                        onClick={() => runReveal(true)}
                        aria-label="Επανάληψη animation"
                        className="w-11 h-11 rounded-full bg-white/80 hover:bg-white border border-[#d2d2d7] text-[#1d1d1d] flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                    <a
                        href="#store-catalog"
                        className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#1b1b1b] text-white text-sm font-semibold hover:bg-[#333333] transition-colors shadow-[0_4px_14px_rgba(0,0,0,0.16)]"
                    >
                        Δες τη Συλλογή
                        <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
}
