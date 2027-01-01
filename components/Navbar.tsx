'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
    { href: '/', label: 'Κατάστημα' },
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
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#e5e5ea] text-[#111113]">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Brand */}
                <Link href="/" className="flex items-center gap-2.5 group">
                    <img
                        src="/logo.jpg"
                        alt="3DAXIS"
                        width={34}
                        height={34}
                        className="h-8 w-8 object-cover rounded-lg border border-zinc-200"
                    />
                    <span className="font-black text-lg tracking-tight text-[#111113]">
                        3DAXIS<span className="text-[#0066cc]">.gr</span>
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
                                className={`px-3.5 py-2 rounded-full text-sm transition-colors ${
                                    isActive
                                        ? 'bg-[#f5f5f7] text-[#111113] font-semibold'
                                        : 'text-[#6e6e73] hover:text-[#111113] hover:bg-[#f5f5f7]/70 font-medium'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    <div className="flex items-center gap-1 ml-2 pl-3 border-l border-[#e5e5ea]">
                        <a
                            href="https://www.instagram.com/3daxis.gr/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram @3daxis.gr"
                            className="p-2 text-[#6e6e73] hover:text-[#111113] rounded-full hover:bg-[#f5f5f7] transition-colors"
                        >
                            <InstagramIcon />
                        </a>
                        <a
                            href="https://www.tiktok.com/@3daxis.gr3"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok @3daxis.gr3"
                            className="p-2 text-[#6e6e73] hover:text-[#111113] rounded-full hover:bg-[#f5f5f7] transition-colors"
                        >
                            <TikTokIcon />
                        </a>
                    </div>

                    <Link
                        href="/contact"
                        className="ml-3 px-4 py-2 bg-[#111113] text-white text-sm font-semibold rounded-full hover:bg-[#2c2c30] transition-colors"
                    >
                        Ζήτα Προσφορά
                    </Link>
                </nav>

                {/* Mobile hamburger */}
                <button
                    className="md:hidden p-2 text-[#111113] rounded-lg hover:bg-[#f5f5f7]"
                    onClick={() => setOpen(!open)}
                    aria-label="Εναλλαγή μενού"
                    aria-expanded={open}
                >
                    {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden border-t border-[#e5e5ea] bg-white">
                    <nav className="flex flex-col p-4 gap-1" aria-label="Κινητή πλοήγηση">
                        {NAV_LINKS.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`px-4 py-3 rounded-xl text-sm transition-colors ${
                                        isActive
                                            ? 'bg-[#f5f5f7] text-[#111113] font-bold'
                                            : 'text-[#6e6e73] hover:text-[#111113] hover:bg-[#f5f5f7]'
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}

                        <div className="flex items-center gap-2 pt-3 mt-2 border-t border-[#e5e5ea]">
                            <a
                                href="https://www.instagram.com/3daxis.gr/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#f5f5f7] text-[#111113] rounded-xl text-sm font-semibold"
                            >
                                <InstagramIcon /> Instagram
                            </a>
                            <a
                                href="https://www.tiktok.com/@3daxis.gr3"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#f5f5f7] text-[#111113] rounded-xl text-sm font-semibold"
                            >
                                <TikTokIcon /> TikTok
                            </a>
                        </div>

                        <Link
                            href="/contact"
                            onClick={() => setOpen(false)}
                            className="mt-2 px-4 py-3 bg-[#111113] text-white text-sm font-semibold rounded-xl text-center"
                        >
                            Ζήτα Προσφορά
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
