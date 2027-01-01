'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
    Printer,
    Box,
    Layers,
    ArrowRight,
    Star,
    Zap,
    Calculator,
    Truck,
    Cpu,
    Gamepad2,
    Sparkles,
} from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

const FEATURED_2027_IDS = [
    'wavedock-ps-portal-stand',
    'ps5-champions-league-dual-stand',
    'gta6-lucia-jason-ledge-sitters',
    'aura-helical-led-lantern',
    'minimal-headphones-stand',
    'custom-fancy-pet-bowl',
];

export default function Home() {
    const featuredProducts = FEATURED_2027_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p)
    );

    return (
        <div className="relative overflow-hidden bg-[#05060b] text-white">
            {/* Ambient 2027 Electric Blue & Precision Orange Glow Orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
                <div className="orb-2027 absolute top-[-12%] left-[-8%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[140px]" />
                <div className="orb-2027 absolute bottom-[-12%] right-[-8%] w-[520px] h-[520px] bg-sky-500/15 rounded-full blur-[140px]" />
                <div className="absolute top-[42%] right-[12%] w-[320px] h-[320px] bg-orange-500/10 rounded-full blur-[120px]" />
            </div>

            {/* ─── 2027 SPLIT BENTO HERO ─── */}
            <section className="relative bg-grid-2027 pt-14 pb-20 md:pt-20 md:pb-24 px-4 border-b border-white/10">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
                    {/* Left: Editorial Copy & CTAs */}
                    <div className="lg:col-span-7 text-center lg:text-left">
                        <motion.div
                            initial={{ y: -12, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.45 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-sky-400/35 text-sky-300 text-xs font-black uppercase tracking-widest mb-6"
                        >
                            <Cpu className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                            3DAXIS STUDIO • 2027 COLLECTION
                        </motion.div>

                        <motion.h1
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.55, delay: 0.08 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06] mb-6 text-white"
                        >
                            3D Εκτυπώσεις{' '}
                            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                                Νέας Γενιάς
                            </span>{' '}
                            για Gaming &amp; Design
                        </motion.h1>

                        <motion.p
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.55, delay: 0.16 }}
                            className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0"
                        >
                            Αποκλειστικά <strong className="text-white">3DAXIS Originals</strong> για PlayStation 5, PlayStation Portal &amp; GTA VI, designer διακοσμητικά και custom 3D prints ακριβείας 0.16 mm στον <strong className="text-sky-300">Bambu Lab P1S</strong>.
                        </motion.p>

                        <motion.div
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.55, delay: 0.22 }}
                            className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start mb-10"
                        >
                            <Link
                                href="/products/3d-printing"
                                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-black rounded-xl hover:from-blue-500 hover:to-sky-400 transition-colors text-base shadow-xl shadow-blue-600/25"
                            >
                                Συλλογή 2027 <ArrowRight className="w-5 h-5" aria-hidden="true" />
                            </Link>
                            <Link
                                href="/calculator"
                                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-white/15 transition-colors text-base border border-white/15"
                            >
                                <Calculator className="w-5 h-5 text-orange-400" aria-hidden="true" /> Υπολογιστής 3D Print
                            </Link>
                            <Link
                                href="/products/pet-care"
                                className="inline-flex items-center justify-center gap-2 px-5 py-4 bg-emerald-500/15 text-emerald-300 font-bold rounded-xl hover:bg-emerald-500/25 transition-colors text-base border border-emerald-400/30"
                            >
                                Pet Care
                            </Link>
                        </motion.div>

                        {/* Compact 2027 Spec Strip */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
                            {[
                                { value: '0.16 mm', label: 'P1S Precision' },
                                { value: '24-48h', label: 'Box Now & ACS' },
                                { value: 'PS5 Blue', label: 'Signature PLA' },
                                { value: '100%', label: 'Athens Studio' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center lg:text-left">
                                    <div className="text-lg sm:text-xl font-black text-sky-300 font-mono">{stat.value}</div>
                                    <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Real Physical Print Bento Showcase */}
                    <div className="lg:col-span-5">
                        <div className="grid grid-cols-2 gap-3.5">
                            {/* Main Hero Tile (LCP Priority High) */}
                            <Link
                                href="/product/wavedock-ps-portal-stand"
                                className="col-span-2 group relative rounded-2xl overflow-hidden border border-white/15 bg-[#0b0e18] aspect-[16/10] shadow-2xl"
                            >
                                <img
                                    src="/products/wavedock-portal/wavedock_real_1.jpg"
                                    alt="3DAXIS WaveDock — PlayStation Portal Stand σε PS5 White & Electric Blue"
                                    fetchPriority="high"
                                    width={1200}
                                    height={750}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#05060b]/90 via-[#05060b]/20 to-transparent" />
                                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-blue-600/90 text-white text-[11px] font-black uppercase tracking-wider">
                                    3DAXIS ORIGINAL
                                </div>
                                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                                    <div>
                                        <p className="text-white font-black text-base leading-tight">WaveDock PS Portal Stand</p>
                                        <p className="text-slate-300 text-xs">Ανοιχτή αψίδα USB-C • PS5 White &amp; Blue</p>
                                    </div>
                                    <span className="px-2.5 py-1 rounded-lg bg-sky-400/20 border border-sky-400/40 text-sky-200 font-black text-sm shrink-0">
                                        18€
                                    </span>
                                </div>
                            </Link>

                            {/* Bottom-Left Tile: GTA 6 Real Print */}
                            <Link
                                href="/product/gta6-lucia-jason-ledge-sitters"
                                className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#0b0e18] aspect-square shadow-xl"
                            >
                                <img
                                    src="/products/gta6-ledge/gta6_real_2_closeup.jpg"
                                    alt="GTA 6 Lucia & Jason 3D Printed Ledge Sitters πάνω στο PS5"
                                    width={600}
                                    height={600}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#05060b]/90 via-transparent to-transparent" />
                                <div className="absolute bottom-3 left-3 right-3">
                                    <p className="text-white font-bold text-sm leading-tight">GTA 6 Sitters</p>
                                    <p className="text-sky-300 text-xs font-black">Σετ 2 τμχ • 16€</p>
                                </div>
                            </Link>

                            {/* Bottom-Right Tile: PS5 Champions League Charging Ball */}
                            <Link
                                href="/product/ps5-champions-league-dual-stand"
                                className="group relative rounded-2xl overflow-hidden border border-white/15 bg-[#0b0e18] aspect-square shadow-xl"
                            >
                                <img
                                    src="/products/ps5-ucl-stand/ucl_real_1.jpg"
                                    alt="PS5 Champions League Dual Controller Charging Stand σε PS5 Blue"
                                    width={600}
                                    height={600}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#05060b]/90 via-transparent to-transparent" />
                                <div className="absolute bottom-3 left-3 right-3">
                                    <p className="text-white font-bold text-sm leading-tight">UCL Dual USB-C</p>
                                    <p className="text-sky-300 text-xs font-black">2× DualSense • 25€</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── 2027 STUDIO CAPABILITIES BENTO ─── */}
            <section className="relative py-14 px-4">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="glass-2027 rounded-2xl p-6 flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-xl bg-blue-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300 mb-4">
                                <Gamepad2 className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h2 className="text-lg font-black text-white mb-2">Gaming &amp; PS5 Originals</h2>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Βάσεις με κρυφά κανάλια φόρτισης USB-C σχεδιασμένες αποκλειστικά στο εργαστήριό μας για DualSense, PS Portal &amp; PSVR2.
                            </p>
                        </div>
                        <Link
                            href="/products/3d-printing"
                            className="mt-5 inline-flex items-center gap-1.5 text-sky-300 text-sm font-bold hover:text-sky-200"
                        >
                            Δες Gaming Σειρά <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="glass-2027 rounded-2xl p-6 flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center text-orange-300 mb-4">
                                <Layers className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h2 className="text-lg font-black text-white mb-2">Υπολογιστής Custom 3D</h2>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Έχεις δικό σου STL ή 3MF; Υπολόγισε άμεσα κόστος &amp; χρόνο εκτύπωσης για PLA+, PETG, Silk Gold ή εύκαμπτο TPU.
                            </p>
                        </div>
                        <Link
                            href="/calculator"
                            className="mt-5 inline-flex items-center gap-1.5 text-orange-300 text-sm font-bold hover:text-orange-200"
                        >
                            Άνοιξε Υπολογιστή <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="glass-2027 rounded-2xl p-6 flex flex-col justify-between">
                        <div>
                            <div className="w-11 h-11 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300 mb-4">
                                <Sparkles className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <h2 className="text-lg font-black text-white mb-2">2027 Signature Filaments</h2>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Εκτυπώνουμε σε <span className="text-sky-300 font-semibold">PS5 Electric Blue</span>,{' '}
                                <span className="text-white font-semibold">Matte White</span> και{' '}
                                <span className="text-amber-300 font-semibold">Silk Gold PLA</span> με 0.16 mm λεπτομέρεια.
                            </p>
                        </div>
                        <Link
                            href="/contact"
                            className="mt-5 inline-flex items-center gap-1.5 text-indigo-300 text-sm font-bold hover:text-indigo-200"
                        >
                            Ζήτα Custom Χρώμα <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ─── FEATURED 2027 PRODUCTS ─── */}
            <section className="relative py-16 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                        <div>
                            <div className="text-sky-400 text-xs font-black uppercase tracking-widest mb-2">
                                2027 FEATURED COLLECTION
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-2">
                                Δημοφιλή Προϊόντα
                            </h2>
                            <p className="text-slate-400 font-medium">
                                Πραγματικές εκτυπώσεις από το εργαστήριό μας — έτοιμες για αποστολή.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                            <Link href="/products/3d-printing" className="text-sky-400 font-bold hover:underline text-sm">
                                3D Printing
                            </Link>
                            <span className="text-slate-600" aria-hidden="true">•</span>
                            <Link href="/products/pet-care" className="text-emerald-400 font-bold hover:underline text-sm">
                                Pet Care
                            </Link>
                            <span className="text-slate-600" aria-hidden="true">•</span>
                            <Link href="/products" className="text-white font-bold hover:text-sky-300 text-sm">
                                Όλος ο Κατάλογος &rarr;
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                        {featuredProducts.map((product) => (
                            <Link
                                href={`/product/${product.id}`}
                                key={product.id}
                                className="group block rounded-2xl focus-visible:outline-none"
                            >
                                <article className="card-2027 rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col">
                                    <div className="aspect-square relative overflow-hidden bg-zinc-950">
                                        <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                                            {product.isNew && (
                                                <span className="bg-blue-600 text-white text-[11px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                                                    <Zap className="w-3 h-3" aria-hidden="true" /> 2027
                                                </span>
                                            )}
                                            {product.isBestSeller && (
                                                <span className="bg-orange-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                                                    <Star className="w-3 h-3" aria-hidden="true" /> TOP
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
                                    <div className="p-6 flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start mb-2 gap-2">
                                                <h3 className="font-bold text-white text-lg group-hover:text-sky-300 transition-colors leading-snug">
                                                    {product.name}
                                                </h3>
                                                {product.price !== undefined ? (
                                                    <span className="text-sky-200 font-black text-base bg-blue-500/20 px-2.5 py-0.5 rounded-lg border border-sky-400/35 whitespace-nowrap shrink-0">
                                                        {product.price}€
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-300 font-semibold text-xs bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 whitespace-nowrap shrink-0">
                                                        Custom
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-2">
                                                {product.description}
                                            </p>
                                        </div>
                                        <span className="w-full py-3 bg-white/10 group-hover:bg-blue-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors text-sm border border-white/10 group-hover:border-sky-400/40">
                                            Δες Λεπτομέρειες <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                        </span>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FAST SHIPPING BANNER ─── */}
            <section className="relative py-10 px-4 border-y border-white/10 bg-[#080b14]">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-sky-400/30 flex items-center justify-center text-sky-300 shrink-0">
                            <Truck className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div>
                            <h2 className="text-white font-bold text-lg">Άμεση Αποστολή Πανελλαδικά (Box Now &amp; ACS)</h2>
                            <p className="text-slate-400 text-sm font-medium">
                                Παράδοση σε 24-48 ώρες σε όλη την Ελλάδα ή αυθημερόν παραλαβή από Βριλήσσια / Αθήνα.
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/contact"
                        className="px-6 py-3 bg-white text-zinc-950 font-black rounded-xl hover:bg-sky-300 transition-colors flex items-center gap-2 shadow-md shrink-0"
                    >
                        Ζήτα Προσφορά <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                </div>
            </section>

            {/* ─── 3-STEP PRECISION WORKFLOW ─── */}
            <section className="relative py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                            Πώς δουλεύει το <span className="text-sky-400">3DAXIS</span>;
                        </h2>
                        <p className="text-slate-400 text-lg max-w-xl mx-auto">
                            Από το 3D αρχείο στο τελικό αντικείμενο στα χέρια σου σε 3 απλά βήματα.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                        {[
                            {
                                step: '01',
                                icon: Box,
                                title: 'Επίλεξε ή Στείλε STL',
                                desc: 'Διάλεξε από τα έτοιμα σχέδια της συλλογής 2027 ή στείλε μας το δικό σου αρχείο (STL, STEP, 3MF).',
                            },
                            {
                                step: '02',
                                icon: Printer,
                                title: 'Εκτύπωση Bambu Lab P1S',
                                desc: 'Υψηλή ανάλυση 0.16–0.20 mm σε PS5 Electric Blue, Matte White, Silk Gold PLA+, PETG ή TPU.',
                            },
                            {
                                step: '03',
                                icon: Truck,
                                title: 'Ποιοτικός Έλεγχος & Αποστολή',
                                desc: 'Έλεγχος εφαρμογής, ασφαλής συσκευασία και γρήγορη παράδοση με Box Now ή Courier.',
                            },
                        ].map((s) => (
                            <div
                                key={s.step}
                                className="relative p-8 rounded-2xl bg-[#0b0e18] border border-white/10 text-white shadow-xl"
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300">
                                        <s.icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <span className="text-3xl font-black font-mono text-white/15">{s.step}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2.5">{s.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CUSTOM 2027 CTA ─── */}
            <section className="relative py-16 px-4 pb-24">
                <div className="max-w-4xl mx-auto">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0e172a] via-[#0b0e18] to-[#1a1109] border border-sky-400/30 p-10 md:p-16 text-center text-white shadow-2xl">
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/15 border border-orange-400/35 text-orange-300 text-xs font-black uppercase tracking-widest mb-5">
                                CUSTOM 3D PRINTING • ATHENS
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                                Έχεις δικό σου project για το <span className="text-sky-400">2027</span>;
                            </h2>
                            <p className="text-slate-300 max-w-lg mx-auto mb-8 text-base md:text-lg">
                                Στείλε μας το 3D αρχείο ή την ιδέα σου για δωρεάν έλεγχο και άμεση προσφορά εκτύπωσης.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-black rounded-xl hover:from-blue-500 hover:to-sky-400 transition-colors text-base shadow-lg shadow-blue-600/25"
                                >
                                    Επικοινωνία <ArrowRight className="w-5 h-5" aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/calculator"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-xl hover:bg-white/15 transition-colors text-base border border-white/15"
                                >
                                    Υπολογιστής Τιμής
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
