'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { calculatePrintPrice, MATERIALS, PrintMaterial } from '@/lib/pricing';
import { Calculator, Scale, Clock, Info } from 'lucide-react';

export default function CalculatorPage() {
    const [grams, setGrams] = useState<number>(50);
    const [hours, setHours] = useState<number>(2);
    const [material, setMaterial] = useState<PrintMaterial>('PLA');

    const price = calculatePrintPrice({ material, grams, printHours: hours });

    return (
        <div className="min-h-screen py-20 px-4 bg-white">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#F47D35]/10 mb-6">
                        <Calculator className="w-8 h-8 text-[#F47D35]" />
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black text-zinc-900 mb-4">
                        Υπολογιστής{' '}
                        <span className="bg-gradient-to-r from-[#F47D35] to-[#f99058] bg-clip-text text-transparent">
                            Κόστους
                        </span>
                    </h1>
                    <p className="text-zinc-600 text-lg max-w-xl mx-auto font-medium">
                        Εκτίμηση τιμής για το 3D print σου. Επίλεξε υλικό, βάρος και χρόνο εκτύπωσης.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* ─── Controls ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[#111113] border border-white/5 rounded-3xl p-8 space-y-8 shadow-xl"
                    >
                        {/* Material */}
                        <div>
                            <label className="text-sm font-bold text-zinc-300 uppercase tracking-widest mb-4 block">
                                Υλικό Εκτύπωσης
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {(Object.keys(MATERIALS) as PrintMaterial[]).map((m) => {
                                    const mat = MATERIALS[m];
                                    const isActive = material === m;
                                    return (
                                        <button
                                            key={m}
                                            onClick={() => setMaterial(m)}
                                            className={`p-4 rounded-xl text-left transition-all border ${
                                                isActive
                                                    ? 'border-[#F47D35] bg-[#F47D35]/10'
                                                    : 'border-white/5 bg-[#0a0a0c] hover:border-white/15'
                                            }`}
                                        >
                                            <div className="flex items-center gap-2 mb-1">
                                                <div
                                                    className="w-2.5 h-2.5 rounded-full shrink-0"
                                                    style={{ background: mat.color }}
                                                />
                                                <span className={`font-bold text-sm ${isActive ? 'text-[#F47D35]' : 'text-white'}`}>
                                                    {mat.name}
                                                </span>
                                            </div>
                                            <p className="text-zinc-500 text-xs leading-tight">{mat.description}</p>
                                            <p className="text-zinc-600 text-xs mt-1 font-mono">{(mat.costPerGram * 1000).toFixed(0)}€/kg</p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Grams Slider */}
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <label className="text-sm font-bold text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                                    <Scale className="w-4 h-4" /> Βάρος
                                </label>
                                <span className="text-[#F47D35] font-mono font-bold text-lg">{grams}g</span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="1000"
                                value={grams}
                                onChange={(e) => setGrams(Number(e.target.value))}
                                className="w-full"
                            />
                            <div className="flex justify-between text-zinc-500 text-xs mt-1">
                                <span>1g</span>
                                <span>500g</span>
                                <span>1kg</span>
                            </div>
                        </div>

                        {/* Hours Slider */}
                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <label className="text-sm font-bold text-zinc-300 uppercase tracking-widest flex items-center gap-2">
                                    <Clock className="w-4 h-4" /> Χρόνος Εκτύπωσης
                                </label>
                                <span className="text-[#2B6FA0] font-mono font-bold text-lg">{hours}h</span>
                            </div>
                            <input
                                type="range"
                                min="0.5"
                                max="100"
                                step="0.5"
                                value={hours}
                                onChange={(e) => setHours(Number(e.target.value))}
                                className="w-full"
                            />
                            <div className="flex justify-between text-zinc-500 text-xs mt-1">
                                <span>30min</span>
                                <span>50h</span>
                                <span>100h</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* ─── Result ─── */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4"
                    >
                        {/* Big Price */}
                        <motion.div
                            key={price.total}
                            initial={{ scale: 0.95, opacity: 0.5 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-gradient-to-br from-[#0f1e2e] to-[#111113] border border-[#2B6FA0]/20 rounded-3xl p-8 text-center shadow-xl"
                        >
                            <p className="text-zinc-400 text-sm font-bold uppercase tracking-widest mb-2">
                                Εκτιμώμενη Τιμή
                            </p>
                            <div className="flex items-start justify-center text-white mb-2">
                                <span className="text-2xl font-bold text-[#F47D35] mt-3 mr-1">€</span>
                                <span className="text-7xl font-black tracking-tighter text-white">
                                    {Math.floor(price.total)}
                                </span>
                                <span className="text-3xl font-black text-zinc-400 mt-5">
                                    .{(price.total % 1).toFixed(2).slice(2)}
                                </span>
                            </div>
                            <p className="text-zinc-500 text-xs">Ενδεικτική τιμή · Περιλαμβάνει υλικό + ρεύμα</p>
                        </motion.div>

                        {/* Breakdown */}
                        <div className="bg-[#111113] border border-white/5 rounded-2xl p-6 space-y-3 shadow-lg">
                            <h3 className="font-bold text-white text-sm uppercase tracking-widest mb-4">Ανάλυση Κόστους</h3>
                            {[
                                { label: 'Υλικό', value: price.breakdown.materialCost, color: '#F47D35' },
                                { label: 'Ρεύμα / Μηχανή', value: price.breakdown.machineCost, color: '#2B6FA0' },
                                { label: 'Προετοιμασία', value: price.breakdown.setupFee, color: '#71717a' },
                            ].map((item) => (
                                <div key={item.label} className="flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                                        <span className="text-zinc-400 text-sm">{item.label}</span>
                                    </div>
                                    <span className="font-mono text-white text-sm">{item.value.toFixed(2)}€</span>
                                </div>
                            ))}
                            <div className="border-t border-white/5 pt-3 flex justify-between items-center">
                                <span className="font-bold text-white">Σύνολο</span>
                                <span className="font-mono font-black text-[#F47D35]">{price.total.toFixed(2)}€</span>
                            </div>
                        </div>

                        {/* Info note */}
                        <div className="flex gap-3 p-4 bg-[#111113] border border-white/5 rounded-2xl shadow-sm">
                            <Info className="w-5 h-5 text-[#2B6FA0] shrink-0 mt-0.5" />
                            <p className="text-zinc-400 text-xs leading-relaxed">
                                Αυτή η εκτίμηση βασίζεται σε μέσες τιμές υλικών και κόστους λειτουργίας.
                                Η τελική τιμή μπορεί να διαφέρει ανάλογα με το μοντέλο. Επικοινωνήστε μαζί μας για ακριβή προσφορά.
                            </p>
                        </div>

                        {/* CTA */}
                        <a
                            href="mailto:notarasioannis@gmail.com"
                            className="w-full py-4 bg-[#F47D35] text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-[#f99058] transition-all hover:scale-[1.02] text-lg shadow-md"
                        >
                            Στείλε Παραγγελία
                        </a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
