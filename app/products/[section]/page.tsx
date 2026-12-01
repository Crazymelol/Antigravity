'use client';

import { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, Eye, Star, Zap, ArrowLeft } from 'lucide-react';
import { PRODUCTS, PRINTING_CATEGORIES, PET_CARE_CATEGORIES, Product } from '@/lib/products';
import { notFound } from 'next/navigation';

export default function SectionPage({ params }: { params: Promise<{ section: string }> }) {
    const { section } = use(params);
    const [activeCategory, setActiveCategory] = useState<string>('all');

    if (section !== '3d-printing' && section !== 'pet-care') {
        notFound();
    }

    const categories = section === '3d-printing' ? PRINTING_CATEGORIES : PET_CARE_CATEGORIES;
    const sectionProducts = PRODUCTS.filter(p => p.section === section);
    
    const filtered = activeCategory === 'all'
        ? sectionProducts
        : sectionProducts.filter(p => p.category === activeCategory);

    const title = section === '3d-printing' ? '3D Printing' : 'Pet Care';
    const accentColor = section === '3d-printing' ? 'from-[#F47D35] to-[#f99058]' : 'from-[#10b981] to-[#34d399]';
    const btnColor = section === '3d-printing' ? 'bg-[#F47D35]' : 'bg-[#10b981]';
    const borderHover = section === '3d-printing' ? 'hover:border-[#F47D35]/30' : 'hover:border-[#10b981]/30';

    return (
        <div className="min-h-screen py-24 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
                <Link href="/" className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 transition-colors group mb-8 font-medium">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Πίσω στην Αρχική
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-6xl font-black text-zinc-900 mb-4">
                        <span className={`bg-gradient-to-r ${accentColor} bg-clip-text text-transparent`}>
                            {title}
                        </span>{' '}
                        Προϊόντα
                    </h1>
                    <p className="text-zinc-600 max-w-2xl mx-auto text-lg font-medium">
                        {section === '3d-printing' 
                            ? 'Επιλεγμένες εκτυπώσεις από PLA+, PETG και TPU. Κάθε κομμάτι τυπώνεται κατ\' απαίτηση στο Bambu Lab P1S.' 
                            : 'Προϊόντα και εξατομικευμένα αξεσουάρ υψηλής ποιότητας για το αγαπημένο σας κατοικίδιο.'}
                    </p>
                </motion.div>

                {/* Category Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-wrap justify-center gap-2 mb-12"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat.key}
                            onClick={() => setActiveCategory(cat.key)}
                            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                                activeCategory === cat.key
                                    ? `${btnColor} text-white scale-105 shadow-md`
                                    : `bg-zinc-100 text-zinc-700 border border-zinc-200 hover:bg-zinc-200 hover:text-zinc-900`
                            }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </motion.div>

                {/* Product Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {filtered.length > 0 ? (
                            filtered.map((product, i) => (
                                <ProductCard key={product.id} product={product} index={i} section={section} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16 text-zinc-500">
                                <div className="text-4xl mb-4 opacity-50">📦</div>
                                <p className="text-lg">Προς το παρόν δεν υπάρχουν προϊόντα σε αυτή την υποκατηγορία.</p>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Custom Order Callout */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center p-12 rounded-3xl bg-zinc-900 text-white shadow-xl"
                >
                    <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Θέλεις κάτι custom;</h2>
                    <p className="text-zinc-400 max-w-xl mx-auto mb-6 text-sm">
                        Στείλε μας το 3D αρχείο σου (STL, STEP, 3MF) ή απλώς μια ιδέα και θα την κάνουμε πραγματικότητα!
                    </p>
                    <Link
                        href="/contact"
                        className={`inline-flex items-center gap-2 px-8 py-4 ${btnColor} text-white font-bold rounded-xl transition-all hover:scale-105 shadow-lg opacity-90 hover:opacity-100`}
                    >
                        Ζήτησε Custom Εκτύπωση
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}

function ProductCard({ product, index, section }: { product: Product; index: number; section: string }) {
    const accentColor = section === '3d-printing' ? 'text-[#F47D35]' : 'text-[#10b981]';
    const bgAccent = section === '3d-printing' ? 'bg-[#F47D35]' : 'bg-[#10b981]';
    const borderHover = section === '3d-printing' ? 'hover:border-[#F47D35]/40' : 'hover:border-[#10b981]/40';
    const shadowHover = section === '3d-printing' ? 'hover:shadow-[#F47D35]/10' : 'hover:shadow-[#10b981]/10';
    const groupHoverBg = section === '3d-printing' ? 'group-hover:bg-[#F47D35]' : 'group-hover:bg-[#10b981]';

    return (
        <Link
            href={`/product/${product.id}`}
            className={`group bg-[#111113] border border-zinc-800 rounded-2xl overflow-hidden ${borderHover} transition-all hover:shadow-2xl ${shadowHover} flex flex-col text-white`}
        >
            <div className="aspect-square bg-[#0a0a0c] relative overflow-hidden">
                <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                    {product.isNew && (
                        <span className="bg-[#2B6FA0] text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                            <Zap className="w-3 h-3" /> NEW
                        </span>
                    )}
                    {product.isBestSeller && (
                        <span className={`${bgAccent} text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow`}>
                            <Star className="w-3 h-3" /> HOT
                        </span>
                    )}
                </div>
                
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                    <span className="px-4 py-2 bg-white text-black font-bold rounded-lg text-sm flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform shadow-lg">
                        Δες Λεπτομέρειες <Eye className="w-4 h-4" />
                    </span>
                </div>

                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className={`text-lg font-bold text-white group-hover:${accentColor} transition-colors leading-tight`}>
                        {product.name}
                    </h3>
                    {product.price !== undefined ? (
                        <div className="flex items-baseline gap-1.5 shrink-0">
                            {product.originalPrice && (
                                <span className="text-zinc-500 line-through text-xs font-semibold">
                                    {product.originalPrice}€
                                </span>
                            )}
                            <span className="text-[#F47D35] font-black text-base bg-[#F47D35]/15 px-2.5 py-0.5 rounded-lg border border-[#F47D35]/30 whitespace-nowrap">
                                {product.price}€
                            </span>
                        </div>
                    ) : (
                        <span className="text-zinc-400 font-medium text-xs bg-white/10 px-2.5 py-1 rounded-lg shrink-0 border border-white/5 whitespace-nowrap">
                            Κατόπιν Παραγγελίας
                        </span>
                    )}
                </div>

                <p className="text-zinc-400 text-sm leading-relaxed mb-5 line-clamp-2 flex-1">
                    {product.description}
                </p>

                <div className={`w-full py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all text-sm bg-white text-black ${groupHoverBg} group-hover:text-white shadow-sm`}>
                    <Eye className="w-4 h-4" /> Δες Λεπτομέρειες
                </div>
            </div>
        </Link>
    );
}
