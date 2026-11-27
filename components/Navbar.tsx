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

export function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200 shadow-sm text-zinc-900">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <img src="/logo.jpg" alt="3DAXIS" className="h-9 w-auto rounded-lg shadow-sm" />
                    <span className="font-black text-lg tracking-tight text-zinc-900 group-hover:text-[#2B6FA0] transition-colors">
                        3DAXIS<span className="text-[#F47D35]">.gr</span>
                    </span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                    isActive
                                        ? 'bg-[#2B6FA0]/10 text-[#2B6FA0] font-bold'
                                        : 'text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                    <Link
                        href="/contact"
                        className="ml-4 px-5 py-2 bg-[#F47D35] text-white text-sm font-bold rounded-lg hover:bg-[#e06c27] transition-colors shadow-sm"
                    >
                        Ζήτα Προσφορά
                    </Link>
                    <a
                        href="mailto:notarasioannis@gmail.com"
                        className="ml-2 px-4 py-2 bg-white text-zinc-900 text-sm font-bold rounded-lg hover:bg-zinc-100 transition-colors border border-zinc-300 shadow-sm"
                    >
                        Email
                    </a>
                </nav>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden p-2 text-zinc-700 hover:text-zinc-900 transition-colors"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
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
                        className="md:hidden overflow-hidden border-t border-zinc-200 bg-white"
                    >
                        <nav className="flex flex-col p-4 gap-1">
                            {NAV_LINKS.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                                            isActive
                                                ? 'bg-[#F47D35]/10 text-[#F47D35] font-bold'
                                                : 'text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100'
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                            <Link
                                href="/contact"
                                onClick={() => setOpen(false)}
                                className="mt-2 px-4 py-3 bg-[#F47D35] text-white text-sm font-bold rounded-lg text-center hover:bg-[#e06c27] transition-colors shadow-sm"
                            >
                                Ζήτα Προσφορά
                            </Link>
                            <a
                                href="mailto:notarasioannis@gmail.com"
                                className="mt-1 px-4 py-3 bg-zinc-100 text-zinc-900 text-sm font-bold rounded-lg text-center hover:bg-zinc-200 transition-colors border border-zinc-200"
                            >
                                Email
                            </a>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
