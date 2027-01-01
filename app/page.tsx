'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Truck, Sparkles } from 'lucide-react';
import { PRODUCTS, Product } from '@/lib/products';

type FilterKey = 'all' | 'gaming' | 'decor' | 'pet';

const FILTERS: { key: FilterKey; label: string }[] = [
    { key: 'all', label: 'Όλα' },
    { key: 'gaming', label: 'PS5 & Gaming' },
    { key: 'decor', label: 'Διακόσμηση & Δώρα' },
    { key: 'pet', label: 'Pet Care' },
];

const GAMING_IDS = new Set([
    'wavedock-ps-portal-stand',
    'ps5-champions-league-dual-stand',
    'gta6-lucia-jason-ledge-sitters',
    'minimal-headphones-stand',
]);

const HOLIDAY_IDS = new Set([
    'happy-new-year-2027-gold',
    'new-year-party-glasses-gold',
    'silk-gold-holiday-bundle',
    'stella-star-holiday-tray',
    'meshed-angel-led-lantern',
    'mini-tealight-lantern-gold',
    'bubble-led-tealight-holder',
    'japandi-reindeer-duo',
    'minimalist-christmas-tree-trio',
    'spiral-popup-christmas-tree',
]);

// Put flagship 2027 Gaming & Originals first, evergreen next, seasonal last
const PRIORITY_ORDER = [
    'wavedock-ps-portal-stand',
    'ps5-champions-league-dual-stand',
    'gta6-lucia-jason-ledge-sitters',
    'aura-helical-led-lantern',
    'minimal-headphones-stand',
    'basketball-hoop-bin',
    'custom-fancy-pet-bowl',
    'elevated-custom-pet-bowl',
    'dog-sponge-stand',
];

function sortProductsForStore(items: Product[]): Product[] {
    return [...items].sort((a, b) => {
        const ia = PRIORITY_ORDER.indexOf(a.id);
        const ib = PRIORITY_ORDER.indexOf(b.id);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        const ha = HOLIDAY_IDS.has(a.id) ? 1 : 0;
        const hb = HOLIDAY_IDS.has(b.id) ? 1 : 0;
        return ha - hb;
    });
}

