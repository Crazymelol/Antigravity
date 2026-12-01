'use client';

import { use, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ShoppingBag, CheckCircle2, ShieldCheck, Truck, Zap, Star } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';
import { CheckoutModal } from '@/components/CheckoutModal';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div className="min-h-screen pb-24 bg-white">
            {/* ─── MODALS ─── */}
            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                product={product}
            />

            {/* ─── NAVIGATION ─── */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <Link
                    href={`/products/${product.section}`}
                    className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors group mb-8 font-medium"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Πίσω στα Προϊόντα ({product.section === '3d-printing' ? '3D Printing' : 'Pet Care'})
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* ─── LEFT: IMAGE ─── */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="aspect-square rounded-3xl overflow-hidden bg-[#111113] border border-zinc-200 relative group shadow-xl"
                        >
                            <img
                                src={product.images ? product.images[selectedImage] : product.image}
                                alt={product.name}
                                className="w-full h-full object-cover relative z-10 group-hover:scale-105 transition-transform duration-700"
                            />
                            
                            {/* Badges */}
                            <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
                                {product.isNew && (
                                    <span className="bg-[#2B6FA0] text-white text-xs font-black px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xl">
                                        <Zap className="w-3.5 h-3.5" /> NEW ARRIVAL
                                    </span>
                                )}
                                {product.isBestSeller && (
                                    <span className="bg-[#F47D35] text-white text-xs font-black px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xl">
                                        <Star className="w-3.5 h-3.5" /> BEST SELLER
                                    </span>
                                )}
                            </div>
                        </motion.div>

                        {/* ─── GALLERY THUMBNAILS ─── */}
                        {product.images && product.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-4 mt-6">
                                {product.images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                                            selectedImage === idx ? 'border-[#F47D35] opacity-100 shadow-md' : 'border-zinc-200 opacity-60 hover:opacity-100'
                                        }`}
                                    >
                                        <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover bg-zinc-100" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* ─── RIGHT: INFO ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="flex flex-col justify-center"
                    >
                        <div className="mb-8">
                            <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4 leading-tight">
                                {product.name}
                            </h1>
                            <div className="flex flex-wrap items-center gap-4 mb-6">
                                {product.price !== undefined ? (
                                    <div className="flex items-center gap-3">
                                        <span className="text-3xl font-black text-[#F47D35] bg-[#F47D35]/10 px-4 py-1.5 rounded-xl border border-[#F47D35]/20">
                                            {product.price}€
                                        </span>
                                        {product.originalPrice && (
                                            <>
                                                <span className="text-xl font-bold text-zinc-400 line-through">
                                                    {product.originalPrice}€
                                                </span>
                                                <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                                                    -{product.originalPrice - product.price}€ BUNDLE
                                                </span>
                                            </>
                                        )}
                                    </div>
                                ) : (
                                    <span className="text-xl font-bold text-[#F47D35] bg-[#F47D35]/10 px-3.5 py-1.5 rounded-xl border border-[#F47D35]/20">
                                        Κατόπιν Παραγγελίας
                                    </span>
                                )}
                                <div className="h-4 w-px bg-zinc-300" />
                                <span className="text-zinc-500 uppercase tracking-widest text-sm font-bold">
                                    {product.category}
                                </span>
                            </div>
                            <p className="text-zinc-600 text-lg leading-relaxed mb-8 font-medium">
                                {product.longDescription || product.description}
                            </p>

                            {/* Features List */}
                            {product.features && (
                                <div className="space-y-3 mb-10">
                                    {product.features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-[#F47D35] shrink-0" />
                                            <span className="text-zinc-800 font-medium">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Main CTA */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={() => setIsCheckoutOpen(true)}
                                    className="flex-1 py-5 bg-[#F47D35] text-white font-black text-xl rounded-2xl flex items-center justify-center gap-3 hover:bg-[#e06c27] transition-all hover:scale-[1.02] shadow-xl shadow-[#F47D35]/25"
                                >
                                    <ShoppingBag className="w-6 h-6" />
                                    {product.price !== undefined ? `Παραγγελία Τώρα — ${product.price}€` : 'Ζήτησε Προσφορά / Παραγγελία'}
                                </button>
                                <Link
                                    href="/contact"
                                    className="flex-1 py-5 bg-zinc-100 text-zinc-900 font-black text-xl rounded-2xl flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all border border-zinc-200"
                                >
                                    Custom Ερώτηση
                                </Link>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-zinc-200">
                            {[
                                { icon: ShieldCheck, text: 'Bambu Lab P1S Quality' },
                                { icon: Truck, text: 'Courier Πανελλαδικά' },
                                { icon: Zap, text: 'Eco PLA+ Material' },
                            ].map((badge, i) => (
                                <div key={i} className="flex flex-col items-center text-center gap-2">
                                    <badge.icon className="w-5 h-5 text-zinc-600" />
                                    <span className="text-[11px] font-black text-zinc-700 uppercase tracking-tight">
                                        {badge.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* ─── SPECIFICATIONS GRID ─── */}
                {product.specs && (
                    <motion.section
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-24"
                    >
                        <h2 className="text-2xl font-black text-zinc-900 mb-8 flex items-center gap-3">
                            <div className="w-8 h-1 bg-[#F47D35] rounded-full" />
                            Τεχνικά Χαρακτηριστικά
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div
                                    key={key}
                                    className="p-6 rounded-2xl bg-[#111113] border border-zinc-800 text-white shadow-md"
                                >
                                    <p className="text-zinc-400 text-xs font-black uppercase tracking-widest mb-1">
                                        {key}
                                    </p>
                                    <p className="text-white font-bold text-lg">
                                        {value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </motion.section>
                )}

                {/* ─── BOTTOM CTA ─── */}
                <motion.section
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-24 p-12 rounded-3xl bg-zinc-900 text-white text-center relative overflow-hidden shadow-2xl"
                >
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                            Θέλεις το δικό σου <span className="text-[#F47D35]">Custom</span> χρώμα;
                        </h2>
                        <p className="text-zinc-300 text-lg mb-8 max-w-2xl mx-auto">
                            Διαθέτουμε μεγάλη γκάμα υλικών (Silk Gold, Matte, Galaxy Black, Transparent) για να κάνουμε το 
                            <span className="text-white font-bold"> {product.name} </span> 
                            ακριβώς όπως το φαντάζεσαι.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-zinc-900 font-black rounded-xl hover:bg-zinc-200 transition-all hover:scale-105 shadow-lg"
                        >
                            Επικοινώνησε μαζί μας
                        </Link>
                    </div>
                </motion.section>
            </div>
        </div>
    );
}
