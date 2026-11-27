import Link from 'next/link';

const TikTokIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.37 6.37 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.75a4.85 4.85 0 01-1.03-.06z" />
    </svg>
);

const InstagramIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

export function Footer() {
    return (
        <footer className="w-full bg-[#060608] border-t border-white/5 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
                    {/* Brand */}
                    <div className="text-center md:text-left">
                        <h3 className="font-black text-2xl text-white mb-1">
                            3DAXIS<span className="text-[#F47D35]">.gr</span>
                        </h3>
                        <p className="text-zinc-500 text-sm">Father &amp; Son Innovation • Athens, Greece</p>
                        <a
                            href="mailto:notarasioannis@gmail.com"
                            className="text-[#2B6FA0] hover:text-[#3d8bbf] text-sm transition-colors mt-1 inline-block"
                        >
                            notarasioannis@gmail.com
                        </a>
                    </div>

                    {/* Nav Links */}
                    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        {[
                            { href: '/', label: 'Αρχική' },
                            { href: '/products/3d-printing', label: '3D Εκτυπώσεις' },
                            { href: '/products/pet-care', label: 'Pet Care' },
                            { href: '/calculator', label: 'Υπολογιστής' },
                            { href: '/contact', label: 'Επικοινωνία' },
                        ].map((link) => (
                            <Link key={link.label} href={link.href} className="text-zinc-500 hover:text-white text-sm transition-colors">
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Social */}
                    <div className="flex flex-col items-center md:items-end gap-4">
                        <div className="flex items-center gap-3">
                            {[
                                { icon: <InstagramIcon />, label: 'Instagram', href: 'https://www.instagram.com/3daxis.gr/' },
                                { icon: <TikTokIcon />, label: 'TikTok', href: 'https://www.tiktok.com/@3daxis.gr3' },
                            ].map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-zinc-200 transition-all shadow-md"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Follow @3daxis.gr</p>
                    </div>
                </div>

                {/* SEO Links Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-white/5">
                    <div>
                        <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4">Υπηρεσίες</h4>
                        <ul className="space-y-2 text-zinc-500 text-xs">
                            <li>3D Εκτύπωση PLA+ / PETG / TPU</li>
                            <li>Bambu Lab High Speed Prints</li>
                            <li>Custom Σχεδιασμός &amp; Prototype</li>
                            <li>Αξεσουάρ Γραφείου &amp; Pet Care</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4">Περιοχές</h4>
                        <ul className="space-y-2 text-zinc-500 text-xs">
                            <li>Αθήνα &amp; Αττική</li>
                            <li>Θεσσαλονίκη</li>
                            <li>Πάτρα &amp; Επαρχία</li>
                            <li>Αποστολή με Courier σε όλη την Ελλάδα</li>
                        </ul>
                    </div>
                    <div className="col-span-2">
                        <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4">Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                            {['3D Printing Athens', 'Bambu Lab P1S Greece', 'Custom 3D Εκτυπώσεις', 'Headphone Stand 3D', 'Dog Sponge Stand', 'Pet Care 3D Print', 'Athens 3D Prints'].map(tag => (
                                <span key={tag} className="px-2 py-1 bg-white/5 rounded text-[10px] text-zinc-500 border border-white/5">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-6 text-center text-zinc-600 text-[10px] uppercase tracking-widest font-bold">
                    © {new Date().getFullYear()} 3DAXIS.gr — Handmade with ❤️ in Athens — Father &amp; Son Innovation
                </div>
            </div>
        </footer>
    );
}
