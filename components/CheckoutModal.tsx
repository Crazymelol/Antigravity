'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Truck, CreditCard, Wallet, Phone, MapPin, User, ArrowRight } from 'lucide-react';
import { Product } from '@/lib/products';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product;
}

export function CheckoutModal({ isOpen, onClose, product }: CheckoutModalProps) {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to a backend or use a service like Resend
        setStep('success');
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-2xl bg-[#0a0a0c] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors z-10"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {step === 'form' ? (
                            <div className="flex flex-col lg:flex-row">
                                {/* Product Summary (Sidebar) */}
                                <div className="lg:w-1/3 bg-[#111113] p-8 border-r border-white/5">
                                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-4">Η Παραγγελία σας</p>
                                    <div className="aspect-square rounded-xl overflow-hidden mb-4 border border-white/5">
                                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                    </div>
                                    <h3 className="text-white font-bold mb-1">{product.name}</h3>
                                    <p className="text-[#F47D35] font-mono font-black text-xl">
                                        {product.price?.toFixed(2) || 'Custom'}€
                                    </p>
                                    <div className="mt-8 space-y-4">
                                        <div className="flex items-center gap-2 text-zinc-500 text-xs">
                                            <Truck className="w-4 h-4" /> 1-3 μέρες παράδοση
                                        </div>
                                        <div className="flex items-center gap-2 text-zinc-500 text-xs">
                                            <CheckCircle2 className="w-4 h-4" /> Premium PLA+ υλικό
                                        </div>
                                    </div>
                                </div>

                                {/* Form Area */}
                                <form onSubmit={handleSubmit} className="lg:w-2/3 p-8">
                                    <h2 className="text-2xl font-black text-white mb-6">Στοιχεία Αποστολής</h2>
                                    
                                    <div className="space-y-4 mb-8">
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                            <input
                                                required
                                                type="text"
                                                placeholder="Ονοματεπώνυμο"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:border-[#F47D35] focus:outline-none transition-colors"
                                            />
                                        </div>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                            <input
                                                required
                                                type="tel"
                                                placeholder="Κινητό Τηλέφωνο"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:border-[#F47D35] focus:outline-none transition-colors"
                                            />
                                        </div>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-4 w-4 h-4 text-zinc-500" />
                                            <textarea
                                                required
                                                rows={2}
                                                placeholder="Διεύθυνση, Πόλη, ΤΚ"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:border-[#F47D35] focus:outline-none transition-colors resize-none"
                                            />
                                        </div>
                                    </div>

                                    <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Τρόπος Πληρωμής</h3>
                                    <div className="grid grid-cols-2 gap-3 mb-8">
                                        <button
                                            type="button"
                                            onClick={() => setPaymentMethod('cod')}
                                            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                                                paymentMethod === 'cod' ? 'border-[#F47D35] bg-[#F47D35]/10 text-white' : 'border-white/5 bg-white/5 text-zinc-500 hover:border-white/10'
                                            }`}
                                        >
                                            <Wallet className="w-5 h-5" />
                                            <span className="text-xs font-bold">Αντικαταβολή</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setPaymentMethod('bank')}
                                            className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                                                paymentMethod === 'bank' ? 'border-[#2B6FA0] bg-[#2B6FA0]/10 text-white' : 'border-white/5 bg-white/5 text-zinc-500 hover:border-white/10'
                                            }`}
                                        >
                                            <CreditCard className="w-5 h-5" />
                                            <span className="text-xs font-bold">Κατάθεση</span>
                                        </button>
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-[#F47D35] text-white font-black rounded-xl flex items-center justify-center gap-2 hover:bg-[#f99058] transition-all hover:scale-[1.02]"
                                    >
                                        Ολοκλήρωση Παραγγελίας <ArrowRight className="w-5 h-5" />
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                                </motion.div>
                                <h2 className="text-3xl font-black text-white mb-4">Η παραγγελία ελήφθη!</h2>
                                <p className="text-zinc-400 text-lg mb-8">
                                    Θα σας καλέσουμε άμεσα στο κινητό σας για επιβεβαίωση και λεπτομέρειες αποστολής.
                                </p>
                                {paymentMethod === 'bank' && (
                                    <div className="bg-[#111113] border border-white/5 rounded-2xl p-6 mb-8 text-left">
                                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-3">Στοιχεία Κατάθεσης</p>
                                        <div className="space-y-2 font-mono text-sm">
                                            <p className="text-white"><span className="text-zinc-600">IBAN:</span> GR00 0000 0000 0000 0000 0000 000</p>
                                            <p className="text-white"><span className="text-zinc-600">REVOLUT:</span> @3daxis_gr</p>
                                            <p className="text-white"><span className="text-zinc-600">Δικαιούχος:</span> Ioannis Notaras</p>
                                        </div>
                                    </div>
                                )}
                                <button
                                    onClick={onClose}
                                    className="px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all"
                                >
                                    Επιστροφή στο Κατάστημα
                                </button>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
