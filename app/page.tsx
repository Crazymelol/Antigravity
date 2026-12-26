'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Printer, Box, Hammer, ArrowRight, Star, Zap, Calculator, Truck, Sparkles, Gift } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

function useNewYearCountdown() {
    const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null);

    useEffect(() => {
        const target = new Date('2027-01-01T00:00:00+02:00').getTime();
        const tick = () => {
            const diff = Math.max(0, target - Date.now());
            setTimeLeft({
                d: Math.floor(diff / (1000 * 60 * 60 * 24)),
                h: Math.floor((diff / (1000 * 60 * 60)) % 24),
                m: Math.floor((diff / (1000 * 60)) % 60),
                s: Math.floor((diff / 1000) % 60),
            });
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    return timeLeft;
}

export default function Home() {
    const featuredProducts = PRODUCTS.slice(0, 6);
    const countdown = useNewYearCountdown();

    return (
        <div className="relative overflow-hidden bg-[#07080d] text-white">
            {/* Ambient Champagne Gold & Midnight Blue Glow Orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div className="nye-gold-orb absolute top-[-10%] left-[-6%] w-[560px] h-[560px] bg-amber-500/15 rounded-full blur-[130px]" />
                <div className="nye-gold-orb absolute bottom-[-10%] right-[-6%] w-[520px] h-[520px] bg-[#2B6FA0]/20 rounded-full blur-[130px]" />
            </div>

            {/* ─── NEW YEAR 2027 LUXURY HERO ─── */}
            <section className="relative min-h-[88vh] flex flex-col items-center justify-center px-4 text-center pt-16 pb-14 overflow-hidden">
                {/* Custom RTX 3090 Cycles 3D 2027 Backdrop (LCP Priority High) */}
                <img
                    src="/nye_2027_hero_wide.jpg"
                    alt="3DAXIS Happy New Year 2027 Silk Gold 3D Print Edition"
                    fetchPriority="high"
                    width={1920}
                    height={1080}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-50 pointer-events-none select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#07080d]/80 via-[#07080d]/55 to-[#07080d] pointer-events-none" />

                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                    {/* Festive New Year 2027 Pill */}
                    <motion.div
                        initial={{ y: -16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="mb-6 px-5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-widest flex items-center gap-2 backdrop-blur-md shadow-lg"
                    >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        HAPPY NEW YEAR 2027 • SILK GOLD COLLECTION
                    </motion.div>

                    {/* Brand Logo */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="mb-6"
                    >
                        <img
                            src="/logo.jpg"
                            alt="3DAXIS Father & Son Innovation"
                            width={180}
                            height={180}
                            className="w-32 md:w-40 h-auto rounded-2xl shadow-2xl ring-2 ring-amber-400/50"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                    >
                        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-5 text-white drop-shadow">
                            Υποδεχόμαστε το{' '}
                            <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                                2027
                            </span>
                            <br />
                            <span className="text-3xl sm:text-5xl md:text-5xl text-zinc-100">
                                με Χρυσές 3D Δημιουργίες
                            </span>
                        </h1>

                        <p className="text-zinc-300 text-base md:text-xl leading-relaxed mb-7 max-w-2xl mx-auto font-medium">
                            Πρωτοχρονιάτικα διακοσμητικά σε Silk Gold PLA, PS5 Gaming αξεσουάρ και custom 3D εκτυπώσεις υψηλής ακρίβειας στην Αθήνα.
                        </p>

                        {/* Live New Year 2027 Countdown */}
                        {countdown && (
                            <div className="inline-flex items-center gap-3 sm:gap-5 px-6 py-3.5 mb-8 rounded-2xl bg-black/60 border border-amber-400/30 backdrop-blur-md shadow-xl">
                                {[
                                    { v: countdown.d, l: 'ΗΜΕΡΕΣ' },
                                    { v: countdown.h, l: 'ΩΡΕΣ' },
                                    { v: countdown.m, l: 'ΛΕΠΤΑ' },
                                    { v: countdown.s, l: 'ΔΕΥΤ' },
                                ].map((item) => (
                                    <div key={item.l} className="text-center min-w-[52px]">
                                        <div className="text-2xl sm:text-3xl font-black font-mono text-amber-300 tabular-nums">
                                            {String(item.v).padStart(2, '0')}
                                        </div>
                                        <div className="text-[10px] font-bold tracking-widest text-zinc-400">{item.l}</div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                            <Link
                                href="/products/3d-printing"
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-black rounded-xl hover:from-amber-300 hover:to-yellow-400 transition-colors text-lg shadow-xl shadow-amber-500/20"
                            >
                                Συλλογή 2027 <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link
                                href="/products/pet-care"
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#10b981] text-white font-bold rounded-xl hover:bg-[#34d399] transition-colors text-lg shadow-lg"
                            >
                                Pet Care <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link
                                href="/calculator"
                                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-white/15 transition-colors text-lg border border-white/15 backdrop-blur-sm"
                            >
                                <Calculator className="w-5 h-5 text-amber-300" /> Υπολογιστής
                            </Link>
                        </div>

                        {/* Trust Proof */}
                        <div className="flex flex-wrap justify-center gap-8 sm:gap-10 py-6 border-y border-white/10">
                            {[
                                { value: '24-48h', label: 'Box Now & Courier' },
                                { value: 'Bambu Lab', label: 'P1S Precision' },
                                { value: 'Silk Gold', label: '2027 Edition' },
                                { value: '100%', label: 'Father & Son Craft' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className="text-xl sm:text-2xl font-black text-amber-300 font-mono">{stat.value}</div>
                                    <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ─── FLASH GIVEAWAY 2027 BANNER (CUSTOM 3090 GRAPHIC) ─── */}
            <section className="relative py-10 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="relative overflow-hidden rounded-3xl border border-amber-400/35 bg-[#0c0e18] shadow-2xl">
                        <img
                            src="/nye_2027_banner_angled.jpg"
                            alt="3DAXIS New Year 2027 Flash Giveaway"
                            loading="lazy"
                            width={1600}
                            height={700}
                            className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#07080d]/95 via-[#07080d]/75 to-transparent pointer-events-none" />
                        <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                            <div className="max-w-2xl">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-widest mb-3">
                                    <Gift className="w-3.5 h-3.5" /> FLASH GIVEAWAY • ΚΛΗΡΩΣΗ 28 ΔΕΚ 15:00
                                </div>
                                <h2 className="text-2xl md:text-4xl font-black text-white mb-2">
                                    Κέρδισε <span className="text-amber-300">3 Ζευγάρια Χρυσά Γυαλιά 2027</span>!
                                </h2>
                                <p className="text-zinc-300 text-sm md:text-base font-medium">
                                    Μπες στον Πρωτοχρονιάτικο διαγωνισμό μας στο TikTok — Follow, Like &amp; Tag 2 φίλους για το ρεβεγιόν! Άμεση αποστολή Box Now για να τα έχετε πριν την αλλαγή του χρόνου.
                                </p>
                            </div>
                            <a
                                href="https://www.tiktok.com/@3daxis.gr3/video/7723567321758846230"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-7 py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-black rounded-xl hover:from-amber-300 hover:to-yellow-400 transition-colors flex items-center gap-2 shadow-xl shrink-0"
                            >
                                Πάρε Μέρος στο TikTok <ArrowRight className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── FEATURED 2027 & GAMING PRODUCTS ─── */}
            <section className="relative py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
                    >
                        <div>
                            <div className="text-amber-400 text-xs font-black uppercase tracking-widest mb-2">
                                NEW YEAR 2027 &amp; BEST SELLERS
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-3">
                                Δημοφιλή Προϊόντα
                            </h2>
                            <p className="text-zinc-400 font-medium">Τα πιο περιζήτητα Silk Gold &amp; PS5 Gaming σχέδια της συλλογής μας.</p>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/products/3d-printing"
                                className="inline-flex items-center gap-1 text-amber-400 font-bold hover:underline text-base"
                            >
                                3D Printing
                            </Link>
                            <span className="text-zinc-600">•</span>
                            <Link
                                href="/products/pet-care"
                                className="inline-flex items-center gap-1 text-[#10b981] font-bold hover:underline text-base"
                            >
                                Pet Care
                            </Link>
                            <span className="text-zinc-600">•</span>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-1 text-sky-400 font-bold hover:underline text-base"
                            >
                                Όλα τα Προϊόντα &rarr;
                            </Link>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredProducts.map((product) => (
                            <Link
                                href={`/product/${product.id}`}
                                key={product.id}
                                className="group bg-[#0d0f18] border border-white/10 rounded-2xl overflow-hidden shadow-2xl hover:border-amber-400/50 transition-colors block text-white"
                            >
                                <div className="aspect-square relative overflow-hidden bg-zinc-950 flex flex-col items-center justify-center p-2 text-center">
                                    <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                                        {product.isNew && (
                                            <span className="bg-amber-400 text-zinc-950 text-xs font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                                                <Zap className="w-3 h-3" /> 2027
                                            </span>
                                        )}
                                        {product.isBestSeller && (
                                            <span className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                                                <Star className="w-3 h-3" /> HOT
                                            </span>
                                        )}
                                    </div>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-6 bg-[#0d0f18]">
                                    <div className="flex justify-between items-start mb-2 gap-2">
                                        <h3 className="font-bold text-white text-lg group-hover:text-amber-300 transition-colors leading-tight">
                                            {product.name}
                                        </h3>
                                        {product.price !== undefined ? (
                                            <div className="flex flex-col items-end shrink-0">
                                                <div className="flex items-baseline gap-1.5">
                                                    {product.originalPrice && (
                                                        <span className="text-zinc-500 line-through text-xs font-semibold">
                                                            {product.originalPrice}€
                                                        </span>
                                                    )}
                                                    <span className="text-amber-300 font-black text-lg bg-amber-400/15 px-2.5 py-0.5 rounded-lg border border-amber-400/30 whitespace-nowrap">
                                                        {product.price}€
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            <span className="text-zinc-400 font-medium text-xs bg-white/10 px-2.5 py-1 rounded-lg shrink-0 border border-white/5 whitespace-nowrap">
                                                Custom Print
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-zinc-400 text-sm leading-relaxed mb-6 h-12 line-clamp-2">{product.description}</p>
                                    <div className="w-full py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 group-hover:from-amber-300 group-hover:to-yellow-400 font-black rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md">
                                        Δες Λεπτομέρειες
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── DOMESTIC FAST SHIPPING BANNER ─── */}
            <section className="relative py-10 px-4 border-y border-white/10 bg-[#0b0d16]">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                            <Truck className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg">Άμεση Αποστολή Πανελλαδικά (Box Now &amp; ACS)</h3>
                            <p className="text-zinc-400 text-sm font-medium">Παράδοση σε 24-48 ώρες ή αυθημερόν παραλαβή από Βριλήσσια / Αθήνα.</p>
                        </div>
                    </div>
                    <Link
                        href="/contact"
                        className="px-6 py-3 bg-white text-zinc-950 font-black rounded-xl hover:bg-amber-300 transition-colors flex items-center gap-2 shadow-md shrink-0"
                    >
                        Ζήτα Προσφορά <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            {/* ─── HOW IT WORKS ─── */}
            <section className="relative py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                            Πώς λειτουργεί το <span className="text-amber-400">3DAXIS</span>;
                        </h2>
                        <p className="text-zinc-400 text-lg max-w-xl mx-auto font-medium">
                            Από την ιδέα στο τελικό αντικείμενο στα χέρια σου σε 3 απλά βήματα.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                step: '01',
                                title: 'Επίλεξε ή Σχεδίασε',
                                desc: 'Διάλεξε από τα έτοιμα σχέδιά μας ή στείλε μας το δικό σου 3D αρχείο (STL, STEP, 3MF).',
                            },
                            {
                                step: '02',
                                title: '3D Εκτύπωση Ακριβείας',
                                desc: 'Εκτυπώνουμε με Bambu Lab P1S σε κορυφαία υλικά Silk Gold, Matte White, PLA+, PETG ή TPU.',
                            },
                            {
                                step: '03',
                                title: 'Άμεση Παράδοση',
                                desc: 'Ποιοτικός έλεγχος, προσεγμένη συσκευασία και αποστολή με Box Now ή Courier.',
                            },
                        ].map((s) => (
                            <div
                                key={s.step}
                                className="relative p-8 rounded-3xl bg-[#0d0f18] border border-white/10 text-center text-white shadow-xl"
                            >
                                <div className="text-6xl font-black text-amber-400/10 absolute top-4 left-1/2 -translate-x-1/2">{s.step}</div>
                                <h3 className="text-xl font-bold text-white mb-4 relative z-10">{s.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed relative z-10">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FEATURES ─── */}
            <section className="relative py-16 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: Box,
                            title: 'Custom Gaming & Pet Care',
                            desc: 'Ειδικευμένοι σε PS5/Portal βάσεις, εργονομικά desk gadgets και προσωποποιημένα pet bowls.',
                        },
                        {
                            icon: Hammer,
                            title: 'Silk Gold & Matte White',
                            desc: 'Κορυφαία υλικά PLA+, Silk Gold, PETG & TPU για πολυτελή φινιρίσματα σε κάθε project.',
                        },
                        {
                            icon: Printer,
                            title: 'Original 3D Σχεδιασμός',
                            desc: 'Αποκλειστικά δικά μας σχέδια (3DAXIS Originals) σχεδιασμένα για άψογη λειτουργικότητα.',
                        },
                    ].map((f, i) => (
                        <div
                            key={i}
                            className="p-6 rounded-2xl bg-[#0d0f18] border border-white/10 text-white shadow-xl hover:border-amber-400/30 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-amber-400/15 border border-amber-400/25">
                                <f.icon className="w-6 h-6 text-amber-300" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                            <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── CTA BANNER ─── */}
            <section className="relative py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#121422] via-[#0c0e18] to-[#1a1408] border border-amber-400/30 p-10 md:p-16 text-center text-white shadow-2xl">
                        <div className="relative z-10">
                            <div className="text-4xl mb-4">✨🥂</div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                                Έχεις έτοιμο σχέδιο για το <span className="text-amber-300">2027</span>;
                            </h2>
                            <p className="text-zinc-300 max-w-lg mx-auto mb-8 text-lg">
                                Στείλε μας το 3D αρχείο σου για έλεγχο και άμεση προσφορά. Εκτυπώνουμε custom παραγγελίες καθημερινά.
                            </p>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 font-black rounded-xl hover:from-amber-300 hover:to-yellow-400 transition-colors text-lg shadow-lg"
                            >
                                Επικοινωνία <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
