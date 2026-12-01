'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Printer, Box, Hammer, ArrowRight, Star, Zap, Calculator, Truck, Sparkles } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

export default function Home() {
    const featuredProducts = PRODUCTS.slice(0, 6);

    return (
        <div className="relative overflow-hidden bg-white">
            {/* Ambient background orbs */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#2B6FA0] rounded-full opacity-10 blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#F47D35] rounded-full opacity-8 blur-[120px]" />
            </div>

            {/* ─── HERO ─── */}
            <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 text-center bg-white text-zinc-900 pt-20">
                {/* Sale Badge */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="mb-8 px-4 py-1.5 rounded-full bg-[#2B6FA0]/10 border border-[#2B6FA0]/20 text-[#2B6FA0] text-xs font-bold uppercase tracking-widest flex items-center gap-2"
                >
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2B6FA0] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2B6FA0]" />
                    </span>
                    BAMBU LAB HIGH-PRECISION PRINTS • ATHENS
                </motion.div>

                <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="mb-8"
                >
                    <div className="relative inline-block">
                        <img
                            src="/logo.jpg"
                            alt="3DAXIS"
                            className="relative w-48 md:w-56 h-auto rounded-2xl shadow-lg border border-zinc-200"
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight mb-6 text-zinc-900">
                        Custom 3D Printing &amp; <br />
                        <span className="bg-gradient-to-r from-[#F47D35] to-[#2B6FA0] bg-clip-text text-transparent">
                            Lifestyle Innovation
                        </span>
                    </h1>

                    <p className="text-zinc-600 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto font-medium">
                        Εξειδικευμένες 3D εκτυπώσεις υψηλής ακρίβειας. Από μινιμαλιστικά desk accessories και εποχιακά σχέδια μέχρι εξατομικευμένα pet bowls.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link
                            href="/products/3d-printing"
                            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#F47D35] text-white font-bold rounded-xl hover:bg-[#e06c27] transition-all text-lg shadow-md"
                        >
                            3D Printing <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/products/pet-care"
                            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#10b981] text-white font-bold rounded-xl hover:bg-[#34d399] transition-all text-lg shadow-md"
                        >
                            Pet Care <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/calculator"
                            className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-zinc-100 text-zinc-900 font-bold rounded-xl hover:bg-zinc-200 transition-all text-lg border border-zinc-200"
                        >
                            <Calculator className="w-5 h-5 text-[#2B6FA0]" /> Υπολογιστής
                        </Link>
                    </div>

                    {/* Trust Proof */}
                    <div className="flex flex-wrap justify-center gap-10 py-6 border-y border-zinc-200">
                        {[
                            { value: '24-48h', label: 'Αποστολή Πανελλαδικά' },
                            { value: 'Bambu Lab', label: 'P1S High Speed' },
                            { value: 'Custom', label: 'Προσωποποίηση' },
                            { value: '100%', label: 'Premium PLA+' },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="text-2xl font-black text-zinc-900 font-mono">{stat.value}</div>
                                <div className="text-xs text-zinc-500 font-medium uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* ─── DOMESTIC FAST SHIPPING BANNER ─── */}
            <section className="relative py-10 px-4 border-y border-zinc-200 bg-zinc-50">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-[#F47D35]/15 flex items-center justify-center text-[#F47D35]">
                            <Truck className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-zinc-900 font-bold text-lg">Άμεση Αποστολή Πανελλαδικά</h3>
                            <p className="text-zinc-600 text-sm font-medium">Παραδώσεις με Courier σε 24-48 ώρες. Δυνατότητα επιλογής custom χρωμάτων σε κάθε σχέδιο.</p>
                        </div>
                    </div>
                    <Link 
                        href="/contact" 
                        className="px-6 py-3 bg-[#F47D35] text-white font-bold rounded-xl hover:bg-[#e06c27] transition-all flex items-center gap-2 shadow-md shrink-0"
                    >
                        Ζήτα Προσφορά <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            {/* ─── HOW IT WORKS ─── */}
            <section className="relative py-24 px-4 bg-white text-zinc-900">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-black text-zinc-900 mb-4">
                            Πώς λειτουργεί το <span className="text-[#2B6FA0]">3DAXIS</span>;
                        </h2>
                        <p className="text-zinc-600 text-lg max-w-xl mx-auto font-medium">
                            Από την ιδέα στο τελικό αντικείμενο στα χέρια σου σε 3 απλά βήματα.
                        </p>
                    </motion.div>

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
                                desc: 'Εκτυπώνουμε με Bambu Lab P1S σε κορυφαία υλικά PLA+, PETG ή TPU με ακρίβεια 0.2mm.',
                            },
                            {
                                step: '03',
                                title: 'Άμεση Παράδοση',
                                desc: 'Ποιοτικός έλεγχος, προσεγμένη συσκευασία και αποστολή με courier στην πόρτα σου.',
                            },
                        ].map((s) => (
                            <motion.div
                                key={s.step}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="relative p-8 rounded-3xl bg-black border border-zinc-800 text-center text-white shadow-xl"
                            >
                                <div className="text-6xl font-black text-white/10 absolute top-4 left-1/2 -translate-x-1/2">{s.step}</div>
                                <h3 className="text-xl font-bold text-white mb-4 relative z-10">{s.title}</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed relative z-10">{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FEATURES ─── */}
            <section className="relative py-24 px-4 bg-white text-zinc-900">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-black text-zinc-900 mb-4">
                            Γιατί <span className="text-[#F47D35]">3DAXIS</span>;
                        </h2>
                        <p className="text-zinc-600 text-lg max-w-xl mx-auto font-medium">
                            Η διαφορά κρύβεται στη λεπτομέρεια, την ταχύτητα και τα κορυφαία υλικά.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Box,
                                title: 'Custom Pet Care & Desk',
                                desc: 'Ειδικευμένοι σε προσωποποιημένα προϊόντα για κατοικίδια, εργονομικές βάσεις ακουστικών και gadgets.',
                                color: '#2B6FA0',
                            },
                            {
                                icon: Hammer,
                                title: 'Υλικά Αντοχής',
                                desc: 'PLA+, PETG, TPU και Silk filaments για τέλεια φινιρίσματα σε κάθε project.',
                                color: '#F47D35',
                            },
                            {
                                icon: Printer,
                                title: 'Print-in-Place Tech',
                                desc: 'Σύγχρονα σχέδια όπως το Spiral Christmas Tree που αναδιπλώνονται μαγικά χωρίς συναρμολόγηση.',
                                color: '#2B6FA0',
                            },
                        ].map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="p-6 rounded-2xl bg-black border border-zinc-800 text-white shadow-xl hover:border-zinc-700 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-zinc-900">
                                    <f.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                                <p className="text-zinc-300 text-sm leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── FEATURED PRODUCTS ─── */}
            <section className="relative py-24 px-4 bg-white text-zinc-900">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
                    >
                        <div>
                            <h2 className="text-3xl md:text-5xl font-black text-zinc-900 mb-3">
                                Δημοφιλή Προϊόντα
                            </h2>
                            <p className="text-zinc-600 font-medium">Τα πιο αγαπημένα σχέδια της συλλογής μας.</p>
                        </div>
                        <div className="flex gap-4">
                            <Link
                                href="/products/3d-printing"
                                className="inline-flex items-center gap-1 text-[#F47D35] font-bold hover:underline text-base"
                            >
                                3D Printing
                            </Link>
                            <span className="text-zinc-300">•</span>
                            <Link
                                href="/products/pet-care"
                                className="inline-flex items-center gap-1 text-[#10b981] font-bold hover:underline text-base"
                            >
                                Pet Care
                            </Link>
                            <span className="text-zinc-300">•</span>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-1 text-[#2B6FA0] font-bold hover:underline text-base"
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
                                className="group bg-black border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl hover:border-[#2B6FA0]/50 transition-all block text-white"
                            >
                                <div className="aspect-square relative overflow-hidden bg-zinc-950 flex flex-col items-center justify-center p-2 text-center">
                                    <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                                        {product.isNew && (
                                            <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                                                <Zap className="w-3 h-3" /> NEW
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
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-6 bg-black">
                                    <div className="flex justify-between items-start mb-2 gap-2">
                                        <h3 className="font-bold text-white text-xl group-hover:text-[#2B6FA0] transition-colors leading-tight">{product.name}</h3>
                                        {product.price !== undefined ? (
                                            <div className="flex flex-col items-end shrink-0">
                                                <div className="flex items-baseline gap-1.5">
                                                    {product.originalPrice && (
                                                        <span className="text-zinc-500 line-through text-xs font-semibold">
                                                            {product.originalPrice}€
                                                        </span>
                                                    )}
                                                    <span className="text-[#F47D35] font-black text-lg bg-[#F47D35]/15 px-2.5 py-0.5 rounded-lg border border-[#F47D35]/30 whitespace-nowrap">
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
                                    <div className="w-full py-3 bg-white text-black hover:bg-zinc-200 font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md">
                                        Δες Λεπτομέρειες
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── CTA BANNER ─── */}
            <section className="relative py-24 px-4 bg-white text-zinc-900">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-3xl bg-black border border-zinc-800 p-10 md:p-16 text-center text-white shadow-2xl"
                    >
                        <div className="relative z-10">
                            <div className="text-5xl mb-6">📦</div>
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                                Έχεις έτοιμο σχέδιο;
                            </h2>
                            <p className="text-zinc-300 max-w-lg mx-auto mb-8 text-lg">
                                Στείλε μας το αρχείο σου για έλεγχο και άμεση προσφορά. Εκτυπώνουμε custom παραγγελίες καθημερινά.
                            </p>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-10 py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all text-lg shadow-lg"
                            >
                                Επικοινωνία <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
