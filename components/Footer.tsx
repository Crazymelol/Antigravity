import Link from 'next/link';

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

export function Footer() {
    return (
        <footer className="w-full bg-[#f5f5f7] border-t border-[#e5e5ea] py-12 px-4 text-[#6e6e73]">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-8 border-b border-[#e5e5ea]">
                    <div className="text-center md:text-left">
                        <p className="font-black text-lg text-[#111113] tracking-tight">
                            3DAXIS<span className="text-[#0066cc]">.gr</span>
                        </p>
                        <p className="text-xs text-[#6e6e73] mt-0.5">
                            3D Εκτυπώσεις Ακριβείας • Βριλήσσια, Αθήνα •{' '}
                            <a href="mailto:notarasioannis@gmail.com" className="text-[#0066cc] hover:underline">
                                notarasioannis@gmail.com
                            </a>
                        </p>
                    </div>

                    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium" aria-label="Πλοήγηση υποσέλιδου">
                        <Link href="/" className="hover:text-[#111113] transition-colors">Κατάστημα</Link>
                        <Link href="/products/3d-printing" className="hover:text-[#111113] transition-colors">3D Εκτυπώσεις</Link>
                        <Link href="/products/pet-care" className="hover:text-[#111113] transition-colors">Pet Care</Link>
                        <Link href="/calculator" className="hover:text-[#111113] transition-colors">Υπολογιστής</Link>
                        <Link href="/contact" className="hover:text-[#111113] transition-colors">Επικοινωνία</Link>
                    </nav>

                    <div className="flex items-center gap-2">
                        <a
                            href="https://www.instagram.com/3daxis.gr/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram @3daxis.gr"
                            className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-[#e5e5ea] text-[#111113] hover:bg-[#111113] hover:text-white transition-colors"
                        >
                            <InstagramIcon />
                        </a>
                        <a
                            href="https://www.tiktok.com/@3daxis.gr3"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok @3daxis.gr3"
                            className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-[#e5e5ea] text-[#111113] hover:bg-[#111113] hover:text-white transition-colors"
                        >
                            <TikTokIcon />
                        </a>
                    </div>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#6e6e73]">
                    <p>© 2027 3DAXIS.gr — Father &amp; Son Innovation, Athens</p>
                    <p>Bambu Lab P1S • Box Now &amp; ACS Πανελλαδικά (24-48h)</p>
                </div>
            </div>
        </footer>
    );
}
