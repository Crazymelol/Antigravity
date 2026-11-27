'use client';

import { motion } from 'framer-motion';
import { Mail, MessageSquare, ExternalLink } from 'lucide-react';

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

export default function ContactPage() {
    return (
        <div className="min-h-screen py-20 px-4 bg-white">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#2B6FA0]/10 mb-6">
                        <Mail className="w-8 h-8 text-[#2B6FA0]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-zinc-900 mb-4">
                        Επικοιν<span className="bg-gradient-to-r from-[#2B6FA0] to-[#3d8bbf] bg-clip-text text-transparent">ωνία</span>
                    </h1>
                    <p className="text-zinc-600 text-lg max-w-xl mx-auto font-medium">
                        Έτοιμος για παραγγελία; Έχεις ερώτηση για κάποιο σχέδιο ή custom project; Γράψε μας!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Contact cards */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4"
                    >
                        {/* Email */}
                        <a
                            href="mailto:notarasioannis@gmail.com"
                            className="group flex items-center gap-5 p-6 bg-[#111113] border border-zinc-800 rounded-2xl hover:border-[#F47D35]/50 transition-all shadow-md"
                        >
                            <div className="w-14 h-14 bg-[#F47D35]/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#F47D35]/20 transition-colors">
                                <Mail className="w-7 h-7 text-[#F47D35]" />
                            </div>
                            <div>
                                <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest mb-1">Email</p>
                                <p className="text-white font-bold text-lg group-hover:text-[#F47D35] transition-colors">
                                    notarasioannis@gmail.com
                                </p>
                                <p className="text-zinc-400 text-sm mt-0.5">Απαντάμε εντός 24 ωρών</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-zinc-500 ml-auto group-hover:text-[#F47D35] transition-colors shrink-0" />
                        </a>

                        {/* Social Media */}
                        <div className="p-6 bg-[#111113] border border-zinc-800 rounded-2xl shadow-md">
                            <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                                <MessageSquare className="w-4 h-4" /> Social Media
                            </p>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { label: 'Instagram', icon: <InstagramIcon />, color: '#E1306C', href: 'https://www.instagram.com/3daxis.gr/' },
                                    { label: 'TikTok', icon: <TikTokIcon />, color: '#ffffff', href: 'https://www.tiktok.com/@3daxis.gr3' },
                                ].map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-3 p-4 bg-[#0a0a0c] rounded-xl hover:bg-[#18181b] transition-colors group border border-white/5"
                                    >
                                        <span className="text-zinc-400 group-hover:scale-110 transition-transform" style={{ color: s.color }}>
                                            {s.icon}
                                        </span>
                                        <span className="text-white text-sm font-medium">{s.label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Location note */}
                        <div className="p-6 bg-[#111113] border border-zinc-800 rounded-2xl shadow-md">
                            <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest mb-2">Τοποθεσία</p>
                            <p className="text-white font-bold text-lg">Athens, Greece 🇬🇷</p>
                            <p className="text-zinc-400 text-sm mt-1">
                                Παράδοση σε όλη την Ελλάδα μέσω courier. Δωρεάν αποστολή για παραγγελίες άνω των 50€.
                            </p>
                        </div>
                    </motion.div>

                    {/* FAQ / info */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4"
                    >
                        <div className="p-6 bg-[#111113] border border-zinc-800 rounded-2xl shadow-md">
                            <h2 className="text-white font-black text-xl mb-6">Συχνές Ερωτήσεις</h2>
                            <div className="space-y-5">
                                {[
                                    {
                                        q: 'Πώς κάνω παραγγελία;',
                                        a: 'Στείλε email με τι θέλεις να εκτυπωθεί (ή το STL/3MF αρχείο) ή χρησιμοποίησε το κουμπί παραγγελίας σε κάθε προϊόν.'
                                    },
                                    {
                                        q: 'Πόσο κοστίζει η αποστολή;',
                                        a: 'Η αποστολή γίνεται με courier σε όλη την Ελλάδα (ACS / BoxNow). Κόστος ~3-5€ ανάλογα βάρος. Δωρεάν για παραγγελίες άνω των 50€.'
                                    },
                                    {
                                        q: 'Σε πόσες μέρες παραλαμβάνω;',
                                        a: '1-3 εργάσιμες ημέρες για standard εκτυπώσεις με το Bambu Lab P1S.'
                                    },
                                    {
                                        q: 'Τι υλικά χρησιμοποιείτε;',
                                        a: 'Χρησιμοποιούμε premium PLA+, PETG, TPU και ειδικά Silk filaments για μέγιστη αντοχή και άψογο οπτικό αποτέλεσμα.'
                                    },
                                    {
                                        q: 'Μπορώ να ζητήσω custom χρώμα ή όνομα;',
                                        a: 'Απόλυτα! Όλα τα pet bowls και τα custom gadgets προσαρμόζονται με τα χρώματα και το όνομα της επιλογής σας.'
                                    },
                                ].map((item, i) => (
                                    <div key={i} className="border-b border-zinc-800 pb-5 last:border-0 last:pb-0">
                                        <h3 className="text-white font-bold text-sm mb-1.5">{item.q}</h3>
                                        <p className="text-zinc-400 text-sm leading-relaxed">{item.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Big email button */}
                        <a
                            href="mailto:notarasioannis@gmail.com"
                            className="w-full py-5 bg-gradient-to-r from-[#F47D35] to-[#f99058] text-white font-black text-xl rounded-2xl flex items-center justify-center gap-3 hover:opacity-95 transition-all hover:scale-[1.02] shadow-lg shadow-[#F47D35]/25"
                        >
                            <Mail className="w-6 h-6" />
                            Γράψε μας τώρα!
                        </a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
