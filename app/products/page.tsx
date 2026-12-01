'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag, Eye, Star, Zap } from 'lucide-react';
import { PRODUCTS, Product } from '@/lib/products';

export default function AllProductsPage() {
    const [sectionFilter, setSectionFilter] = useState<'all' | '3d-printing' | 'pet-care'>('all');

    const filtered = sectionFilter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.section === sectionFilter);

    return (
        <div className="min-h-screen py-24 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-6xl font-black text-zinc-900 mb-4">
                        Όλα τα <span className="text-[#F47D35]">Προϊόντα</span>
                    </h1>
                    <p className="text-zinc-600 max-w-2xl mx-auto text-lg font-medium">
                        Ανακαλύψτε τις επιλεγμένες 3D εκτυπώσεις μας. Όλα τα προϊόντα κατασκευάζονται στην Αθήνα με υλικά κορυφαίας ποιότητας.
                    </p>
                </motion.div>

                {/* Section Filter Tabs */}
                <div className="flex justify-center gap-3 mb-12">
                    <button
                        onClick={() => setSectionFilter('all')}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                            sectionFilter === 'all'
                                ? 'bg-zinc-900 text-white shadow-md'
                                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                        }`}
                    >
                        Όλα τα Προϊόντα ({PRODUCTS.length})
                    </button>
                    <button
                        onClick={() => setSectionFilter('3d-printing')}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                            sectionFilter === '3d-printing'
                                ? 'bg-[#F47D35] text-white shadow-md'
                                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                        }`}
                    >
                        3D Printing ({PRODUCTS.filter(p => p.section === '3d-printing').length})
                    </button>
                    <button
                        onClick={() => setSectionFilter('pet-care')}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                            sectionFilter === 'pet-care'
                                ? 'bg-[#10b981] text-white shadow-md'
                                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                        }`}
                    >
                        Pet Care ({PRODUCTS.filter(p => p.section === 'pet-care').length})
                    </button>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((product) => {
                        const isPrinting = product.section === '3d-printing';
                        const accentColor = isPrinting ? 'text-[#F47D35]' : 'text-[#10b981]';
                        const borderHover = isPrinting ? 'hover:border-[#F47D35]/40' : 'hover:border-[#10b981]/40';
                        const groupHoverBg = isPrinting ? 'group-hover:bg-[#F47D35]' : 'group-hover:bg-[#10b981]';

                        return (
                            <Link
                                key={product.id}
                                href={`/product/${product.id}`}
                                className={`group bg-[#111113] border border-zinc-800 rounded-2xl overflow-hidden ${borderHover} transition-all hover:shadow-2xl flex flex-col text-white`}
                            >
                                <div className="aspect-square bg-[#0a0a0c] relative overflow-hidden">
                                    <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                                        {product.isNew && (
                                            <span className="bg-[#2B6FA0] text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                                                <Zap className="w-3 h-3" /> NEW
                                            </span>
                                        )}
                                        {product.isBestSeller && (
                                            <span className="bg-[#F47D35] text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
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
                    })}
                </div>
            </div>
        </div>
    );
}
