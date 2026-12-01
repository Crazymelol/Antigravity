'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Truck, CreditCard, Wallet, Phone, MapPin, User, ArrowRight, Mail, Copy } from 'lucide-react';
import { Product } from '@/lib/products';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product;
}

export function CheckoutModal({ isOpen, onClose, product }: CheckoutModalProps) {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [copied, setCopied] = useState(false);

    const priceLabel = product.price !== undefined ? `${product.price}€` : 'Κατόπιν Προσφοράς';
    const paymentLabel = paymentMethod === 'cod' ? 'Αντικαταβολή' : 'Τραπεζική Κατάθεση';

    const orderSummary = [
        `Νέα Παραγγελία από 3DAXIS.gr`,
        `Προϊόν: ${product.name}`,
        `Τιμή: ${priceLabel}`,
        `Ονοματεπώνυμο: ${fullName}`,
        `Τηλέφωνο: ${phone}`,
        `Διεύθυνση: ${address}`,
        `Τρόπος Πληρωμής: ${paymentLabel}`,
    ].join('\n');

    const mailtoHref = `mailto:notarasioannis@gmail.com?subject=${encodeURIComponent(`Παραγγελία 3DAXIS: ${product.name}`)}&body=${encodeURIComponent(orderSummary)}`;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = mailtoHref;
        setStep('success');
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(orderSummary);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch {
            // ignore clipboard failure
        }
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
                                    <div className="flex items-baseline gap-2">
                                        <p className="text-[#F47D35] font-black text-lg bg-[#F47D35]/10 px-2.5 py-1 rounded-lg inline-block border border-[#F47D35]/20">
                                            {priceLabel}
                                        </p>
                                        {product.originalPrice && (
                                            <span className="text-zinc-500 line-through text-sm font-semibold">
                                                {product.originalPrice}€
                                            </span>
                                        )}
                                    </div>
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
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                placeholder="Ονοματεπώνυμο"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:border-[#F47D35] focus:outline-none transition-colors"
                                            />
                                        </div>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                                            <input
                                                required
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="Κινητό Τηλέφωνο"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:border-[#F47D35] focus:outline-none transition-colors"
                                            />
                                        </div>
                                        <div className="relative">
                                            <MapPin className="absolute left-4 top-4 w-4 h-4 text-zinc-500" />
                                            <textarea
                                                required
                                                rows={2}
                                                value={address}
                                                onChange={(e) => setAddress(e.target.value)}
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
                                        Αποστολή Αιτήματος / Παραγγελίας <ArrowRight className="w-5 h-5" />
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
                                <h2 className="text-3xl font-black text-white mb-4">Ολοκλήρωση Παραγγελίας</h2>
                                <p className="text-zinc-400 text-base mb-6">
                                    Πατήστε «Αποστολή» στο email που άνοιξε (ή αντιγράψτε τα στοιχεία παρακάτω για αποστολή σε TikTok DM / email στο <span className="text-white font-semibold">notarasioannis@gmail.com</span>).
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
                                    <a
                                        href={mailtoHref}
                                        className="px-6 py-3 bg-[#F47D35] text-white font-bold rounded-xl hover:bg-[#e06c27] transition-all inline-flex items-center justify-center gap-2"
                                    >
                                        <Mail className="w-4 h-4" /> Άνοιγμα Email
                                    </a>
                                    <button
                                        type="button"
                                        onClick={handleCopy}
                                        className="px-6 py-3 bg-white/10 text-white font-bold rounded-xl hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2 border border-white/10"
                                    >
                                        <Copy className="w-4 h-4" /> {copied ? 'Αντιγράφηκε!' : 'Αντιγραφή Στοιχείων'}
                                    </button>
                                </div>
                                <button
                                    onClick={() => {
                                        setStep('form');
                                        onClose();
                                    }}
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