export default function Home() {
    const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

    const sortedAll = sortProductsForStore(PRODUCTS);

    const visibleProducts = sortedAll.filter((p) => {
        if (activeFilter === 'all') return !HOLIDAY_IDS.has(p.id);
        if (activeFilter === 'gaming') return GAMING_IDS.has(p.id);
        if (activeFilter === 'pet') return p.section === 'pet-care';
        if (activeFilter === 'decor') return p.section === '3d-printing' && !GAMING_IDS.has(p.id);
        return true;
    });

    return (
        <div className="bg-white text-[#111113]">
            {/* ─── COMPACT MINIMAL STORE HEADER (Apple / Bambu Lab Store style) ─── */}
            <section className="border-b border-[#e5e5ea] bg-[#fbfbfd]">
                <div className="max-w-6xl mx-auto px-4 pt-10 pb-8 md:pt-12 md:pb-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#111113]">
                                3DAXIS Store
                            </h1>
                            <p className="text-[#6e6e73] text-sm sm:text-base mt-2 max-w-xl">
                                3D εκτυπώσεις υψηλής ακρίβειας στον Bambu Lab P1S. Άμεση αποστολή Box Now &amp; ACS σε 24–48 ώρες.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                            <Link
                                href="/calculator"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#d2d2d7] text-[#111113] text-sm font-semibold hover:border-[#111113] transition-colors"
                            >
                                <Calculator className="w-4 h-4 text-[#0066cc]" aria-hidden="true" />
                                Υπολογιστής Custom 3D
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111113] text-white text-sm font-semibold hover:bg-[#2c2c30] transition-colors"
                            >
                                Custom Παραγγελία <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex flex-wrap items-center gap-2 mt-7" role="tablist" aria-label="Κατηγορίες προϊόντων">
                        {FILTERS.map((f) => {
                            const selected = activeFilter === f.key;
                            return (
                                <button
                                    key={f.key}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() => setActiveFilter(f.key)}
                                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                                        selected
                                            ? 'bg-[#111113] text-white'
                                            : 'bg-white text-[#6e6e73] border border-[#e5e5ea] hover:border-[#111113] hover:text-[#111113]'
                                    }`}
                                >
                                    {f.label}
                                </button>
                            );
                        })}
                        <Link
                            href="/products"
                            className="ml-auto text-sm font-semibold text-[#0066cc] hover:underline hidden sm:inline-flex items-center gap-1"
                        >
                            Όλος ο κατάλογος ({PRODUCTS.length}) <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ─── PRODUCT-FIRST CLEAN GRID ─── */}
            <section className="max-w-6xl mx-auto px-4 py-10 md:py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleProducts.map((product, index) => (
                        <Link
                            href={`/product/${product.id}`}
                            key={product.id}
                            className="group block rounded-2xl focus-visible:outline-none"
                        >
                            <article className="store-card rounded-2xl overflow-hidden h-full flex flex-col">
                                <div className="aspect-square relative overflow-hidden bg-[#f5f5f7]">
                                    {product.isNew && (
                                        <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/95 text-[#111113] text-[11px] font-bold border border-[#e5e5ea] shadow-sm">
                                            Νέο
                                        </span>
                                    )}
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        fetchPriority={index < 3 ? 'high' : 'auto'}
                                        loading={index < 3 ? 'eager' : 'lazy'}
                                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                    />
                                </div>

                                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                    <div>
                                        <div className="flex items-start justify-between gap-3">
                                            <h2 className="font-bold text-[#111113] text-base leading-snug group-hover:text-[#0066cc] transition-colors">
                                                {product.name}
                                            </h2>
                                            {product.price !== undefined ? (
                                                <div className="text-right shrink-0">
                                                    {product.originalPrice && (
                                                        <span className="text-xs text-[#86868b] line-through block">
                                                            {product.originalPrice}€
                                                        </span>
                                                    )}
                                                    <span className="font-black text-[#111113] text-base whitespace-nowrap">
                                                        {product.price}€
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-xs font-semibold text-[#6e6e73] bg-[#f5f5f7] px-2.5 py-1 rounded-full shrink-0">
                                                    Custom
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-[#6e6e73] text-sm mt-2 line-clamp-2 leading-relaxed">
                                            {product.description}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-[#f0f0f3] text-xs font-semibold text-[#0066cc]">
                                        <span>Δες λεπτομέρειες</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </section>

            {/* ─── COMPACT CUSTOM 3D & SHIPPING STRIP ─── */}
            <section className="border-t border-[#e5e5ea] bg-[#fbfbfd]">
                <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-2xl bg-white border border-[#e5e5ea] flex items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                            <div className="w-10 h-10 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#111113] shrink-0">
                                <Sparkles className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h2 className="font-bold text-[#111113] text-base">Έχεις δικό σου 3D αρχείο (STL / 3MF);</h2>
                                <p className="text-[#6e6e73] text-sm mt-0.5">
                                    Υπολόγισε άμεσα το κόστος εκτύπωσης σε PLA+, PETG, Silk Gold ή TPU.
                                </p>
                            </div>
                        </div>
                        <Link
                            href="/calculator"
                            className="px-4 py-2 rounded-full bg-[#111113] text-white text-xs font-semibold hover:bg-[#2c2c30] shrink-0"
                        >
                            Υπολογιστής
                        </Link>
                    </div>

                    <div className="p-6 rounded-2xl bg-white border border-[#e5e5ea] flex items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                            <div className="w-10 h-10 rounded-xl bg-[#f5f5f7] flex items-center justify-center text-[#111113] shrink-0">
                                <Truck className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h2 className="font-bold text-[#111113] text-base">Αποστολή σε 24–48 ώρες</h2>
                                <p className="text-[#6e6e73] text-sm mt-0.5">
                                    Box Now &amp; ACS πανελλαδικά ή αυθημερόν παραλαβή από Βριλήσσια, Αθήνα.
                                </p>
                            </div>
                        </div>
                        <Link
                            href="/contact"
                            className="px-4 py-2 rounded-full bg-[#f5f5f7] text-[#111113] text-xs font-semibold hover:bg-[#e5e5ea] shrink-0"
                        >
                            Επικοινωνία
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
