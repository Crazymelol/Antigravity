'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
    { href: '/', label: 'Αρχική' },
    { href: '/products/3d-printing', label: '3D Εκτυπώσεις' },
    { href: '/products/pet-care', label: 'Pet Care' },
    { href: '/calculator', label: 'Υπολογιστής' },
    { href: '/contact', label: 'Επικοινωνία' },
];

const TikTokIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.37 6.37 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.75a4.85 4.85 0 01-1.03-.06z" />
    </svg>
);

const InstagramIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

export function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#05060b]/85 backdrop-blur-xl border-b border-white/10 shadow-lg text-white">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Brand */}
                <Link href="/" className="flex items-center gap-3 group">
                    <img
                        src="/logo.jpg"
                        alt="3DAXIS"
                        width={36}
                        height={36}
                        className="h-9 w-9 object-cover rounded-lg shadow-sm ring-1 ring-sky-400/40"
                    />
                    <span className="font-black text-lg tracking-tight text-white group-hover:text-sky-300 transition-colors">
                        3DAXIS<span className="text-sky-400">.gr</span>
                    </span>
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-widest uppercase bg-blue-500/15 text-sky-300 border border-sky-400/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                        2027
                    </span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden md:flex items-center gap-1" aria-label="Κύρια πλοήγηση">
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={isActive ? 'page' : undefined}
                                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                                    isActive
                                        ? 'bg-blue-500/20 text-sky-300 font-bold border border-sky-400/30'
                                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    {/* Social quick links */}
                    <div className="flex items-center gap-1 ml-2 border-l border-white/10 pl-3">
                        <a
                            href="https://www.instagram.com/3daxis.gr/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram @3daxis.gr"
                            className="p-2 text-slate-300 hover:text-sky-300 hover:bg-white/10 rounded-lg transition-colors"
                        >
                            <InstagramIcon />
                        </a>
                        <a
                            href="https://www.tiktok.com/@3daxis.gr3"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok @3daxis.gr3"
                            className="p-2 text-slate-300 hover:text-sky-300 hover:bg-white/10 rounded-lg transition-colors"
                        >
                            <TikTokIcon />
                        </a>
                    </div>

                    <Link
                        href="/contact"
                        className="ml-3 px-4 py-2 bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-bold rounded-lg hover:from-blue-500 hover:to-sky-400 transition-colors shadow-lg shadow-blue-600/25"
                    >
                        Ζήτα Προσφορά
                    </Link>
                </nav>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden p-2 text-slate-200 hover:text-sky-300 transition-colors rounded-lg"
                    onClick={() => setOpen(!open)}
                    aria-label="Εναλλαγή μενού"
                    aria-expanded={open}
                >
                    {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden overflow-hidden border-t border-white/10 bg-[#080b14]"
                    >
                        <nav className="flex flex-col p-4 gap-1" aria-label="Κινητή πλοήγηση">
                            {NAV_LINKS.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        aria-current={isActive ? 'page' : undefined}
                                        className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                                            isActive
                                                ? 'bg-blue-500/20 text-sky-300 font-bold border border-sky-400/30'
                                                : 'text-slate-200 hover:text-white hover:bg-white/10'
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}

                            <div className="flex items-center gap-2 pt-3 mt-2 border-t border-white/10">
                                <a
                                    href="https://www.instagram.com/3daxis.gr/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/10 text-white rounded-lg text-sm font-bold hover:bg-white/15"
                                >
                                    <InstagramIcon /> Instagram
                                </a>
                                <a
                                    href="https://www.tiktok.com/@3daxis.gr3"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white/10 text-white rounded-lg text-sm font-bold hover:bg-white/15"
                                >
                                    <TikTokIcon /> TikTok
                                </a>
                            </div>

                            <Link
                                href="/contact"
                                onClick={() => setOpen(false)}
                                className="mt-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-bold rounded-lg text-center hover:from-blue-500 hover:to-sky-400 transition-colors shadow-md"
                            >
                                Ζήτα Προσφορά
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
